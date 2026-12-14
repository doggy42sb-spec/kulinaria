"use client";

import { useActionState, useMemo, useState } from "react";
import {
  centsToMxnNumber,
  DIET_TYPE_LABELS,
  DIET_TYPE_OPTIONS,
  DISH_TIER_LABELS,
  DISH_TIER_OPTIONS,
  formatMxnFromCents,
  type CatalogDishDTO,
} from "../../../lib/catalog/types";
import { saveDishAction, toggleDishActiveAction } from "../actions";
import styles from "../admin.module.css";

type StatusFilter = "all" | "active" | "inactive";

export default function DishesManager({ dishes }: { dishes: CatalogDishDTO[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [formVersion, setFormVersion] = useState(0);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [imagePreview, setImagePreview] = useState("/dishes/pechuga.jpg");

  const [state, formAction, pending] = useActionState(saveDishAction, null);

  const selectedDish = useMemo(
    () => dishes.find((dish) => dish.id === selectedId) ?? null,
    [dishes, selectedId],
  );

  const filteredDishes = useMemo(() => {
    const query = search.trim().toLowerCase();
    return dishes.filter((dish) => {
      if (statusFilter === "active" && !dish.isActive) return false;
      if (statusFilter === "inactive" && dish.isActive) return false;
      if (!query) return true;
      return (
        dish.name.toLowerCase().includes(query) ||
        dish.slug.toLowerCase().includes(query) ||
        DISH_TIER_LABELS[dish.tier].toLowerCase().includes(query)
      );
    });
  }, [dishes, search, statusFilter]);

  function startCreate() {
    setSelectedId(null);
    setImagePreview("/dishes/pechuga.jpg");
    setFormVersion((v) => v + 1);
  }

  function startEdit(dish: CatalogDishDTO) {
    setSelectedId(dish.id);
    setImagePreview(dish.imageUrl);
    setFormVersion((v) => v + 1);
  }

  const formKey = `${selectedDish?.id ?? "new"}-${formVersion}`;

  return (
    <>
      <div className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>Catálogo de comidas</p>
          <h1 className={styles.pageTitle}>Platillos</h1>
          <p className={styles.pageSubtitle}>
            Crea, edita precios extra, macros, alérgenos o pausa platillos del menú.
          </p>
        </div>
        <button className={styles.primaryBtn} onClick={startCreate} type="button">
          + Nuevo platillo
        </button>
      </div>

      <div className={styles.splitGrid}>
        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>
              Listado ({filteredDishes.length} de {dishes.length})
            </h2>
          </div>

          <div className={styles.toolbar}>
            <input
              aria-label="Buscar platillos"
              className={styles.searchInput}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por nombre, slug o nivel..."
              type="search"
              value={search}
            />
            <div className={styles.filterPillRow}>
              {(
                [
                  { id: "all", label: "Todos" },
                  { id: "active", label: "Activos" },
                  { id: "inactive", label: "Ocultos" },
                ] as const
              ).map((option) => (
                <button
                  className={`${styles.filterPill}${
                    statusFilter === option.id ? ` ${styles.filterPillActive}` : ""
                  }`}
                  key={option.id}
                  onClick={() => setStatusFilter(option.id)}
                  type="button"
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {filteredDishes.length === 0 ? (
            <p className={styles.emptyState}>
              No se encontraron platillos con esos filtros.
            </p>
          ) : (
            <div className={styles.list}>
              {filteredDishes.map((dish) => {
                const isSelected = dish.id === selectedId;
                return (
                  <article
                    className={`${styles.itemRow}${
                      isSelected ? ` ${styles.itemRowSelected}` : ""
                    }${!dish.isActive ? ` ${styles.itemRowInactive}` : ""}`}
                    key={dish.id}
                  >
                    <div className={styles.itemLead}>
                      <div className={styles.thumb}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          alt={dish.name}
                          height={58}
                          src={dish.imageUrl}
                          width={58}
                        />
                      </div>
                      <div className={styles.itemMeta}>
                        <p className={styles.itemTitle}>{dish.name}</p>
                        <p className={styles.itemSub}>
                          {dish.grams} g · {dish.kcal} kcal · P{dish.protein} / C
                          {dish.carbs} / G{dish.fats}
                        </p>
                        <div className={styles.badgeRow}>
                          <span className={`${styles.badge} ${styles.badgeAccent}`}>
                            {DISH_TIER_LABELS[dish.tier]}
                            {dish.extraPriceCents > 0
                              ? ` (+${formatMxnFromCents(dish.extraPriceCents)})`
                              : " (Incluido)"}
                          </span>
                          {dish.diets.map((diet) => (
                            <span className={styles.badge} key={diet}>
                              {DIET_TYPE_LABELS[diet]}
                            </span>
                          ))}
                          <span
                            className={`${styles.badge} ${
                              dish.isActive ? styles.badgeSuccess : styles.badgeMuted
                            }`}
                          >
                            {dish.isActive ? "Activo" : "Oculto"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className={styles.rowActions}>
                      <button
                        className={styles.secondaryBtn}
                        onClick={() => startEdit(dish)}
                        type="button"
                      >
                        Editar
                      </button>
                      <form action={toggleDishActiveAction}>
                        <input name="id" type="hidden" value={dish.id} />
                        <input
                          name="nextActive"
                          type="hidden"
                          value={dish.isActive ? "false" : "true"}
                        />
                        <button className={styles.secondaryBtn} type="submit">
                          {dish.isActive ? "Ocultar" : "Activar"}
                        </button>
                      </form>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className={`${styles.panel} ${styles.panelSticky}`}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>
              {selectedDish ? `Editando: ${selectedDish.name}` : "Nuevo platillo"}
            </h2>
            {selectedDish && (
              <button className={styles.secondaryBtn} onClick={startCreate} type="button">
                Limpiar
              </button>
            )}
          </div>

          <form action={formAction} className={styles.form} key={formKey}>
            {selectedDish && (
              <input name="id" type="hidden" value={selectedDish.id} />
            )}

            <div className={styles.formGrid2}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Nombre *</span>
                <input
                  className={styles.input}
                  defaultValue={selectedDish?.name ?? ""}
                  name="name"
                  placeholder="Ej. Pechuga a las Brasas"
                  required
                  type="text"
                />
              </label>

              <label className={styles.field}>
                <span className={styles.fieldLabel}>Slug (opcional)</span>
                <input
                  className={styles.input}
                  defaultValue={selectedDish?.slug ?? ""}
                  name="slug"
                  placeholder="Se genera automático"
                  type="text"
                />
              </label>
            </div>

            <label className={styles.field}>
              <span className={styles.fieldLabel}>Descripción breve</span>
              <input
                className={styles.input}
                defaultValue={selectedDish?.description ?? ""}
                name="description"
                placeholder="Resumen editorial del platillo"
                type="text"
              />
            </label>

            <div className={styles.formGrid3}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Nivel *</span>
                <select
                  className={styles.select}
                  defaultValue={selectedDish?.tier ?? "SELECTO"}
                  name="tier"
                >
                  {DISH_TIER_OPTIONS.map((tier) => (
                    <option key={tier.id} value={tier.id}>
                      {tier.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.field}>
                <span className={styles.fieldLabel}>Extra (MXN)</span>
                <input
                  className={styles.input}
                  defaultValue={
                    selectedDish
                      ? centsToMxnNumber(selectedDish.extraPriceCents)
                      : 0
                  }
                  min={0}
                  name="extraPriceMxn"
                  step="1"
                  type="number"
                />
              </label>

              <label className={styles.field}>
                <span className={styles.fieldLabel}>Orden</span>
                <input
                  className={styles.input}
                  defaultValue={selectedDish?.sortOrder ?? dishes.length + 1}
                  name="sortOrder"
                  type="number"
                />
              </label>
            </div>

            <fieldset className={styles.field} style={{ border: "none", padding: 0, margin: 0 }}>
              <legend className={styles.fieldLabel}>Dietas compatibles *</legend>
              <div className={styles.checkboxGrid}>
                {DIET_TYPE_OPTIONS.map((diet) => (
                  <label className={styles.checkboxPill} key={diet.id}>
                    <input
                      defaultChecked={
                        selectedDish
                          ? selectedDish.diets.includes(diet.id)
                          : diet.id === "AL_FUEGO"
                      }
                      name="diets"
                      type="checkbox"
                      value={diet.id}
                    />
                    {diet.shortLabel}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className={styles.formGrid4}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Gramos *</span>
                <input
                  className={styles.input}
                  defaultValue={selectedDish?.grams ?? 350}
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
                  defaultValue={selectedDish?.kcal ?? 450}
                  min={0}
                  name="kcal"
                  required
                  type="number"
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Prot (g) *</span>
                <input
                  className={styles.input}
                  defaultValue={selectedDish?.protein ?? 40}
                  min={0}
                  name="protein"
                  required
                  type="number"
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Carbs (g) *</span>
                <input
                  className={styles.input}
                  defaultValue={selectedDish?.carbs ?? 18}
                  min={0}
                  name="carbs"
                  required
                  type="number"
                />
              </label>
            </div>

            <div className={styles.formGrid2}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Grasas (g) *</span>
                <input
                  className={styles.input}
                  defaultValue={selectedDish?.fats ?? 16}
                  min={0}
                  name="fats"
                  required
                  type="number"
                />
              </label>

              <label className={styles.field}>
                <span className={styles.fieldLabel}>Etiquetas de alérgenos</span>
                <input
                  className={styles.input}
                  defaultValue={selectedDish?.allergens.join(", ") ?? ""}
                  name="allergens"
                  placeholder="pescado, lacteos, ajonjoli"
                  type="text"
                />
              </label>
            </div>

            <label className={styles.field}>
              <span className={styles.fieldLabel}>Nota visible de alérgenos</span>
              <input
                className={styles.input}
                defaultValue={selectedDish?.allergenNote ?? ""}
                name="allergenNote"
                placeholder="Ej. Contiene pescado y ajonjolí."
                type="text"
              />
            </label>

            <label className={styles.field}>
              <span className={styles.fieldLabel}>Ingredientes (uno por línea)</span>
              <textarea
                className={styles.textarea}
                defaultValue={selectedDish?.ingredients.join("\n") ?? ""}
                name="ingredients"
                placeholder={"Pechuga al carbón\nTomate cherry rostizado"}
              />
            </label>

            <label className={styles.field}>
              <span className={styles.fieldLabel}>URL o ruta de imagen *</span>
              <input
                className={styles.input}
                defaultValue={selectedDish?.imageUrl ?? "/dishes/pechuga.jpg"}
                name="imageUrl"
                onChange={(event) => setImagePreview(event.target.value)}
                placeholder="/dishes/pechuga.jpg o https://..."
                required
                type="text"
              />
            </label>

            {imagePreview && (
              <div className={styles.previewBox}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Vista previa del platillo"
                  src={imagePreview}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            )}

            <label className={styles.checkboxRow}>
              <input
                defaultChecked={selectedDish ? selectedDish.isActive : true}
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
                  : selectedDish
                    ? "Guardar cambios"
                    : "Crear platillo"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}
