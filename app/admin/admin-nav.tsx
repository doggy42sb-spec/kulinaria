"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./admin.module.css";

type NavItem = {
  href: string;
  label: string;
  superAdminOnly?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/admin", label: "Resumen" },
  { href: "/admin/platillos", label: "Platillos" },
  { href: "/admin/complementos", label: "Complementos" },
  { href: "/admin/productos", label: "Productos KFW" },
  { href: "/admin/usuarios", label: "Usuarios", superAdminOnly: true },
];

export default function AdminNav({ isSuperAdmin }: { isSuperAdmin: boolean }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Navegación del panel de administración" className={styles.nav}>
      {NAV_ITEMS.filter((item) => !item.superAdminOnly || isSuperAdmin).map(
        (item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              className={`${styles.navLink}${isActive ? ` ${styles.navLinkActive}` : ""}`}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          );
        },
      )}
    </nav>
  );
}
