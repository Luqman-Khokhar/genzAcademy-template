import "server-only";
import { randomUUID } from "node:crypto";
import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { env } from "@/lib/env";

/**
 * Diploma PDFs live in a private Cloudflare R2 bucket.
 * Browsers upload straight to R2 with a short-lived signed URL (keeps large files
 * off the server, which matters on hosts with small request-body limits), and
 * downloads are streamed back through our own API route.
 */

const UPLOAD_URL_TTL_SECONDS = 5 * 60;

export class StorageNotConfiguredError extends Error {
  constructor() {
    super("File storage isn't configured. Set the R2_* environment variables.");
  }
}

let client: S3Client | null = null;

function r2() {
  const cfg = env.r2;
  if (!cfg) throw new StorageNotConfiguredError();
  client ??= new S3Client({
    region: "auto",
    endpoint: `https://${cfg.accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: cfg.accessKeyId, secretAccessKey: cfg.secretAccessKey },
  });
  return { client, bucket: cfg.bucket };
}

export const isStorageConfigured = () => env.r2 !== null;

/** Only keys we generate are ever accepted back from the browser. */
export const isDiplomaKey = (key: string) =>
  /^diplomas\/[A-Z0-9_-]{1,40}-[0-9a-f-]{36}\.pdf$/i.test(key);

export async function createDiplomaUploadUrl(regNo: string): Promise<{ key: string; url: string }> {
  const { client, bucket } = r2();
  const safe = regNo.replace(/[^A-Z0-9-]/gi, "_");
  const key = `diplomas/${safe}-${randomUUID()}.pdf`;
  const url = await getSignedUrl(
    client,
    new PutObjectCommand({ Bucket: bucket, Key: key, ContentType: "application/pdf" }),
    { expiresIn: UPLOAD_URL_TTL_SECONDS },
  );
  return { key, url };
}

/** Size and first bytes of an uploaded object, or null when it doesn't exist. */
export async function inspectObject(key: string): Promise<{ size: number; head: Uint8Array } | null> {
  const { client, bucket } = r2();
  try {
    const meta = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
    const part = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key, Range: "bytes=0-4" }));
    const head = part.Body ? await part.Body.transformToByteArray() : new Uint8Array();
    return { size: meta.ContentLength ?? 0, head };
  } catch (err) {
    if ((err as { name?: string }).name === "NotFound" || (err as { name?: string }).name === "NoSuchKey") return null;
    throw err;
  }
}

export async function readStoredFile(key: string): Promise<Uint8Array> {
  const { client, bucket } = r2();
  const res = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
  if (!res.Body) throw new Error("Empty file.");
  return res.Body.transformToByteArray();
}

export async function deleteStoredFile(key: string): Promise<void> {
  const { client, bucket } = r2();
  await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
}

export const isPdf = (bytes: Uint8Array) =>
  bytes.length >= 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46; // %PDF
