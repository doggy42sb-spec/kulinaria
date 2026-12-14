"use client";

import Image from "next/image";
import { useState } from "react";
import {
  centsToMxnNumber,
  COMPLEMENT_CATEGORY_OPTIONS,
  type CatalogComplementDTO,
  type ComplementCategoryValue,
} from "../../lib/catalog/types";
import styles from "./meal-week.module.css";

function getInitialSelection(
  options: CatalogComplementDTO[],
  currentSideName: string | null,
): {
  category: ComplementCategoryValue;
  index: number;
} {
  if (currentSideName) {
    const matched = options.find((item) => item.name === currentSideName);
    if (matched) {
      const catItems = options.filter(
        (item) => item.category === matched.category,
      );
      const idx = catItems.findIndex((item) => item.id === matched.id);
      return { category: matched.category, index: idx >= 0 ? idx : 0 };
    }
  }

  const firstCategoryWithItems =
    COMPLEMENT_CATEGORY_OPTIONS.find((cat) =>
      options.some((item) => item.category === cat.id),
    )?.id ?? "ENSALADAS";

  const catItems = options.filter(
    (item) => item.category === firstCategoryWithItems,
  );
  return {
    category: firstCategoryWithItems,
    index: catItems.length >= 3 ? 1 : 0,
  };
}

export default function ComplementModal({
  options,
  dayName,
  dishName,
  currentSide,
  onConfirm,
  onClear,
  onClose,
}: {
  options: CatalogComplementDTO[];
  dayName: string;
  dishName: string;
  currentSide: string | null;
  onConfirm: (option: CatalogComplementDTO) => void;
  onClear: () => void;
  onClose: () => void;
}) {
  const initial = getInitialSelection(options, currentSide);
  const [activeCategory, setActiveCategory] = useState<ComplementCategoryValue>(
    initial.category,
  );
  const [activeIndex, setActiveIndex] = useState<number>(initial.index);

  const items = options.filter((item) => item.category === activeCategory);
  const safeIndex = Math.min(activeIndex, Math.max(0, items.length - 1));
  const featured = items[safeIndex] ?? items[0];
  const prevIndex = items.length > 0 ? (safeIndex - 1 + items.length) % items.length : 0;
  const nextIndex = items.length > 0 ? (safeIndex + 1) % items.length : 0;
  const prevItem = items[prevIndex];
  const nextItem = items[nextIndex];

  function handleCategoryChange(cat: ComplementCategoryValue) {
    setActiveCategory(cat);
    const catItems = options.filter((item) => item.category === cat);
    setActiveIndex(catItems.length >= 3 ? 1 : 0);
  }

  return (
    <div
      aria-modal="true"
      className={styles.lightModalBackdrop}
      onClick={onClose}
      role="dialog"
    >
      <div
        className={styles.complementModal}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          aria-label="Cerrar selector de complemento"
          className={styles.complementClose}
          onClick={onClose}
          type="button"
        >
          ✕
        </button>

        <div className={styles.complementHeader}>
          <h2>Elegir tu complemento</h2>
          <p>Completa tu menú con el mejor balance</p>
          <span className={styles.complementDayTag}>
            {dayName} · {dishName}
          </span>
        </div>

        <div
          aria-label="Categorías de complementos"
          className={styles.complementTabs}
          role="tablist"
        >
          {COMPLEMENT_CATEGORY_OPTIONS.map((category) => (
            <button
              aria-selected={activeCategory === category.id}
              className={`${styles.complementTab}${
                activeCategory === category.id
                  ? ` ${styles.complementTabActive}`
                  : ""
              }`}
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              role="tab"
              type="button"
            >
              {category.label}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <p style={{ textAlign: "center", padding: "32px 16px", opacity: 0.7 }}>
            No hay complementos activos en esta categoría.
          </p>
        ) : (
          <>
            <div className={styles.complementCarousel}>
              {prevItem && items.length > 1 && (
                <button
                  aria-label={`Seleccionar ${prevItem.name}`}
                  className={`${styles.complementSideCard} ${styles.complementSideLeft}`}
                  onClick={() => setActiveIndex(prevIndex)}
                  type="button"
                >
                  <span className={styles.complementSideImg}>
                    <Image
                      alt={prevItem.name}
                      fill
                      sizes="150px"
                      src={prevItem.imageUrl}
                    />
                    <span className={styles.priceBadge}>
                      + ${centsToMxnNumber(prevItem.extraPriceCents)}
                    </span>
                  </span>
                  <strong>{prevItem.name}</strong>
                  <small>
                    {prevItem.grams} g · {prevItem.kcal} kcal
                  </small>
                </button>
              )}

              {featured && (
                <article className={styles.complementCenterCard}>
                  <div className={styles.complementCenterImg}>
                    <Image
                      alt={featured.name}
                      fill
                      sizes="260px"
                      src={featured.imageUrl}
                    />
                    <span className={styles.priceBadgeFeatured}>
                      + ${centsToMxnNumber(featured.extraPriceCents)}
                    </span>

                    {items.length > 1 && (
                      <>
                        <button
                          aria-label="Complemento anterior"
                          className={`${styles.carouselArrow} ${styles.carouselArrowLeft}`}
                          onClick={() => setActiveIndex(prevIndex)}
                          type="button"
                        >
                          ‹
                        </button>
                        <button
                          aria-label="Siguiente complemento"
                          className={`${styles.carouselArrow} ${styles.carouselArrowRight}`}
                          onClick={() => setActiveIndex(nextIndex)}
                          type="button"
                        >
                          ›
                        </button>
                      </>
                    )}
                  </div>

                  <div className={styles.complementCenterBody}>
                    <h3>{featured.name}</h3>
                    <p className={styles.complementCenterMacros}>
                      {featured.grams} g · {featured.kcal} kcal
                    </p>
                    <p className={styles.complementCenterDesc}>
                      {featured.description}
                    </p>
                  </div>
                </article>
              )}

              {nextItem && items.length > 2 && (
                <button
                  aria-label={`Seleccionar ${nextItem.name}`}
                  className={`${styles.complementSideCard} ${styles.complementSideRight}`}
                  onClick={() => setActiveIndex(nextIndex)}
                  type="button"
                >
                  <span className={styles.complementSideImg}>
                    <Image
                      alt={nextItem.name}
                      fill
                      sizes="150px"
                      src={nextItem.imageUrl}
                    />
                    <span className={styles.priceBadge}>
                      + ${centsToMxnNumber(nextItem.extraPriceCents)}
                    </span>
                  </span>
                  <strong>{nextItem.name}</strong>
                  <small>
                    {nextItem.grams} g · {nextItem.kcal} kcal
                  </small>
                </button>
              )}
            </div>

            <div aria-label="Opciones disponibles" className={styles.complementDots}>
              {items.map((item, idx) => (
                <button
                  aria-label={`Ver ${item.name}`}
                  aria-pressed={idx === safeIndex}
                  className={`${styles.complementDot}${
                    idx === safeIndex ? ` ${styles.complementDotActive}` : ""
                  }`}
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  type="button"
                />
              ))}
            </div>
          </>
        )}

        <div className={styles.complementFooter}>
          <button
            className={styles.complementConfirmBtn}
            disabled={!featured}
            onClick={() => {
              if (featured) {
                onConfirm(featured);
              }
            }}
            type="button"
          >
            <span>Confirmar complemento</span>
            <span aria-hidden="true">›</span>
          </button>

          <div className={styles.complementCancelRow}>
            <button
              className={styles.complementCancelLink}
              onClick={onClose}
              type="button"
            >
              Cancelar
            </button>
            {currentSide && (
              <button
                className={styles.complementRemoveLink}
                onClick={onClear}
                type="button"
              >
                Quitar complemento
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
