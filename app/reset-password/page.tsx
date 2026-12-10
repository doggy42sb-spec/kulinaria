import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createSupabasePageClient } from "../../lib/supabase/server";
import ResetPasswordForm from "./reset-password-form";
import styles from "../login/login.module.css";

export const metadata: Metadata = {
  title: "Restablecer contraseña | Kulinaria",
  description: "Crea una nueva contraseña para tu cuenta Kulinaria.",
};

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<main aria-busy="true">Validando el enlace...</main>}>
      <AuthenticatedResetPassword />
    </Suspense>
  );
}

async function AuthenticatedResetPassword() {
  const supabase = await createSupabasePageClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error && error.name !== "AuthSessionMissingError") {
    throw error;
  }

  if (!data?.claims) {
    redirect("/login");
  }

  return (
    <main className={styles.page}>
      <Link aria-label="Kulinaria, inicio" className={styles.brand} href="/">
        Kulinaria<span>.</span>
      </Link>
      <section aria-labelledby="reset-title" className={styles.card}>
        <p className={styles.eyebrow}>Seguridad de tu cuenta</p>
        <h1 id="reset-title">Crea una nueva contraseña</h1>
        <p className={styles.description}>
          Elige una contraseña segura para volver a tu cuenta.
        </p>
        <ResetPasswordForm />
      </section>
    </main>
  );
}
