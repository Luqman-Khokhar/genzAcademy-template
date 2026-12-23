import "server-only";
import { randomBytes } from "node:crypto";

const isProd = process.env.NODE_ENV === "production";

function devSessionSecret(): string {
  const g = globalThis as typeof globalThis & { __devSessionSecret?: string };
  if (!g.__devSessionSecret) {
    g.__devSessionSecret = randomBytes(48).toString("base64url");
    console.warn(
      "[env] SESSION_SECRET is not set. Using a temporary secret for this dev process; admin sessions reset on restart.",
    );
  }
  return g.__devSessionSecret;
}

function sessionSecret(): string {
  const value = process.env.SESSION_SECRET?.trim();
  if (value && value.length >= 32) return value;
  if (isProd) throw new Error("SESSION_SECRET must be set (32+ characters) in production.");
  return devSessionSecret();
}

export const env = {
  get mongoUri(): string {
    // Local default is not a secret; real deployments set MONGODB_URI.
    return process.env.MONGODB_URI?.trim() || "mongodb://127.0.0.1:27017/genz_academy";
  },
  get sessionSecret(): string {
    return sessionSecret();
  },
  /** Public demo: the sign-in form is pre-filled and the password cannot be changed. */
  get demo(): { email: string; password: string } | null {
    if (process.env.DEMO_MODE?.trim() !== "true") return null;
    return { email: process.env.ADMIN_EMAIL?.trim() ?? "", password: process.env.ADMIN_PASSWORD ?? "" };
  },
  /** Cloudflare R2 (S3-compatible). Null when any value is missing. */
  get r2(): { accountId: string; accessKeyId: string; secretAccessKey: string; bucket: string } | null {
    const accountId = process.env.R2_ACCOUNT_ID?.trim();
    const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
    const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
    const bucket = process.env.R2_BUCKET?.trim();
    if (!accountId || !accessKeyId || !secretAccessKey || !bucket) return null;
    return { accountId, accessKeyId, secretAccessKey, bucket };
  },
};
