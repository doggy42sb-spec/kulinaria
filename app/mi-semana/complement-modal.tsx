"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./meal-week.module.css";

export type ComplementCategoryId = "ensaladas" | "snacks-fit" | "postres-fit";

export type ComplementOption = {
  id: string;
  category: ComplementCategoryId;
  name: string;
  grams: number;
  kcal: number;
  extraPrice: number;
  description: string;
  image: string;
};

const categories: { id: ComplementCategoryId; label: string }[] = [
  { id: "ensaladas", label: "Ensaladas" },
  { id: "snacks-fit", label: "Snacks Fit" },
  { id: "postres-fit", label: "Postres Fit" },
];

export const complementOptions: ComplementOption[] = [
  {
    id: "ensalada-cesar",
    category: "ensaladas",
    name: "Ensalada César",
    grams: 180,
    kcal: 110,
    extraPrice: 0,
    description: "Lechuga romana fresca, parmesano en láminas y crutones integrales.",
    image: "/sides/ensalada-cesar.jpg",
  },
  {
    id: "ensalada-mediterranea",
    category: "ensaladas",
    name: "Ensalada Mediterránea",
    grams: 180,
    kcal: 120,
    extraPrice: 0,
    description: "Mix de lechugas, tomate cherry, queso feta y aceitunas.",
    image: "/sides/ensalada-mediterranea.jpg",
  },
  {
    id: "ensalada-frutas-yogur",
    category: "ensaladas",
    name: "Ensalada de Frutas y Yogur",
    grams: 180,
    kcal: 130,
    extraPrice: 0,
    description: "Yogur griego cremoso, frutos rojos frescos, coco tostado y menta.",
    image: "/sides/frutas-yogur.jpg",
  },
  {
    id: "bowl-quinoa-aguacate",
    category: "snacks-fit",
    name: "Bowl Quinoa & Aguacate",
    grams: 160,
    kcal: 190,
    extraPrice: 0,
    description: "Quinoa orgánica, camote rostizado, garbanzo crujiente y aguacate.",
    image: "/dishes/veggie-bowl.jpg",
  },
  {
    id: "verde-proteica",
    category: "snacks-fit",
    name: "Ensalada Verde Proteica",
    grams: 170,
    kcal: 140,
    extraPrice: 0,
    description: "Hojas verdes tiernas, tomate cherry rostizado y aderezo cítrico.",
    image: "/sides/ensalada-mediterranea.jpg",
  },
  {
    id: "cesar-crunch-fit",
    category: "snacks-fit",
    name: "César Crunch Fit",
    grams: 150,
    kcal: 135,
    extraPrice: 25,
    description: "Corazones de lechuga crujiente con lascas de parmesano curado.",
    image: "/sides/ensalada-cesar.jpg",
  },
  {
    id: "chia-frutos-rojos",
    category: "postres-fit",
    name: "Pudding de Chía & Berries",
    grams: 150,
    kcal: 160,
    extraPrice: 0,
    description: "Chía en bebida de almendra con frambuesas, moras azules y coco.",
    image: "/sides/frutas-yogur.jpg",
  },
  {
    id: "parfait-griego",
    category: "postres-fit",
    name: "Parfait Griego Fit",
    grams: 165,
    kcal: 175,
    extraPrice: 35,
    description: "Yogur griego alto en proteína con frutos rojos de temporada.",
    image: "/sides/frutas-yogur.jpg",
  },
  {
    id: "bowl-camote-canela",
    category: "postres-fit",
    name: "Bowl Dulce de Camote",
    grams: 160,
    kcal: 195,
    extraPrice: 35,
    description: "Camote horneado con toque de canela, semillas y frutos secos.",
    image: "/dishes/veggie-bowl.jpg",
  },
];

function getInitialSelection(currentSideName: string | null): {
  category: ComplementCategoryId;
  index: number;
} {
  if (currentSideName) {
    const matched = complementOptions.find((item) => item.name === currentSideName);
    if (matched) {
      const catItems = complementOptions.filter(
        (item) => item.category === matched.category,
      );
      const idx = catItems.findIndex((item) => item.id === matched.id);
      return { category: matched.category, index: idx >= 0 ? idx : 0 };
    }
  }
  return { category: "ensaladas", index: 1 };
}

export default function ComplementModal({
  dayName,
  dishName,
  currentSide,
  onConfirm,
  onClear,
  onClose,
}: {
  dayName: string;
  dishName: string;
  currentSide: string | null;
  onConfirm: (option: ComplementOption) => void;
  onClear: () => void;
  onClose: () => void;
}) {
  const initial = getInitialSelection(currentSide);
  const [activeCategory, setActiveCategory] = useState<ComplementCategoryId>(
    initial.category,
  );
  const [activeIndex, setActiveIndex] = useState<number>(initial.index);

  const items = complementOptions.filter((item) => item.category === activeCategory);
  const safeIndex = Math.min(activeIndex, Math.max(0, items.length - 1));
  const featured = items[safeIndex] ?? items[0];
  const prevIndex = (safeIndex - 1 + items.length) % items.length;
  const nextIndex = (safeIndex + 1) % items.length;
  const prevItem = items[prevIndex];
  const nextItem = items[nextIndex];

  function handleCategoryChange(cat: ComplementCategoryId) {
    setActiveCategory(cat);
    const catItems = complementOptions.filter((item) => item.category === cat);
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
          {categories.map((category) => (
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
                  src={prevItem.image}
                />
                <span className={styles.priceBadge}>+ ${prevItem.extraPrice}</span>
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
                  src={featured.image}
                />
                <span className={styles.priceBadgeFeatured}>
                  + ${featured.extraPrice}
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
                  src={nextItem.image}
                />
                <span className={styles.priceBadge}>+ ${nextItem.extraPrice}</span>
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

        <div className={styles.complementFooter}>
          <button
            className={styles.complementConfirmBtn}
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
