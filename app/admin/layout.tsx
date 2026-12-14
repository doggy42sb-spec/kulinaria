import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { isSuperAdminRole, requireAdmin } from "../../lib/auth/session";
import { USER_ROLE_LABELS } from "../../lib/catalog/types";
import { signOutAction } from "../login/actions";
import AdminNav from "./admin-nav";
import styles from "./admin.module.css";

export const metadata: Metadata = {
  title: "Admin | Kulinaria",
  description: "Panel interno de administración de catálogo y permisos de Kulinaria.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={<div className={styles.loadingShell}>Verificando acceso de administrador...</div>}
    >
      <ProtectedAdminShell>{children}</ProtectedAdminShell>
    </Suspense>
  );
}

async function ProtectedAdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();
  const isSuperAdmin = isSuperAdminRole(user.role);

  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <div className={styles.brandGroup}>
            <Link className={styles.brandLink} href="/admin">
              Kulinaria<span>.</span>
            </Link>
            <span className={styles.roleChip}>{USER_ROLE_LABELS[user.role]}</span>
          </div>

          <AdminNav isSuperAdmin={isSuperAdmin} />

          <div className={styles.topbarActions}>
            <Link className={styles.ghostLightBtn} href="/mi-semana">
              Ver /mi-semana
            </Link>
            <form action={signOutAction}>
              <button
                className={styles.ghostLightBtn}
                title={`Cerrar sesión (${user.email})`}
                type="submit"
              >
                Salir
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className={styles.content}>{children}</main>
    </div>
  );
}
