"use client";

import { useActionState, useMemo, useState } from "react";
import {
  centsToMxnNumber,
  formatMxnFromCents,
  type CatalogProductCategoryDTO,
  type CatalogProductDTO,
  type CatalogProductVariantDTO,
} from "../../../lib/catalog/types";
import {
  deleteVariantAction,
  saveCategoryAction,
  saveProductAction,
  saveVariantAction,
  toggleProductActiveAction,
} from "../actions";
import styles from "../admin.module.css";

type EditorMode = "product" | "category";

export default function ProductsManager({
  categories,
}: {
  categories: CatalogProductCategoryDTO[];
}) {
  const [editorMode, setEditorMode] = useState<EditorMode>("product");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [editingVariant, setEditingVariant] = useState<{
    productId: string;
    variant: CatalogProductVariantDTO | null;
  } | null>(null);
  const [formVersion, setFormVersion] = useState(0);

  const [productState, productAction, productPending] = useActionState(
    saveProductAction,
    null,
  );
  const [categoryState, categoryAction, categoryPending] = useActionState(
    saveCategoryAction,
    null,
  );
  const [variantState, variantAction, variantPending] = useActionState(
    saveVariantAction,
    null,
  );

  const allProducts = useMemo(
    () =>
      categories.flatMap((category) =>
        category.products.map((product) => ({
          ...product,
          categoryTitle: `${category.titleTop} ${category.titleBottom}`,
        })),
      ),
    [categories],
  );

  const filteredProducts = useMemo(() => {
    if (categoryFilter === "ALL") return allProducts;
    return allProducts.filter((product) => product.categoryId === categoryFilter);
  }, [allProducts, categoryFilter]);

  const selectedProduct: CatalogProductDTO | null = useMemo(
    () => allProducts.find((item) => item.id === selectedProductId) ?? null,
    [allProducts, selectedProductId],
  );

  const selectedCategory: CatalogProductCategoryDTO | null = useMemo(
    () => categories.find((cat) => cat.id === selectedCategoryId) ?? null,
    [categories, selectedCategoryId],
  );

  function startNewProduct() {
    setEditorMode("product");
    setSelectedProductId(null);
    setFormVersion((v) => v + 1);
  }

  function startEditProduct(product: CatalogProductDTO) {
    setEditorMode("product");
    setSelectedProductId(product.id);
    setFormVersion((v) => v + 1);
  }

  function startNewCategory() {
    setEditorMode("category");
    setSelectedCategoryId(null);
    setFormVersion((v) => v + 1);
  }

  function startEditCategory(category: CatalogProductCategoryDTO) {
    setEditorMode("category");
    setSelectedCategoryId(category.id);
    setFormVersion((v) => v + 1);
  }

  return (
    <>
      <div className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>Tienda KFW</p>
          <h1 className={styles.pageTitle}>Productos y categorías KFW</h1>
          <p className={styles.pageSubtitle}>
            Edita categorías, precios, tallas, SKU y stock de la colección oficial.
          </p>
        </div>
        <div className={styles.rowActions}>
          <button className={styles.secondaryBtn} onClick={startNewCategory} type="button">
            + Nueva categoría
          </button>
          <button className={styles.primaryBtn} onClick={startNewProduct} type="button">
            + Nuevo producto
          </button>
        </div>
      </div>

      <section className={styles.panel} style={{ marginBottom: 24 }}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>Categorías ({categories.length})</h2>
        </div>
        <div className={styles.toolbar}>
          <button
            className={`${styles.filterPill}${
              categoryFilter === "ALL" ? ` ${styles.filterPillActive}` : ""
            }`}
            onClick={() => setCategoryFilter("ALL")}
            type="button"
          >
            Todas ({allProducts.length})
          </button>
          {categories.map((category) => (
            <div className={styles.rowActions} key={category.id}>
              <button
                className={`${styles.filterPill}${
                  categoryFilter === category.id ? ` ${styles.filterPillActive}` : ""
                }`}
                onClick={() => setCategoryFilter(category.id)}
                type="button"
              >
                {category.titleTop} {category.titleBottom} ({category.products.length})
              </button>
              <button
                className={styles.secondaryBtn}
                onClick={() => startEditCategory(category)}
                type="button"
              >
                Editar cat.
              </button>
            </div>
          ))}
        </div>
      </section>

      <div className={styles.splitGrid}>
        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>
              Productos ({filteredProducts.length})
            </h2>
          </div>

          {filteredProducts.length === 0 ? (
            <p className={styles.emptyState}>
              No hay productos en esta categoría todavía.
            </p>
          ) : (
            <div className={styles.list}>
              {filteredProducts.map((product) => {
                const isVariantTarget = editingVariant?.productId === product.id;

                return (
                  <article
                    className={`${styles.itemRow}${
                      product.id === selectedProductId && editorMode === "product"
                        ? ` ${styles.itemRowSelected}`
                        : ""
                    }${!product.isActive ? ` ${styles.itemRowInactive}` : ""}`}
                    key={product.id}
                    style={{ flexDirection: "column", alignItems: "stretch" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 12,
                        flexWrap: "wrap",
                      }}
                    >
                      <div className={styles.itemLead}>
                        <div className={styles.thumb}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            alt={product.name}
                            height={58}
                            src={product.imageUrl}
                            width={58}
                          />
                        </div>
                        <div className={styles.itemMeta}>
                          <p className={styles.itemTitle}>{product.name}</p>
                          <p className={styles.itemSub}>
                            {product.categoryTitle} · {product.tag}
                          </p>
                          <div className={styles.badgeRow}>
                            <span className={`${styles.badge} ${styles.badgeAccent}`}>
                              {formatMxnFromCents(product.priceCents)}
                            </span>
                            <span className={styles.badge}>
                              {product.variants.length}{" "}
                              {product.variants.length === 1 ? "variante" : "variantes"}
                            </span>
                            <span
                              className={`${styles.badge} ${
                                product.isActive
                                  ? styles.badgeSuccess
                                  : styles.badgeMuted
                              }`}
                            >
                              {product.isActive ? "Activo" : "Oculto"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className={styles.rowActions}>
                        <button
                          className={styles.secondaryBtn}
                          onClick={() => startEditProduct(product)}
                          type="button"
                        >
                          Editar
                        </button>
                        <button
                          className={styles.secondaryBtn}
                          onClick={() =>
                            setEditingVariant(
                              isVariantTarget
                                ? null
                                : { productId: product.id, variant: null },
                            )
                          }
                          type="button"
                        >
                          {isVariantTarget ? "Cerrar tallas" : "Tallas / stock"}
                        </button>
                        <form action={toggleProductActiveAction}>
                          <input name="id" type="hidden" value={product.id} />
                          <input
                            name="nextActive"
                            type="hidden"
                            value={product.isActive ? "false" : "true"}
                          />
                          <button className={styles.secondaryBtn} type="submit">
                            {product.isActive ? "Ocultar" : "Activar"}
                          </button>
                        </form>
                      </div>
                    </div>

                    {isVariantTarget && (
                      <div className={styles.variantSection}>
                        <div className={styles.variantList}>
                          {product.variants.map((variant) => (
                            <div className={styles.variantRow} key={variant.id}>
                              <div>
                                <strong>{variant.size}</strong>
                                {variant.sku ? ` · SKU: ${variant.sku}` : ""} · Stock:{" "}
                                <strong>{variant.stock}</strong>
                                {variant.priceCentsOverride
                                  ? ` · ${formatMxnFromCents(variant.priceCentsOverride)}`
                                  : ""}
                                {!variant.isActive ? " · (Oculta)" : ""}
                              </div>
                              <div className={styles.rowActions}>
                                <button
                                  className={styles.secondaryBtn}
                                  onClick={() =>
                                    setEditingVariant({
                                      productId: product.id,
                                      variant,
                                    })
                                  }
                                  type="button"
                                >
                                  Editar
                                </button>
                                <form action={deleteVariantAction}>
                                  <input name="id" type="hidden" value={variant.id} />
                                  <button className={styles.dangerBtn} type="submit">
                                    Eliminar
                                  </button>
                                </form>
                              </div>
                            </div>
                          ))}
                        </div>

                        <form
                          action={variantAction}
                          className={styles.form}
                          key={`var-${product.id}-${editingVariant?.variant?.id ?? "new"}`}
                          style={{ marginTop: 12 }}
                        >
                          <input name="productId" type="hidden" value={product.id} />
                          {editingVariant?.variant && (
                            <input
                              name="id"
                              type="hidden"
                              value={editingVariant.variant.id}
                            />
                          )}

                          <div className={styles.formGrid4}>
                            <label className={styles.field}>
                              <span className={styles.fieldLabel}>Talla *</span>
                              <input
                                className={styles.input}
                                defaultValue={editingVariant?.variant?.size ?? ""}
                                name="size"
                                placeholder="M / 750 ml"
                                required
                                type="text"
                              />
                            </label>
                            <label className={styles.field}>
                              <span className={styles.fieldLabel}>Stock *</span>
                              <input
                                className={styles.input}
                                defaultValue={editingVariant?.variant?.stock ?? 20}
                                min={0}
                                name="stock"
                                required
                                type="number"
                              />
                            </label>
                            <label className={styles.field}>
                              <span className={styles.fieldLabel}>SKU</span>
                              <input
                                className={styles.input}
                                defaultValue={editingVariant?.variant?.sku ?? ""}
                                name="sku"
                                placeholder="Opcional"
                                type="text"
                              />
                            </label>
                            <label className={styles.field}>
                              <span className={styles.fieldLabel}>Precio esp. (MXN)</span>
                              <input
                                className={styles.input}
                                defaultValue={
                                  editingVariant?.variant?.priceCentsOverride
                                    ? centsToMxnNumber(
                                        editingVariant.variant.priceCentsOverride,
                                      )
                                    : ""
                                }
                                min={0}
                                name="priceOverrideMxn"
                                placeholder="Base"
                                step="1"
                                type="number"
                              />
                            </label>
                          </div>

                          <div className={styles.formFooter}>
                            <label className={styles.checkboxRow}>
                              <input
                                defaultChecked={
                                  editingVariant?.variant
                                    ? editingVariant.variant.isActive
                                    : true
                                }
                                name="isActive"
                                type="checkbox"
                              />
                              Variante activa
                            </label>
                            <div className={styles.rowActions}>
                              {editingVariant?.variant && (
                                <button
                                  className={styles.secondaryBtn}
                                  onClick={() =>
                                    setEditingVariant({
                                      productId: product.id,
                                      variant: null,
                                    })
                                  }
                                  type="button"
                                >
                                  Nueva talla
                                </button>
                              )}
                              <button
                                className={styles.primaryBtn}
                                disabled={variantPending}
                                type="submit"
                              >
                                {variantPending
                                  ? "Guardando..."
                                  : editingVariant?.variant
                                    ? "Actualizar talla"
                                    : "Agregar talla"}
                              </button>
                            </div>
                          </div>

                          {variantState && (
                            <p
                              className={
                                variantState.kind === "error"
                                  ? styles.alertError
                                  : styles.alertSuccess
                              }
                            >
                              {variantState.text}
                            </p>
                          )}
                        </form>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className={`${styles.panel} ${styles.panelSticky}`}>
          {editorMode === "category" ? (
            <>
              <div className={styles.panelHeader}>
                <h2 className={styles.panelTitle}>
                  {selectedCategory
                    ? `Editando categoría: ${selectedCategory.titleTop}`
                    : "Nueva categoría KFW"}
                </h2>
                <button
                  className={styles.secondaryBtn}
                  onClick={startNewProduct}
                  type="button"
                >
                  Ir a producto
                </button>
              </div>

              <form
                action={categoryAction}
                className={styles.form}
                key={`cat-${selectedCategory?.id ?? "new"}-${formVersion}`}
              >
                {selectedCategory && (
                  <input name="id" type="hidden" value={selectedCategory.id} />
                )}

                <div className={styles.formGrid2}>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Título línea 1 *</span>
                    <input
                      className={styles.input}
                      defaultValue={selectedCategory?.titleTop ?? ""}
                      name="titleTop"
                      placeholder="Ej. HOODIES &"
                      required
                      type="text"
                    />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Título línea 2 *</span>
                    <input
                      className={styles.input}
                      defaultValue={selectedCategory?.titleBottom ?? ""}
                      name="titleBottom"
                      placeholder="Ej. SHORTS"
                      required
                      type="text"
                    />
                  </label>
                </div>

                <div className={styles.formGrid2}>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Slug (opcional)</span>
                    <input
                      className={styles.input}
                      defaultValue={selectedCategory?.slug ?? ""}
                      name="slug"
                      type="text"
                    />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Orden</span>
                    <input
                      className={styles.input}
                      defaultValue={
                        selectedCategory?.sortOrder ?? categories.length + 1
                      }
                      name="sortOrder"
                      type="number"
                    />
                  </label>
                </div>

                <label className={styles.field}>
                  <span className={styles.fieldLabel}>Descripción *</span>
                  <textarea
                    className={styles.textarea}
                    defaultValue={selectedCategory?.description ?? ""}
                    name="description"
                    required
                  />
                </label>

                <div className={styles.formGrid2}>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Portada (URL o ruta) *</span>
                    <input
                      className={styles.input}
                      defaultValue={
                        selectedCategory?.coverImageUrl ??
                        "/products/70bf950b-d7a3-4e16-8b06-5f726451ad72.jpg"
                      }
                      name="coverImageUrl"
                      required
                      type="text"
                    />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Encuadre CSS</span>
                    <input
                      className={styles.input}
                      defaultValue={
                        selectedCategory?.imagePosition ?? "center 20%"
                      }
                      name="imagePosition"
                      type="text"
                    />
                  </label>
                </div>

                <label className={styles.checkboxRow}>
                  <input
                    defaultChecked={
                      selectedCategory ? selectedCategory.isActive : true
                    }
                    name="isActive"
                    type="checkbox"
                  />
                  Categoría visible en /mi-semana
                </label>

                {categoryState && (
                  <p
                    className={
                      categoryState.kind === "error"
                        ? styles.alertError
                        : styles.alertSuccess
                    }
                  >
                    {categoryState.text}
                  </p>
                )}

                <button
                  className={styles.primaryBtn}
                  disabled={categoryPending}
                  type="submit"
                >
                  {categoryPending
                    ? "Guardando..."
                    : selectedCategory
                      ? "Guardar categoría"
                      : "Crear categoría"}
                </button>
              </form>
            </>
          ) : (
            <>
              <div className={styles.panelHeader}>
                <h2 className={styles.panelTitle}>
                  {selectedProduct
                    ? `Editando: ${selectedProduct.name}`
                    : "Nuevo producto KFW"}
                </h2>
                {selectedProduct && (
                  <button
                    className={styles.secondaryBtn}
                    onClick={startNewProduct}
                    type="button"
                  >
                    Limpiar
                  </button>
                )}
              </div>

              <form
                action={productAction}
                className={styles.form}
                key={`prod-${selectedProduct?.id ?? "new"}-${formVersion}`}
              >
                {selectedProduct && (
                  <input name="id" type="hidden" value={selectedProduct.id} />
                )}

                <label className={styles.field}>
                  <span className={styles.fieldLabel}>Categoría *</span>
                  <select
                    className={styles.select}
                    defaultValue={
                      selectedProduct?.categoryId ?? categories[0]?.id ?? ""
                    }
                    name="categoryId"
                    required
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.titleTop} {cat.titleBottom}
                      </option>
                    ))}
                  </select>
                </label>

                <div className={styles.formGrid2}>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Nombre *</span>
                    <input
                      className={styles.input}
                      defaultValue={selectedProduct?.name ?? ""}
                      name="name"
                      required
                      type="text"
                    />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Slug (opcional)</span>
                    <input
                      className={styles.input}
                      defaultValue={selectedProduct?.slug ?? ""}
                      name="slug"
                      type="text"
                    />
                  </label>
                </div>

                <div className={styles.formGrid3}>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Precio (MXN) *</span>
                    <input
                      className={styles.input}
                      defaultValue={
                        selectedProduct
                          ? centsToMxnNumber(selectedProduct.priceCents)
                          : 599
                      }
                      min={1}
                      name="priceMxn"
                      required
                      step="1"
                      type="number"
                    />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Etiqueta *</span>
                    <input
                      className={styles.input}
                      defaultValue={selectedProduct?.tag ?? "Edición oficial"}
                      name="tag"
                      required
                      type="text"
                    />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Orden</span>
                    <input
                      className={styles.input}
                      defaultValue={
                        selectedProduct?.sortOrder ?? allProducts.length + 1
                      }
                      name="sortOrder"
                      type="number"
                    />
                  </label>
                </div>

                {!selectedProduct && (
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>
                      Tallas iniciales (separadas por coma)
                    </span>
                    <input
                      className={styles.input}
                      defaultValue="S, M, L, XL"
                      name="initialSizes"
                      placeholder="XS, S, M, L"
                      type="text"
                    />
                  </label>
                )}

                <label className={styles.field}>
                  <span className={styles.fieldLabel}>Descripción (opcional)</span>
                  <textarea
                    className={styles.textarea}
                    defaultValue={selectedProduct?.description ?? ""}
                    name="description"
                  />
                </label>

                <label className={styles.field}>
                  <span className={styles.fieldLabel}>Imagen (URL o ruta) *</span>
                  <input
                    className={styles.input}
                    defaultValue={
                      selectedProduct?.imageUrl ??
                      "/products/70bf950b-d7a3-4e16-8b06-5f726451ad72.jpg"
                    }
                    name="imageUrl"
                    required
                    type="text"
                  />
                </label>

                <label className={styles.checkboxRow}>
                  <input
                    defaultChecked={
                      selectedProduct ? selectedProduct.isActive : true
                    }
                    name="isActive"
                    type="checkbox"
                  />
                  Visible y activo en /mi-semana
                </label>

                {productState && (
                  <p
                    className={
                      productState.kind === "error"
                        ? styles.alertError
                        : styles.alertSuccess
                    }
                  >
                    {productState.text}
                  </p>
                )}

                <button
                  className={styles.primaryBtn}
                  disabled={productPending}
                  type="submit"
                >
                  {productPending
                    ? "Guardando..."
                    : selectedProduct
                      ? "Guardar producto"
                      : "Crear producto"}
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </>
  );
}
