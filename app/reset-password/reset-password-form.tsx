"use client";

import { useActionState } from "react";
import { updatePasswordAction } from "../login/actions";
import styles from "../login/login.module.css";

export default function ResetPasswordForm() {
  const [state, action, pending] = useActionState(updatePasswordAction, null);

  return (
    <form action={action} className={styles.form}>
      <label className={styles.field}>
        <span>Nueva contraseña</span>
        <input
          autoComplete="new-password"
          minLength={8}
          name="password"
          placeholder="Mínimo 8 caracteres"
          required
          type="password"
        />
      </label>
      <label className={styles.field}>
        <span>Confirma la contraseña</span>
        <input
          autoComplete="new-password"
          minLength={8}
          name="confirmPassword"
          placeholder="Vuelve a escribirla"
          required
          type="password"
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
        {pending ? "Actualizando..." : "Actualizar contraseña"}
      </button>
    </form>
  );
}
