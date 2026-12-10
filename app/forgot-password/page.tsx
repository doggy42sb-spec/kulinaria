import type { Metadata } from "next";
import Link from "next/link";
import ForgotPasswordForm from "./forgot-password-form";
import styles from "../login/login.module.css";

export const metadata: Metadata = {
  title: "Recuperar contraseña | Kulinaria",
  description: "Recibe un enlace para restablecer tu contraseña Kulinaria.",
};

export default function ForgotPasswordPage() {
  return (
    <main className={styles.page}>
      <Link aria-label="Kulinaria, inicio" className={styles.brand} href="/">
        Kulinaria<span>.</span>
      </Link>
      <section aria-labelledby="forgot-title" className={styles.card}>
        <p className={styles.eyebrow}>Recupera tu acceso</p>
        <h1 id="forgot-title">Restablece tu contraseña</h1>
        <p className={styles.description}>
          Te enviaremos un enlace al correo asociado a tu cuenta.
        </p>
        <ForgotPasswordForm />
      </section>
    </main>
  );
}
