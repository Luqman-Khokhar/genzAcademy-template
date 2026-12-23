"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { env } from "@/lib/env";
import { Admin } from "@/lib/models/Admin";
import { createSession, destroySession, requireAdmin } from "@/lib/auth/session";
import { fieldErrors, loginSchema, passwordChangeSchema } from "@/lib/validation/schemas";
import type { ActionResult } from "@/types";

export type LoginState = { error?: string; fieldErrors?: Record<string, string>; email?: string } | undefined;

const safeNext = (next?: string) =>
  next && next.startsWith("/admin/") && !next.startsWith("//") ? next : "/admin/diplomas";

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    remember: formData.get("remember") === "on",
    next: String(formData.get("next") ?? "") || undefined,
  });
  const email = String(formData.get("email") ?? "").trim();
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error), email };

  try {
    await connectDB();
    const admin = await Admin.findOne({ email: parsed.data.email, deletedAt: null }).select("+passwordHash");
    const valid = admin ? await bcrypt.compare(parsed.data.password, admin.passwordHash) : false;
    if (!admin || !valid) return { error: "That email and password don't match an account.", email };

    admin.lastLoginAt = new Date();
    await admin.save();
    await createSession(
      { id: String(admin._id), name: admin.name, email: admin.email, role: admin.role as "admin" | "teacher" },
      parsed.data.remember,
    );
  } catch (err) {
    console.error("[auth] login failed", err);
    return { error: "We couldn't sign you in right now. Please try again.", email };
  }

  redirect(safeNext(parsed.data.next));
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login?loggedOut=1");
}

export async function changePasswordAction(input: {
  current: string;
  next: string;
  confirm: string;
}): Promise<ActionResult> {
  const user = await requireAdmin();
  if (env.demo) return { ok: false, error: "Password changes are turned off in the demo." };
  const parsed = passwordChangeSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Check the highlighted fields.", fieldErrors: fieldErrors(parsed.error) };
  }
  try {
    await connectDB();
    const admin = await Admin.findOne({ _id: user.id, deletedAt: null }).select("+passwordHash");
    if (!admin || !(await bcrypt.compare(parsed.data.current, admin.passwordHash))) {
      return { ok: false, error: "Current password is wrong.", fieldErrors: { current: "Current password is wrong." } };
    }
    admin.passwordHash = await bcrypt.hash(parsed.data.next, 12);
    await admin.save();
    return { ok: true, message: "Password updated", data: undefined };
  } catch (err) {
    console.error("[auth] password change failed", err);
    return { ok: false, error: "Couldn't update the password. Please try again." };
  }
}
