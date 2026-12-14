"use client";

import { useActionState, useMemo, useState } from "react";
import {
  centsToMxnNumber,
  COMPLEMENT_CATEGORY_LABELS,
  COMPLEMENT_CATEGORY_OPTIONS,
  formatMxnFromCents,
  type CatalogComplementDTO,
  type ComplementCategoryValue,
} from "../../../lib/catalog/types";
import {
  saveComplementAction,
  toggleComplementActiveAction,
} from "../actions";
import styles from "../admin.module.css";

export default function ComplementsManager({
  complements,
}: {
  complements: CatalogComplementDTO[];
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [formVersion, setFormVersion] = useState(0);
  const [categoryFilter, setCategoryFilter] = useState<
    "ALL" | ComplementCategoryValue
  >("ALL");
  const [imagePreview, setImagePreview] = useState("/sides/ensalada-cesar.jpg");

  const [state, formAction, pending] = useActionState(
    saveComplementAction,
    null,
  );

  const selected = useMemo(
    () => complements.find((item) => item.id === selectedId) ?? null,
    [complements, selectedId],
  );

  const filtered = useMemo(() => {
    if (categoryFilter === "ALL") return complements;
    return complements.filter((item) => item.category === categoryFilter);
  }, [complements, categoryFilter]);

  function startCreate() {
    setSelectedId(null);
    setImagePreview("/sides/ensalada-cesar.jpg");
    setFormVersion((v) => v + 1);
  }

  function startEdit(item: CatalogComplementDTO) {
    setSelectedId(item.id);
    setImagePreview(item.imageUrl);
    setFormVersion((v) => v + 1);
  }

  const formKey = `${selected?.id ?? "new"}-${formVersion}`;

  return (
    <>
      <div className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>Segundo tiempo</p>
          <h1 className={styles.pageTitle}>Complementos</h1>
          <p className={styles.pageSubtitle}>
            Administra ensaladas, snacks fit y postres fit disponibles en /mi-semana.
          </p>
        </div>
        <button className={styles.primaryBtn} onClick={startCreate} type="button">
          + Nuevo complemento
        </button>
      </div>

      <div className={styles.splitGrid}>
        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>
              Listado ({filtered.length} de {complements.length})
            </h2>
          </div>

          <div className={styles.toolbar}>
            <div className={styles.filterPillRow}>
              <button
                className={`${styles.filterPill}${
                  categoryFilter === "ALL" ? ` ${styles.filterPillActive}` : ""
                }`}
                onClick={() => setCategoryFilter("ALL")}
                type="button"
              >
                Todos
              </button>
              {COMPLEMENT_CATEGORY_OPTIONS.map((option) => (
                <button
                  className={`${styles.filterPill}${
                    categoryFilter === option.id
                      ? ` ${styles.filterPillActive}`
                      : ""
                  }`}
                  key={option.id}
                  onClick={() => setCategoryFilter(option.id)}
                  type="button"
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className={styles.emptyState}>No hay complementos en esta categoría.</p>
          ) : (
            <div className={styles.list}>
              {filtered.map((item) => (
                <article
                  className={`${styles.itemRow}${
                    item.id === selectedId ? ` ${styles.itemRowSelected}` : ""
                  }${!item.isActive ? ` ${styles.itemRowInactive}` : ""}`}
                  key={item.id}
                >
                  <div className={styles.itemLead}>
                    <div className={styles.thumb}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        alt={item.name}
                        height={58}
                        src={item.imageUrl}
                        width={58}
                      />
                    </div>
                    <div className={styles.itemMeta}>
                      <p className={styles.itemTitle}>{item.name}</p>
                      <p className={styles.itemSub}>
                        {item.grams} g · {item.kcal} kcal
                      </p>
                      <div className={styles.badgeRow}>
                        <span className={styles.badge}>
                          {COMPLEMENT_CATEGORY_LABELS[item.category]}
                        </span>
                        <span className={`${styles.badge} ${styles.badgeAccent}`}>
                          {item.extraPriceCents > 0
                            ? `+${formatMxnFromCents(item.extraPriceCents)}`
                            : "Incluido"}
                        </span>
                        <span
                          className={`${styles.badge} ${
                            item.isActive ? styles.badgeSuccess : styles.badgeMuted
                          }`}
                        >
                          {item.isActive ? "Activo" : "Oculto"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.rowActions}>
                    <button
                      className={styles.secondaryBtn}
                      onClick={() => startEdit(item)}
                      type="button"
                    >
                      Editar
                    </button>
                    <form action={toggleComplementActiveAction}>
                      <input name="id" type="hidden" value={item.id} />
                      <input
                        name="nextActive"
                        type="hidden"
                        value={item.isActive ? "false" : "true"}
                      />
                      <button className={styles.secondaryBtn} type="submit">
                        {item.isActive ? "Ocultar" : "Activar"}
                      </button>
                    </form>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className={`${styles.panel} ${styles.panelSticky}`}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>
              {selected ? `Editando: ${selected.name}` : "Nuevo complemento"}
            </h2>
            {selected && (
              <button className={styles.secondaryBtn} onClick={startCreate} type="button">
                Limpiar
              </button>
            )}
          </div>

          <form action={formAction} className={styles.form} key={formKey}>
            {selected && <input name="id" type="hidden" value={selected.id} />}

            <div className={styles.formGrid2}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Nombre *</span>
                <input
                  className={styles.input}
                  defaultValue={selected?.name ?? ""}
                  name="name"
                  required
                  type="text"
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Slug (opcional)</span>
                <input
                  className={styles.input}
                  defaultValue={selected?.slug ?? ""}
                  name="slug"
                  placeholder="Se genera automático"
                  type="text"
                />
              </label>
            </div>

            <div className={styles.formGrid2}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Categoría *</span>
                <select
                  className={styles.select}
                  defaultValue={selected?.category ?? "ENSALADAS"}
                  name="category"
                >
                  {COMPLEMENT_CATEGORY_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.field}>
                <span className={styles.fieldLabel}>Extra (MXN)</span>
                <input
                  className={styles.input}
                  defaultValue={
                    selected ? centsToMxnNumber(selected.extraPriceCents) : 0
                  }
                  min={0}
                  name="extraPriceMxn"
                  step="1"
                  type="number"
                />
              </label>
            </div>

            <label className={styles.field}>
              <span className={styles.fieldLabel}>Descripción *</span>
              <textarea
                className={styles.textarea}
                defaultValue={selected?.description ?? ""}
                name="description"
                required
              />
            </label>

            <div className={styles.formGrid3}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Gramos *</span>
                <input
                  className={styles.input}
                  defaultValue={selected?.grams ?? 160}
                  min={1}
                  name="grams"
                  required
                  type="number"
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Kcal *</span>
                <input
                  className={styles.input}
                  defaultValue={selected?.kcal ?? 140}
                  min={0}
                  name="kcal"
                  required
                  type="number"
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Orden</span>
                <input
                  className={styles.input}
                  defaultValue={selected?.sortOrder ?? complements.length + 1}
                  name="sortOrder"
                  type="number"
                />
              </label>
            </div>

            <div className={styles.formGrid2}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Alérgenos (comas)</span>
                <input
                  className={styles.input}
                  defaultValue={selected?.allergens.join(", ") ?? ""}
                  name="allergens"
                  placeholder="lacteos, gluten"
                  type="text"
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Nota de alérgenos</span>
                <input
                  className={styles.input}
                  defaultValue={selected?.allergenNote ?? ""}
                  name="allergenNote"
                  type="text"
                />
              </label>
            </div>

            <label className={styles.field}>
              <span className={styles.fieldLabel}>Imagen *</span>
              <input
                className={styles.input}
                defaultValue={selected?.imageUrl ?? "/sides/ensalada-cesar.jpg"}
                name="imageUrl"
                onChange={(event) => setImagePreview(event.target.value)}
                required
                type="text"
              />
            </label>

            {imagePreview && (
              <div className={styles.previewBox}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Vista previa del complemento"
                  src={imagePreview}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            )}

            <label className={styles.checkboxRow}>
              <input
                defaultChecked={selected ? selected.isActive : true}
                name="isActive"
                type="checkbox"
              />
              Visible y activo en /mi-semana
            </label>

            {state && (
              <p
                aria-live="polite"
                className={
                  state.kind === "error" ? styles.alertError : styles.alertSuccess
                }
                role={state.kind === "error" ? "alert" : "status"}
              >
                {state.text}
              </p>
            )}

            <div className={styles.formFooter}>
              <button className={styles.primaryBtn} disabled={pending} type="submit">
                {pending
                  ? "Guardando..."
                  : selected
                    ? "Guardar cambios"
                    : "Crear complemento"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}
