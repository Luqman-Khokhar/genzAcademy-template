import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import { env } from "@/lib/env";
import { connectDB } from "@/lib/db";
import { Admin } from "@/lib/models/Admin";
import { SESSION_COOKIE, SESSION_LONG_SECONDS, SESSION_SHORT_SECONDS } from "@/lib/auth/constants";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "teacher";
}

const key = () => new TextEncoder().encode(env.sessionSecret);

export async function createSession(user: SessionUser, remember: boolean) {
  const maxAge = remember ? SESSION_LONG_SECONDS : SESSION_SHORT_SECONDS;
  const token = await new SignJWT({ name: user.name, email: user.email, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${maxAge}s`)
    .sign(key());

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/** Verifies the cookie and confirms the account still exists. */
export async function getSessionUser(): Promise<SessionUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    if (!payload.sub) return null;
    await connectDB();
    const admin = await Admin.findOne({ _id: payload.sub, deletedAt: null }).lean();
    if (!admin) return null;
    return { id: String(admin._id), name: admin.name, email: admin.email, role: admin.role as SessionUser["role"] };
  } catch {
    return null;
  }
}

/** For pages and actions that need a signed-in admin. */
export async function requireAdmin(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");
  return user;
}
