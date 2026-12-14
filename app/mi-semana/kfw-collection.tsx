"use client";

import Image from "next/image";
import { useState } from "react";
import {
  centsToMxnNumber,
  formatMxnFromCents,
  type CatalogProductCategoryDTO,
  type CatalogProductDTO,
} from "../../lib/catalog/types";
import styles from "./meal-week.module.css";

export type KfwCartItem = {
  id: string;
  name: string;
  size: string;
  price: number;
  quantity: number;
};

export default function KfwCollection({
  categories,
  cart,
  onAddItem,
}: {
  categories: CatalogProductCategoryDTO[];
  cart: KfwCartItem[];
  onAddItem: (product: { id: string; name: string; size: string; price: number }) => void;
}) {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [selectedVariantByProduct, setSelectedVariantByProduct] = useState<
    Record<string, string>
  >({});

  const activeCategory =
    categories.find((cat) => cat.id === activeCategoryId) ?? null;

  const totalGearCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function getSelectedVariant(product: CatalogProductDTO) {
    const chosenId = selectedVariantByProduct[product.id];
    return (
      product.variants.find((variant) => variant.id === chosenId) ??
      product.variants[0] ??
      null
    );
  }

  if (categories.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="kfw-title" className={styles.kfwSection} id="kfw">
      <div className={styles.kfwHeader}>
        <span aria-hidden="true" className={styles.kfwRuleLeft} />
        <h2 className={styles.kfwTitle} id="kfw-title">
          COLECCIÓN OFICIAL KFW
        </h2>
        <span aria-hidden="true" className={styles.kfwRuleRight} />
      </div>

      {totalGearCount > 0 && (
        <p className={styles.kfwBagStatus}>
          {totalGearCount}{" "}
          {totalGearCount === 1 ? "artículo KFW agregado" : "artículos KFW agregados"} a tu
          entrega semanal
        </p>
      )}

      <div className={styles.kfwGrid}>
        {categories.map((category) => {
          const addedInCategory = cart
            .filter((item) => category.products.some((p) => p.id === item.id))
            .reduce((sum, item) => sum + item.quantity, 0);

          return (
            <button
              className={styles.kfwCard}
              key={category.id}
              onClick={() => setActiveCategoryId(category.id)}
              type="button"
            >
              <span className={styles.kfwCardMedia}>
                <Image
                  alt={`${category.titleTop} ${category.titleBottom}`}
                  fill
                  sizes="(max-width: 700px) 130px, 160px"
                  src={category.coverImageUrl}
                  style={{ objectPosition: category.imagePosition }}
                />
              </span>

              <span className={styles.kfwCardBody}>
                <strong className={styles.kfwCardTitle}>
                  {category.titleTop}
                  <br />
                  {category.titleBottom}
                </strong>
                <span aria-hidden="true" className={styles.kfwCardRule} />
                <span className={styles.kfwCardDesc}>{category.description}</span>
                {addedInCategory > 0 && (
                  <span className={styles.kfwCardCount}>
                    +{addedInCategory} en tu envío
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {activeCategory && (
        <div
          aria-modal="true"
          className={styles.modalBackdrop}
          onClick={() => setActiveCategoryId(null)}
          role="dialog"
        >
          <div
            className={`${styles.modalSheet} ${styles.kfwModalSheet}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div>
                <p className={styles.modalEyebrow}>Colección Oficial KFW</p>
                <h2>
                  {activeCategory.titleTop} {activeCategory.titleBottom}
                </h2>
              </div>
              <button
                aria-label="Cerrar colección KFW"
                className={styles.modalClose}
                onClick={() => setActiveCategoryId(null)}
                type="button"
              >
                ✕
              </button>
            </div>

            <p className={styles.kfwModalSubtitle}>{activeCategory.description}</p>

            {activeCategory.products.length === 0 ? (
              <p style={{ padding: "20px 0", opacity: 0.7 }}>
                Próximamente nuevos productos en esta categoría.
              </p>
            ) : (
              <div className={styles.kfwProductList}>
                {activeCategory.products.map((product) => {
                  const chosenVariant = getSelectedVariant(product);
                  const chosenSize = chosenVariant?.size ?? "Unitalla";
                  const effectivePriceCents =
                    chosenVariant?.priceCentsOverride ?? product.priceCents;
                  const outOfStock =
                    chosenVariant !== null && chosenVariant.stock <= 0;
                  const inCart = cart.find(
                    (item) => item.id === product.id && item.size === chosenSize,
                  );

                  return (
                    <article className={styles.kfwProductRow} key={product.id}>
                      <div className={styles.kfwProductThumb}>
                        <Image
                          alt={product.name}
                          fill
                          sizes="96px"
                          src={product.imageUrl}
                        />
                      </div>

                      <div className={styles.kfwProductInfo}>
                        <span className={styles.kfwProductTag}>{product.tag}</span>
                        <h3>{product.name}</h3>
                        <p className={styles.kfwProductPrice}>
                          {formatMxnFromCents(effectivePriceCents)}
                        </p>

                        {product.variants.length > 0 && (
                          <div className={styles.kfwSizeRow}>
                            {product.variants.map((variant) => (
                              <button
                                aria-pressed={chosenVariant?.id === variant.id}
                                className={`${styles.kfwSizePill}${
                                  chosenVariant?.id === variant.id
                                    ? ` ${styles.kfwSizePillActive}`
                                    : ""
                                }`}
                                key={variant.id}
                                onClick={() =>
                                  setSelectedVariantByProduct((prev) => ({
                                    ...prev,
                                    [product.id]: variant.id,
                                  }))
                                }
                                type="button"
                              >
                                {variant.size}
                              </button>
                            ))}
                          </div>
                        )}

                        <button
                          className={styles.kfwAddButton}
                          disabled={outOfStock}
                          onClick={() =>
                            onAddItem({
                              id: product.id,
                              name: product.name,
                              size: chosenSize,
                              price: centsToMxnNumber(effectivePriceCents),
                            })
                          }
                          type="button"
                        >
                          {outOfStock
                            ? "Agotado"
                            : inCart
                              ? `Agregado (${inCart.quantity}) · Añadir otro`
                              : "+ Añadir a mi entrega"}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
