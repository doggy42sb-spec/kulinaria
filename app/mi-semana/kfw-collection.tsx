"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./meal-week.module.css";

export type KfwCartItem = {
  id: string;
  name: string;
  size: string;
  price: number;
  quantity: number;
};

type KfwProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
  sizes: string[];
  tag: string;
};

type KfwCategory = {
  id: string;
  titleTop: string;
  titleBottom: string;
  description: string;
  coverImage: string;
  objectPosition: string;
  products: KfwProduct[];
};

const kfwCategories: KfwCategory[] = [
  {
    id: "enterizos-tops",
    titleTop: "ENTERIZOS",
    titleBottom: "& TOPS",
    description: "Prendas integrales y de soporte para mujer.",
    coverImage: "/products/70bf950b-d7a3-4e16-8b06-5f726451ad72.jpg",
    objectPosition: "center 20%",
    products: [
      {
        id: "kfw-enterizo",
        name: "Enterizo KFW Performance",
        price: 949,
        image: "/products/70bf950b-d7a3-4e16-8b06-5f726451ad72.jpg",
        sizes: ["XS", "S", "M", "L"],
        tag: "Soporte alto",
      },
      {
        id: "kfw-top-deportivo",
        name: "Top Deportivo KFW",
        price: 499,
        image: "/products/e88dc1e7-d409-4e72-9d2a-67922473c4c4.jpg",
        sizes: ["XS", "S", "M", "L"],
        tag: "Arte en movimiento",
      },
      {
        id: "kfw-set-mujer",
        name: "Set Top + Short KFW",
        price: 899,
        image: "/products/405b0c5b-3344-4e1c-9ad0-89f144625109.jpg",
        sizes: ["XS", "S", "M", "L"],
        tag: "Edición oficial",
      },
    ],
  },
  {
    id: "compresion-joggers",
    titleTop: "COMPRESIÓN",
    titleBottom: "& JOGGERS",
    description: "Ajuste inteligente para máximo rendimiento.",
    coverImage: "/products/a7125c0f-3a97-4122-8497-2af8b6c70357.jpg",
    objectPosition: "center 18%",
    products: [
      {
        id: "kfw-joggers",
        name: "Joggers KFW Oficial",
        price: 749,
        image: "/products/a7125c0f-3a97-4122-8497-2af8b6c70357.jpg",
        sizes: ["S", "M", "L", "XL"],
        tag: "Corte atlético",
      },
      {
        id: "kfw-compresion-larga",
        name: "Compresión Manga Larga KFW",
        price: 599,
        image: "/products/a7125c0f-3a97-4122-8497-2af8b6c70357.jpg",
        sizes: ["S", "M", "L", "XL"],
        tag: "Secado rápido",
      },
    ],
  },
  {
    id: "hoodies-shorts",
    titleTop: "HOODIES &",
    titleBottom: "SHORTS",
    description: "Versatilidad y confort antes y después.",
    coverImage: "/products/30b4555e-c006-4574-887c-fb9a32518468.jpg",
    objectPosition: "center 24%",
    products: [
      {
        id: "kfw-short-pro",
        name: "Short Entrenamiento KFW",
        price: 549,
        image: "/products/30b4555e-c006-4574-887c-fb9a32518468.jpg",
        sizes: ["S", "M", "L", "XL"],
        tag: "Tejido técnico",
      },
      {
        id: "kfw-playera-oficial",
        name: "Playera Oficial KFW",
        price: 399,
        image: "/products/30b4555e-c006-4574-887c-fb9a32518468.jpg",
        sizes: ["S", "M", "L", "XL"],
        tag: "Ajuste pro",
      },
      {
        id: "kfw-hoodie-oficial",
        name: "Hoodie Oficial KFW",
        price: 899,
        image: "/products/a7125c0f-3a97-4122-8497-2af8b6c70357.jpg",
        sizes: ["S", "M", "L", "XL"],
        tag: "Pre & Post",
      },
    ],
  },
  {
    id: "gorras-botellas",
    titleTop: "GORRAS &",
    titleBottom: "BOTELLAS",
    description: "Accesorios técnicos e hidratación premium.",
    coverImage: "/products/5dd59c0c-eeb6-4887-8781-e187d5b152a3.jpg",
    objectPosition: "center 22%",
    products: [
      {
        id: "kfw-gorra",
        name: "Gorra Oficial KFW",
        price: 349,
        image: "/products/5dd59c0c-eeb6-4887-8781-e187d5b152a3.jpg",
        sizes: ["Unitalla"],
        tag: "Logo K bordado",
      },
      {
        id: "kfw-botella",
        name: "Botella Térmica KFW",
        price: 399,
        image: "/products/5dd59c0c-eeb6-4887-8781-e187d5b152a3.jpg",
        sizes: ["750 ml"],
        tag: "Acero térmico",
      },
      {
        id: "kfw-shaker",
        name: "Vaso Mezclador Premium",
        price: 299,
        image: "/products/5dd59c0c-eeb6-4887-8781-e187d5b152a3.jpg",
        sizes: ["600 ml"],
        tag: "Libre de BPA",
      },
    ],
  },
];

function formatMxn(amount: number) {
  return `$${amount.toLocaleString("es-MX")} MXN`;
}

export default function KfwCollection({
  cart,
  onAddItem,
}: {
  cart: KfwCartItem[];
  onAddItem: (product: { id: string; name: string; size: string; price: number }) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<KfwCategory | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const totalGearCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function getSelectedSize(product: KfwProduct) {
    return selectedSizes[product.id] ?? product.sizes[0];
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
        {kfwCategories.map((category) => {
          const addedInCategory = cart
            .filter((item) => category.products.some((p) => p.id === item.id))
            .reduce((sum, item) => sum + item.quantity, 0);

          return (
            <button
              className={styles.kfwCard}
              key={category.id}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              <span className={styles.kfwCardMedia}>
                <Image
                  alt={`${category.titleTop} ${category.titleBottom}`}
                  fill
                  sizes="(max-width: 700px) 130px, 160px"
                  src={category.coverImage}
                  style={{ objectPosition: category.objectPosition }}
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
          onClick={() => setActiveCategory(null)}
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
                onClick={() => setActiveCategory(null)}
                type="button"
              >
                ✕
              </button>
            </div>

            <p className={styles.kfwModalSubtitle}>{activeCategory.description}</p>

            <div className={styles.kfwProductList}>
              {activeCategory.products.map((product) => {
                const chosenSize = getSelectedSize(product);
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
                        src={product.image}
                      />
                    </div>

                    <div className={styles.kfwProductInfo}>
                      <span className={styles.kfwProductTag}>{product.tag}</span>
                      <h3>{product.name}</h3>
                      <p className={styles.kfwProductPrice}>{formatMxn(product.price)}</p>

                      <div className={styles.kfwSizeRow}>
                        {product.sizes.map((size) => (
                          <button
                            aria-pressed={chosenSize === size}
                            className={`${styles.kfwSizePill}${
                              chosenSize === size ? ` ${styles.kfwSizePillActive}` : ""
                            }`}
                            key={size}
                            onClick={() =>
                              setSelectedSizes((prev) => ({
                                ...prev,
                                [product.id]: size,
                              }))
                            }
                            type="button"
                          >
                            {size}
                          </button>
                        ))}
                      </div>

                      <button
                        className={styles.kfwAddButton}
                        onClick={() =>
                          onAddItem({
                            id: product.id,
                            name: product.name,
                            size: chosenSize,
                            price: product.price,
                          })
                        }
                        type="button"
                      >
                        {inCart
                          ? `Agregado (${inCart.quantity}) · Añadir otro`
                          : "+ Añadir a mi entrega"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
