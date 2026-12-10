"use client";

import { useActionState, useState } from "react";
import {
  googleSignInAction,
  magicLinkAction,
  passwordAuthAction,
} from "./actions";
import styles from "./login.module.css";

type LoginMode = "sign-in" | "sign-up" | "magic-link";

function ActionMessage({
  state,
}: {
  state: { kind: "error" | "message"; text: string } | null;
}) {
  if (!state) return null;

  return (
    <p
      aria-live="polite"
      className={state.kind === "error" ? styles.error : styles.message}
      role={state.kind === "error" ? "alert" : "status"}
    >
      {state.text}
    </p>
  );
}

export default function LoginForm({
  callbackError,
  nextPath,
}: {
  callbackError?: string;
  nextPath: string;
}) {
  const [mode, setMode] = useState<LoginMode>("sign-in");
  const [passwordState, passwordAction, passwordPending] = useActionState(
    passwordAuthAction,
    null,
  );
  const [magicState, magicAction, magicPending] = useActionState(
    magicLinkAction,
    null,
  );
  const [googleState, googleAction, googlePending] = useActionState(
    googleSignInAction,
    null,
  );

  return (
    <section aria-labelledby="login-title" className={styles.card}>
      <p className={styles.eyebrow}>Tu espacio Kulinaria</p>
      <h1 id="login-title">
        {mode === "sign-up"
          ? "Crea tu cuenta"
          : mode === "magic-link"
            ? "Entra con tu correo"
            : "Bienvenido de vuelta"}
      </h1>
      <p className={styles.description}>
        Organiza tu semana y disfruta una experiencia hecha a tu medida.
      </p>

      <form action={googleAction}>
        <input name="next" type="hidden" value={nextPath} />
        <button className={styles.googleButton} disabled={googlePending} type="submit">
          <span aria-hidden="true" className={styles.googleMark}>
            G
          </span>
          {googlePending ? "Conectando..." : "Continuar con Google"}
        </button>
      </form>
      <ActionMessage state={googleState} />
      {callbackError ? (
        <p className={styles.error} role="alert">
          {callbackError}
        </p>
      ) : null}

      <div aria-hidden="true" className={styles.divider}>
        <span>o continúa con correo</span>
      </div>

      {mode === "magic-link" ? (
        <form action={magicAction} className={styles.form}>
          <input name="next" type="hidden" value={nextPath} />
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
          <ActionMessage state={magicState} />
          <button className={styles.primaryButton} disabled={magicPending} type="submit">
            {magicPending ? "Enviando enlace..." : "Enviarme un enlace"}
          </button>
          <button
            className={styles.textButton}
            onClick={() => setMode("sign-in")}
            type="button"
          >
            Volver al acceso con contraseña
          </button>
        </form>
      ) : (
        <form action={passwordAction} className={styles.form} key={mode}>
          <input name="mode" type="hidden" value={mode} />
          <input name="next" type="hidden" value={nextPath} />
          {mode === "sign-up" ? (
            <label className={styles.field}>
              <span>Nombre completo</span>
              <input
                autoComplete="name"
                minLength={2}
                name="fullName"
                placeholder="Tu nombre"
                required
                type="text"
              />
            </label>
          ) : null}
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
          <label className={styles.field}>
            <span>Contraseña</span>
            <input
              autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
              minLength={mode === "sign-up" ? 8 : undefined}
              name="password"
              placeholder="Mínimo 8 caracteres"
              required
              type="password"
            />
          </label>
          <ActionMessage state={passwordState} />
          <button
            className={styles.primaryButton}
            disabled={passwordPending}
            type="submit"
          >
            {passwordPending
              ? "Procesando..."
              : mode === "sign-up"
                ? "Crear cuenta"
                : "Iniciar sesión"}
          </button>
          {mode === "sign-in" ? (
            <a className={styles.textButton} href="/forgot-password">
              ¿Olvidaste tu contraseña?
            </a>
          ) : null}
          <div className={styles.modeLinks}>
            <button
              className={styles.textButton}
              onClick={() => setMode(mode === "sign-up" ? "sign-in" : "sign-up")}
              type="button"
            >
              {mode === "sign-up"
                ? "Ya tengo una cuenta"
                : "Crear cuenta con correo"}
            </button>
            <button
              className={styles.textButton}
              onClick={() => setMode("magic-link")}
              type="button"
            >
              Usar magic link
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
