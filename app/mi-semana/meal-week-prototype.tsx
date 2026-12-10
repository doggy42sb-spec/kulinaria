"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { signOutAction } from "../login/actions";
import styles from "./meal-week.module.css";

const categories = ["Todos", "Selecto", "Exclusivo", "Signature", "Reserve"];

const meals = [
  {
    id: "pollo-hierbas",
    name: "Pollo a las hierbas con puré rústico",
    level: "Selecto",
    price: 180,
    image: "photo-dish-0.webp",
    imageAlt: "Platillo del menú semanal de Kulinaria",
    tag: "Menú semanal",
  },
  {
    id: "bowl-vegano",
    name: "Bowl vegano de garbanzo y tahini",
    level: "Exclusivo",
    price: 250,
    image: "photo-dish-6.webp",
    imageAlt: "Bowl del menú semanal de Kulinaria",
    tag: "Plant based",
  },
  {
    id: "chiles-nogada",
    name: "Chiles en nogada de temporada",
    level: "Signature",
    price: 320,
    image: "photo-dish-6.webp",
    imageAlt: "Platillo de temporada de Kulinaria",
    tag: "Edición de temporada",
  },
  {
    id: "pan-calabaza",
    name: "Pan de calabaza con especias",
    level: "Exclusivo",
    price: 250,
    image: "photo-dish-10.webp",
    imageAlt: "Pan de calabaza de temporada",
    tag: "Temporada",
  },
  {
    id: "chilaquiles-pollo",
    name: "Chilaquiles verdes con pollo",
    level: "Selecto",
    price: 180,
    image: "photo-dish-3.webp",
    imageAlt: "Chilaquiles del menú semanal de Kulinaria",
    tag: "Menú semanal",
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(price);

function Icon({
  name,
  className,
}: {
  name: "home" | "menu" | "week" | "account" | "arrow";
  className?: string;
}) {
  const paths = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
      </>
    ),
    menu: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </>
    ),
    week: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 3v4m10-4v4M3 10h18m-13 4h3m-3 3h7" />
      </>
    ),
    account: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

export default function MealWeekPrototype({ email }: { email: string }) {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedMeals, setSelectedMeals] = useState([
    "pollo-hierbas",
    "bowl-vegano",
    "chiles-nogada",
  ]);
  const selectedCount = selectedMeals.length;
  const visibleMeals =
    activeCategory === "Todos"
      ? meals
      : meals.filter((meal) => meal.level === activeCategory);

  function toggleMeal(mealId: string) {
    setSelectedMeals((current) => {
      if (current.includes(mealId)) {
        return current.filter((id) => id !== mealId);
      }

      if (current.length >= 5) {
        return current;
      }

      return [...current, mealId];
    });
  }

  return (
    <div className={styles.app}>
      <a className={styles.skipLink} href="#contenido">
        Saltar al contenido
      </a>

      <header className={styles.header}>
        <Link aria-label="Kulinaria, inicio" className={styles.brand} href="/">
          <Image
            alt="Kulinaria"
            height={72}
            priority
            src="https://kulinariamx.com/cdn/shop/t/10/assets/logo-fuego.webp"
            width={220}
          />
        </Link>
        <span className={styles.prototypeLabel}>Prototipo</span>
        <nav aria-label="Navegación principal" className={styles.desktopNav}>
          <Link className={styles.navItem} href="/">
            Inicio
          </Link>
          <a className={styles.navItem} href="#menu">
            Menú
          </a>
          <a
            aria-current="page"
            className={`${styles.navItem} ${styles.navItemActive}`}
            href="#semana"
          >
            Mi semana
          </a>
        </nav>
        <form action={signOutAction}>
          <button
            aria-label={`Cerrar sesión${email ? ` de ${email}` : ""}`}
            className={styles.profileButton}
            title="Cerrar sesión"
            type="submit"
          >
            <span aria-hidden="true">
              {email ? email.charAt(0).toUpperCase() : "K"}
            </span>
          </button>
        </form>
      </header>

      <div className={styles.prototypeNotice} role="note">
        Vista de prueba: los cambios no se guardan y no hay conexión con pagos.
      </div>

      <main className={styles.content} id="contenido">
        <section aria-labelledby="page-title" className={styles.intro} id="semana">
          <p className={styles.eyebrow}>Lunes 14 — viernes 18 de diciembre</p>
          <h1 id="page-title">Tu semana</h1>
          <p className={styles.introCopy}>
            Elige tus platillos para la próxima entrega.
          </p>
        </section>

        <section aria-label="Estado de tu selección" className={styles.weekCard}>
          <div className={styles.weekCardHeader}>
            <div>
              <span className={styles.cardEyebrow}>Plan de 4 semanas</span>
              <h2>Selección abierta</h2>
            </div>
            <span className={styles.openBadge}>
              <span aria-hidden="true" />
              Abierta
            </span>
          </div>

          <p className={styles.cutoff}>
            Confirma antes del <strong>sábado 12 · 10:00 AM</strong>
          </p>

          <div
            aria-label={`${selectedCount} de 5 comidas seleccionadas`}
            className={styles.progress}
            role="img"
          >
            {Array.from({ length: 5 }, (_, index) => (
              <span
                className={
                  index < selectedCount
                    ? `${styles.progressSegment} ${styles.progressSegmentActive}`
                    : styles.progressSegment
                }
                key={index}
              />
            ))}
          </div>

          <div className={styles.weekCardFooter}>
            <span>{selectedCount} de 5 comidas</span>
            <span>20 comidas en tu ciclo</span>
          </div>
        </section>

        <section aria-labelledby="menu-title" className={styles.menuSection} id="menu">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.cardEyebrow}>Menú semanal</p>
              <h2 id="menu-title">Elige tus platillos</h2>
            </div>
            <span className={styles.mealCount}>{selectedCount}/5</span>
          </div>

          <div aria-label="Filtrar por nivel" className={styles.filters}>
            {categories.map((category) => (
              <button
                aria-pressed={activeCategory === category}
                className={
                  activeCategory === category
                    ? `${styles.filter} ${styles.filterActive}`
                    : styles.filter
                }
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>

          <div className={styles.mealList}>
            {visibleMeals.map((meal) => {
              const isSelected = selectedMeals.includes(meal.id);
              const isFull = selectedCount >= 5 && !isSelected;

              return (
                <article className={styles.mealCard} key={meal.id}>
                  <div className={styles.mealImage}>
                    <Image
                      alt={meal.imageAlt}
                      className={styles.mealPhoto}
                      fill
                      sizes="(max-width: 699px) 100vw, (max-width: 959px) 50vw, (max-width: 1279px) 34vw, 25vw"
                      src={`https://kulinariamx.com/cdn/shop/t/10/assets/${meal.image}`}
                    />
                    <span className={styles.mealTag}>{meal.tag}</span>
                  </div>

                  <div className={styles.mealBody}>
                    <div className={styles.mealInfo}>
                      <span className={styles.mealLevel}>{meal.level}</span>
                      <h3>{meal.name}</h3>
                      <p>{formatPrice(meal.price)} por comida</p>
                    </div>
                    <button
                      aria-pressed={isSelected}
                      className={
                        isSelected
                          ? `${styles.mealAction} ${styles.mealActionSelected}`
                          : styles.mealAction
                      }
                      disabled={isFull}
                      onClick={() => toggleMeal(meal.id)}
                      type="button"
                    >
                      {isSelected ? "Elegido" : isFull ? "Completo" : "Agregar"}
                    </button>
                  </div>

                  <details className={styles.mealDetails}>
                    <summary>Ver información del platillo</summary>
                    <p>
                      En el producto final se mostrarán ingredientes,
                      alérgenos, trazas e información nutricional confirmados.
                      Esta ficha de muestra no contiene datos alimentarios.
                    </p>
                  </details>
                </article>
              );
            })}
          </div>

          {visibleMeals.length === 0 && (
            <p className={styles.emptyState}>
              No hay platillos en este nivel para esta semana.
            </p>
          )}
        </section>

        <section
          aria-labelledby="summary-title"
          className={styles.summarySection}
          id="resumen"
        >
          <p className={styles.cardEyebrow}>Antes de confirmar</p>
          <h2 id="summary-title">Tu selección</h2>
          <p className={styles.summaryCount}>{selectedCount} de 5 comidas elegidas</p>
          {selectedCount > 0 ? (
            <ul className={styles.summaryList}>
              {meals
                .filter((meal) => selectedMeals.includes(meal.id))
                .map((meal) => (
                  <li key={meal.id}>
                    <span>{meal.name}</span>
                    <span>{formatPrice(meal.price)}</span>
                  </li>
                ))}
            </ul>
          ) : (
            <p className={styles.emptyState}>Aún no eliges platillos.</p>
          )}
          <p className={styles.summaryDisclaimer}>
            Precios de referencia del sitio público. El total y las reglas del
            plan deben confirmarse antes de habilitar una compra.
          </p>
        </section>
      </main>

      <footer className={styles.bottomDock}>
        <div aria-live="polite" className={styles.selectionBar}>
          <div>
            <strong>{selectedCount} de 5 comidas</strong>
            <span>Importe final por confirmar</span>
          </div>
          <a className={styles.reviewButton} href="#resumen">
            Revisar
            <Icon className={styles.buttonArrow} name="arrow" />
          </a>
        </div>

        <nav aria-label="Navegación de cliente" className={styles.bottomNav}>
          <Link className={styles.navItem} href="/">
            <Icon className={styles.navIcon} name="home" />
            <span>Inicio</span>
          </Link>
          <a className={styles.navItem} href="#menu">
            <Icon className={styles.navIcon} name="menu" />
            <span>Menú</span>
          </a>
          <a
            aria-current="page"
            className={`${styles.navItem} ${styles.navItemActive}`}
            href="#semana"
          >
            <Icon className={styles.navIcon} name="week" />
            <span>Mi semana</span>
          </a>
          <Link className={styles.navItem} href="/#contacto">
            <Icon className={styles.navIcon} name="account" />
            <span>Cuenta</span>
          </Link>
        </nav>
      </footer>
    </div>
  );
}
