import { redirect } from "next/navigation";
import { cache } from "react";
import { prisma } from "../prisma";
import type { UserRoleValue } from "../catalog/types";
import { createSupabasePageClient } from "../supabase/server";

export type SessionUser = {
  id: string;
  email: string;
  fullName: string | null;
  role: UserRoleValue;
  isActive: boolean;
};

export function isAdminRole(role: UserRoleValue): boolean {
  return role === "ADMIN" || role === "SUPER_ADMIN";
}

export function isSuperAdminRole(role: UserRoleValue): boolean {
  return role === "SUPER_ADMIN";
}

export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const supabase = await createSupabasePageClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error && error.name !== "AuthSessionMissingError") {
    throw error;
  }

  const claims = data?.claims;
  const userId = typeof claims?.sub === "string" ? claims.sub : null;

  if (!userId) {
    return null;
  }

  const claimEmail =
    typeof claims?.email === "string" ? claims.email.trim().toLowerCase() : "";

  let user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      fullName: true,
      role: true,
      isActive: true,
    },
  });

  if (!user) {
    const metadata =
      claims &&
      typeof claims.user_metadata === "object" &&
      claims.user_metadata !== null
        ? (claims.user_metadata as Record<string, unknown>)
        : null;
    const rawName =
      (typeof metadata?.full_name === "string" && metadata.full_name.trim()) ||
      (typeof metadata?.name === "string" && metadata.name.trim()) ||
      null;

    user = await prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: {
        id: userId,
        email: claimEmail || `${userId}@unknown.local`,
        fullName: rawName,
        role: "CUSTOMER",
        isActive: true,
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        role: true,
        isActive: true,
      },
    });
  }

  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role as UserRoleValue,
    isActive: user.isActive,
  };
});

export async function requireAuth(nextPath = "/mi-semana"): Promise<SessionUser> {
  const user = await getCurrentUser();

  if (!user) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }

  if (!user.isActive) {
    redirect("/login?error=disabled");
  }

  return user;
}

export async function requireAdmin(): Promise<SessionUser> {
  const user = await requireAuth("/admin");

  if (!isAdminRole(user.role)) {
    redirect("/mi-semana");
  }

  return user;
}

export async function requireSuperAdmin(): Promise<SessionUser> {
  const user = await requireAdmin();

  if (!isSuperAdminRole(user.role)) {
    redirect("/admin");
  }

  return user;
}

export async function assertAdminAction(): Promise<
  { ok: true; user: SessionUser } | { ok: false; error: string }
> {
  const user = await getCurrentUser();

  if (!user) {
    return { ok: false, error: "Tu sesión expiró. Inicia sesión de nuevo." };
  }

  if (!user.isActive) {
    return { ok: false, error: "Tu cuenta está desactivada." };
  }

  if (!isAdminRole(user.role)) {
    return { ok: false, error: "No tienes permisos de administrador." };
  }

  return { ok: true, user };
}

export async function assertSuperAdminAction(): Promise<
  { ok: true; user: SessionUser } | { ok: false; error: string }
> {
  const result = await assertAdminAction();
  if (!result.ok) {
    return result;
  }

  if (!isSuperAdminRole(result.user.role)) {
    return {
      ok: false,
      error: "Solo un Super Admin puede gestionar usuarios y roles.",
    };
  }

  return result;
}
