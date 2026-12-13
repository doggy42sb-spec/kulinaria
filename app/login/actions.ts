"use server";

import type { AuthError } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  getAuthCallbackUrl,
  getSafeRedirectPath,
} from "../../lib/supabase/config";
import { createSupabaseServerClient } from "../../lib/supabase/server";
import type { AuthActionState } from "../../lib/supabase/auth-state";

function readField(formData: FormData, name: string, trim = true) {
  const value = formData.get(name);
  if (typeof value !== "string") {
    return "";
  }

  return trim ? value.trim() : value;
}

function authErrorMessage(error: AuthError) {
  switch (error.code) {
    case "invalid_credentials":
      return "El correo o la contraseña no coinciden.";
    case "email_not_confirmed":
      return "Confirma tu correo antes de iniciar sesión.";
    case "weak_password":
      return "La contraseña no cumple los requisitos de seguridad.";
    default:
      return error.message;
  }
}

export async function passwordAuthAction(
  previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  void previousState;
  const mode = readField(formData, "mode");
  const email = readField(formData, "email").toLowerCase();
  const password = readField(formData, "password", false);
  const nextPath = getSafeRedirectPath(readField(formData, "next"));

  if (!email || !email.includes("@")) {
    return { kind: "error", text: "Escribe un correo válido." };
  }

  if (!password) {
    return { kind: "error", text: "Escribe tu contraseña." };
  }

  const supabase = await createSupabaseServerClient();

  if (mode === "sign-up") {
    const fullName = readField(formData, "fullName");

    if (fullName.length < 2) {
      return { kind: "error", text: "Escribe tu nombre completo." };
    }

    if (password.length < 8) {
      return {
        kind: "error",
        text: "La contraseña debe tener al menos 8 caracteres.",
      };
    }

    const requestHeaders = await headers();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: getAuthCallbackUrl(nextPath, requestHeaders),
      },
    });

    if (error) {
      return { kind: "error", text: authErrorMessage(error) };
    }

    if (data.session) {
      redirect(nextPath);
    }

    return {
      kind: "message",
      text: "Revisa tu correo para confirmar tu cuenta.",
    };
  }

  if (mode !== "sign-in") {
    return { kind: "error", text: "Selecciona un método de acceso válido." };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { kind: "error", text: authErrorMessage(error) };
  }

  redirect(nextPath);
}

export async function magicLinkAction(
  previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  void previousState;
  const email = readField(formData, "email").toLowerCase();
  const nextPath = getSafeRedirectPath(readField(formData, "next"));

  if (!email || !email.includes("@")) {
    return { kind: "error", text: "Escribe un correo válido." };
  }

  const requestHeaders = await headers();
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: getAuthCallbackUrl(nextPath, requestHeaders),
      shouldCreateUser: true,
    },
  });

  if (error) {
    return { kind: "error", text: authErrorMessage(error) };
  }

  return {
    kind: "message",
    text: "Si el correo puede registrarse, recibirás un enlace para continuar.",
  };
}

export async function googleSignInAction(
  previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  void previousState;
  const nextPath = getSafeRedirectPath(readField(formData, "next"));
  const requestHeaders = await headers();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: getAuthCallbackUrl(nextPath, requestHeaders) },
  });

  if (error) {
    return { kind: "error", text: authErrorMessage(error) };
  }

  if (!data.url) {
    return {
      kind: "error",
      text: "Supabase no devolvió la URL para iniciar con Google.",
    };
  }

  redirect(data.url);
}

export async function resetPasswordAction(
  previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  void previousState;
  const email = readField(formData, "email").toLowerCase();

  if (!email || !email.includes("@")) {
    return { kind: "error", text: "Escribe un correo válido." };
  }

  const requestHeaders = await headers();
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: getAuthCallbackUrl("/reset-password", requestHeaders),
  });

  if (error) {
    return { kind: "error", text: authErrorMessage(error) };
  }

  return {
    kind: "message",
    text: "Si existe una cuenta con ese correo, recibirás instrucciones para restablecer la contraseña.",
  };
}

export async function updatePasswordAction(
  previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  void previousState;
  const password = readField(formData, "password", false);
  const confirmPassword = readField(formData, "confirmPassword", false);

  if (password.length < 8) {
    return {
      kind: "error",
      text: "La contraseña debe tener al menos 8 caracteres.",
    };
  }

  if (password !== confirmPassword) {
    return { kind: "error", text: "Las contraseñas no coinciden." };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    return { kind: "error", text: authErrorMessage(error) };
  }

  redirect("/mi-semana");
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error("No se pudo cerrar la sesión de Supabase.", {
      cause: error,
    });
  }

  redirect("/login");
}
