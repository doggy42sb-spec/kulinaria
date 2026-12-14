import Link from "next/link";
import { Suspense } from "react";
import { isSuperAdminRole, requireAdmin } from "../../lib/auth/session";
import { getAdminDashboardStats } from "../../lib/catalog/queries";
import styles from "./admin.module.css";

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<p>Cargando resumen...</p>}>
      <AdminDashboardContent />
    </Suspense>
  );
}

async function AdminDashboardContent() {
  const user = await requireAdmin();
  const stats = await getAdminDashboardStats();
  const isSuperAdmin = isSuperAdminRole(user.role);

  return (
    <>
      <div className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>Consola operativa</p>
          <h1 className={styles.pageTitle}>
            Hola, {user.fullName || user.email}
          </h1>
          <p className={styles.pageSubtitle}>
            Todo cambio que guardes aquí se refleja directamente en /mi-semana.
          </p>
        </div>
      </div>

      <section aria-label="Indicadores del catálogo" className={styles.statsGrid}>
        <Link className={styles.statCard} href="/admin/platillos">
          <span className={styles.statLabel}>Platillos</span>
          <strong className={styles.statValue}>{stats.activeDishes}</strong>
          <span className={styles.statMeta}>
            {stats.activeDishes} activos de {stats.totalDishes} registrados
          </span>
        </Link>

        <Link className={styles.statCard} href="/admin/complementos">
          <span className={styles.statLabel}>Complementos</span>
          <strong className={styles.statValue}>{stats.activeComplements}</strong>
          <span className={styles.statMeta}>
            {stats.activeComplements} activos de {stats.totalComplements} registrados
          </span>
        </Link>

        <Link className={styles.statCard} href="/admin/productos">
          <span className={styles.statLabel}>Productos KFW</span>
          <strong className={styles.statValue}>{stats.activeProducts}</strong>
          <span className={styles.statMeta}>
            {stats.totalCategories} categorías · {stats.totalProducts} productos totales
          </span>
        </Link>

        {isSuperAdmin ? (
          <Link className={styles.statCard} href="/admin/usuarios">
            <span className={styles.statLabel}>Usuarios y roles</span>
            <strong className={styles.statValue}>{stats.totalUsers}</strong>
            <span className={styles.statMeta}>
              {stats.adminUsers}{" "}
              {stats.adminUsers === 1 ? "administrador" : "administradores"}
            </span>
          </Link>
        ) : (
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Tu nivel de acceso</span>
            <strong className={styles.statValue}>Admin</strong>
            <span className={styles.statMeta}>
              Puedes gestionar platillos, complementos y productos KFW.
            </span>
          </div>
        )}
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>Accesos rápidos</h2>
        </div>
        <div className={styles.toolbar}>
          <Link className={styles.primaryBtn} href="/admin/platillos">
            Gestionar platillos
          </Link>
          <Link className={styles.secondaryBtn} href="/admin/complementos">
            Gestionar complementos
          </Link>
          <Link className={styles.secondaryBtn} href="/admin/productos">
            Gestionar tienda KFW
          </Link>
          {isSuperAdmin && (
            <Link className={styles.secondaryBtn} href="/admin/usuarios">
              Gestionar roles de usuarios
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
