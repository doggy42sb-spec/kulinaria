import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getSafeRedirectPath } from "../../lib/supabase/config";
import LoginForm from "./login-form";
import styles from "./login.module.css";

export const metadata: Metadata = {
  title: "Iniciar sesión | Kulinaria",
  description: "Accede a tu experiencia Kulinaria.",
};

type LoginPageProps = {
  searchParams: Promise<{ error?: string; next?: string }>;
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <main className={styles.page}>
      <Link aria-label="Kulinaria, inicio" className={styles.brand} href="/">
        Kulinaria<span>.</span>
      </Link>
      <Suspense fallback={<p className={styles.description}>Cargando acceso...</p>}>
        <LoginContent searchParams={searchParams} />
      </Suspense>
      <p className={styles.footer}>
        Al continuar, iniciarás sesión o crearás una cuenta de Kulinaria.
      </p>
    </main>
  );
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const nextPath = getSafeRedirectPath(params.next);
  const callbackError =
    params.error === "callback"
      ? "No pudimos completar el acceso. Inténtalo nuevamente."
      : params.error === "disabled"
        ? "Tu cuenta está desactivada. Contacta al equipo de Kulinaria."
        : undefined;

  return <LoginForm callbackError={callbackError} nextPath={nextPath} />;
}
