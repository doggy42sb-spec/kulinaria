"use client";

import { useActionState } from "react";
import { resetPasswordAction } from "../login/actions";
import styles from "../login/login.module.css";

export default function ForgotPasswordForm() {
  const [state, action, pending] = useActionState(resetPasswordAction, null);

  return (
    <form action={action} className={styles.form}>
      <label className={styles.field}>
        <span>Correo electrónico</span>
        <input
          autoComplete="email"
          name="email"
          placeholder="tu@correo.com"
          required
          type="email"
        />
      </label>
      {state ? (
        <p
          aria-live="polite"
          className={state.kind === "error" ? styles.error : styles.message}
          role={state.kind === "error" ? "alert" : "status"}
        >
          {state.text}
        </p>
      ) : null}
      <button className={styles.primaryButton} disabled={pending} type="submit">
        {pending ? "Enviando..." : "Enviar enlace"}
      </button>
      <a className={styles.textButton} href="/login">
        Volver a iniciar sesión
      </a>
    </form>
  );
}
