"use client";

import { useActionState, useMemo, useState } from "react";
import {
  USER_ROLE_LABELS,
  type AdminUserDTO,
  type UserRoleValue,
} from "../../../lib/catalog/types";
import { updateUserRoleAction } from "../actions";
import styles from "../admin.module.css";

const ROLE_OPTIONS: UserRoleValue[] = ["CUSTOMER", "ADMIN", "SUPER_ADMIN"];

function UserRowForm({
  user,
  isSelf,
}: {
  user: AdminUserDTO;
  isSelf: boolean;
}) {
  const [state, action, pending] = useActionState(updateUserRoleAction, null);

  return (
    <tr>
      <td>
        <strong>{user.fullName || "Sin nombre"}</strong>
        <div className={styles.itemSub}>{user.email}</div>
      </td>
      <td>
        <span
          className={`${styles.badge} ${
            user.role === "SUPER_ADMIN"
              ? styles.badgeAccent
              : user.role === "ADMIN"
                ? styles.badgeSuccess
                : ""
          }`}
        >
          {USER_ROLE_LABELS[user.role]}
        </span>
      </td>
      <td>
        <span
          className={`${styles.badge} ${
            user.isActive ? styles.badgeSuccess : styles.badgeMuted
          }`}
        >
          {user.isActive ? "Activo" : "Desactivado"}
        </span>
      </td>
      <td>
        {isSelf ? (
          <span className={styles.fieldHint}>Tu cuenta (protegida)</span>
        ) : (
          <form action={action} className={styles.inlineForm}>
            <input name="userId" type="hidden" value={user.id} />
            <select
              aria-label={`Rol de ${user.email}`}
              className={styles.select}
              defaultValue={user.role}
              name="role"
              style={{ width: "auto" }}
            >
              {ROLE_OPTIONS.map((role) => (
                <option key={role} value={role}>
                  {USER_ROLE_LABELS[role]}
                </option>
              ))}
            </select>
            <label className={styles.checkboxRow}>
              <input
                defaultChecked={user.isActive}
                name="isActive"
                type="checkbox"
              />
              Activo
            </label>
            <button className={styles.secondaryBtn} disabled={pending} type="submit">
              {pending ? "Guardando..." : "Guardar"}
            </button>
            {state && (
              <span
                className={
                  state.kind === "error" ? styles.alertError : styles.alertSuccess
                }
                style={{ padding: "4px 8px" }}
              >
                {state.text}
              </span>
            )}
          </form>
        )}
      </td>
    </tr>
  );
}

export default function UsersManager({
  users,
  currentUserId,
}: {
  users: AdminUserDTO[];
  currentUserId: string;
}) {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"ALL" | UserRoleValue>("ALL");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return users.filter((user) => {
      if (roleFilter !== "ALL" && user.role !== roleFilter) return false;
      if (!query) return true;
      return (
        user.email.toLowerCase().includes(query) ||
        (user.fullName?.toLowerCase().includes(query) ?? false)
      );
    });
  }, [users, search, roleFilter]);

  return (
    <>
      <div className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>Control de acceso (Super Admin)</p>
          <h1 className={styles.pageTitle}>Usuarios y permisos</h1>
          <p className={styles.pageSubtitle}>
            Asigna qué cuentas pueden entrar a /admin para editar platillos y productos.
          </p>
        </div>
      </div>

      <section className={styles.panel}>
        <div className={styles.toolbar}>
          <input
            aria-label="Buscar usuarios"
            className={styles.searchInput}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por correo o nombre..."
            type="search"
            value={search}
          />
          <div className={styles.filterPillRow}>
            <button
              className={`${styles.filterPill}${
                roleFilter === "ALL" ? ` ${styles.filterPillActive}` : ""
              }`}
              onClick={() => setRoleFilter("ALL")}
              type="button"
            >
              Todos ({users.length})
            </button>
            {ROLE_OPTIONS.map((role) => (
              <button
                className={`${styles.filterPill}${
                  roleFilter === role ? ` ${styles.filterPillActive}` : ""
                }`}
                key={role}
                onClick={() => setRoleFilter(role)}
                type="button"
              >
                {USER_ROLE_LABELS[role]}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Rol actual</th>
                <th>Estado</th>
                <th>Cambiar permisos</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <UserRowForm
                  isSelf={user.id === currentUserId}
                  key={user.id}
                  user={user}
                />
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <p className={styles.emptyState}>No se encontraron usuarios.</p>
        )}
      </section>
    </>
  );
}
