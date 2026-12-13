"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { signOutAction } from "../login/actions";
import ComplementModal, { type ComplementOption } from "./complement-modal";
import KfwCollection, { type KfwCartItem } from "./kfw-collection";
import styles from "./meal-week.module.css";

type DietId = "al-fuego" | "keto" | "gluten-free" | "vegetariano";
type TierId = "Selecto" | "Exclusivo" | "Signature" | "Reserve";

type Dish = {
  id: string;
  name: string;
  grams: number;
  kcal: number;
  protein: number;
  carbs: number;
  fats: number;
  diet: DietId;
  tier: TierId;
  tierExtra: number;
  image: string;
  ingredients: string[];
  allergens: string;
};

type DayPlan = {
  id: string;
  day: string;
  short: string;
  unlocked: boolean;
  dishId: string;
  quantity: number;
  side: string | null;
  sideExtra: number;
};

const dietGroups: { id: DietId; label: string; shortLabel: string; badge: string }[] = [
  { id: "al-fuego", label: "Al Fuego Diet", shortLabel: "Al Fuego", badge: "Al Fuego" },
  { id: "keto", label: "Keto", shortLabel: "Keto", badge: "Keto" },
  { id: "gluten-free", label: "Gluten-Free", shortLabel: "Gluten-Free", badge: "Gluten-Free" },
  { id: "vegetariano", label: "Vegetariano", shortLabel: "Vegetariano", badge: "Vegetariano" },
];

const tierFilters: { id: "Todos" | TierId; label: string }[] = [
  { id: "Selecto", label: "Selecto" },
  { id: "Exclusivo", label: "Exclusivo (+$60)" },
  { id: "Signature", label: "Signature (+$120)" },
  { id: "Reserve", label: "Reserve (+$180)" },
];

const dishes: Dish[] = [
  {
    id: "pechuga-brasas",
    name: "Pechuga a las Brasas",
    grams: 350,
    kcal: 420,
    protein: 44,
    carbs: 18,
    fats: 14,
    diet: "al-fuego",
    tier: "Selecto",
    tierExtra: 0,
    image: "/dishes/pechuga.jpg",
    ingredients: [
      "Pechuga de pollo al carbón",
      "Tomate cherry rostizado",
      "Pimientos asados",
      "Mix de hojas verdes",
    ],
    allergens: "Sin lácteos ni gluten añadido.",
  },
  {
    id: "salmon-limon",
    name: "Salmón al Limón",
    grams: 340,
    kcal: 490,
    protein: 39,
    carbs: 12,
    fats: 28,
    diet: "al-fuego",
    tier: "Selecto",
    tierExtra: 0,
    image: "/dishes/salmon.jpg",
    ingredients: [
      "Filete de salmón sellado",
      "Glaseado cítrico de limón y eneldo",
      "Espárragos a la parrilla",
    ],
    allergens: "Contiene pescado.",
  },
  {
    id: "filete-carbon",
    name: "Filete al Carbón",
    grams: 380,
    kcal: 510,
    protein: 46,
    carbs: 10,
    fats: 30,
    diet: "al-fuego",
    tier: "Selecto",
    tierExtra: 0,
    image: "/dishes/filete.jpg",
    ingredients: [
      "Corte de res a las brasas",
      "Mantequilla de romero",
      "Pimienta negra quebrada",
    ],
    allergens: "Trazas mínimas de lácteos.",
  },
  {
    id: "atun-sellado",
    name: "Atún Sellado",
    grams: 330,
    kcal: 450,
    protein: 42,
    carbs: 14,
    fats: 20,
    diet: "al-fuego",
    tier: "Selecto",
    tierExtra: 0,
    image: "/dishes/atun.jpg",
    ingredients: [
      "Lomo de atún sellado en ajonjolí",
      "Rábano sandía",
      "Brotes frescos y reducción cítrica",
    ],
    allergens: "Contiene pescado y ajonjolí.",
  },
  {
    id: "medallones-res",
    name: "Medallones de Res",
    grams: 380,
    kcal: 470,
    protein: 43,
    carbs: 22,
    fats: 21,
    diet: "al-fuego",
    tier: "Selecto",
    tierExtra: 0,
    image: "/dishes/medallones.jpg",
    ingredients: [
      "Medallones de filete de res",
      "Jus de hierbas",
      "Papas cambray rostizadas",
    ],
    allergens: "Sin gluten.",
  },
  {
    id: "pollo-keto",
    name: "Pollo & Pesto Keto",
    grams: 340,
    kcal: 460,
    protein: 41,
    carbs: 7,
    fats: 29,
    diet: "keto",
    tier: "Selecto",
    tierExtra: 0,
    image: "/dishes/pechuga.jpg",
    ingredients: [
      "Pechuga grill",
      "Aceite de oliva y albahaca",
      "Vegetales bajos en carbohidratos",
    ],
    allergens: "Puede contener frutos secos.",
  },
  {
    id: "salmon-keto",
    name: "Salmón Mantequilla Keto",
    grams: 350,
    kcal: 530,
    protein: 38,
    carbs: 5,
    fats: 37,
    diet: "keto",
    tier: "Exclusivo",
    tierExtra: 60,
    image: "/dishes/salmon.jpg",
    ingredients: [
      "Salmón sellado",
      "Espárragos al limón",
      "Mantequilla clarificada de hierbas",
    ],
    allergens: "Contiene pescado y lácteos.",
  },
  {
    id: "ribeye-reserve",
    name: "Ribeye Prime Carbón",
    grams: 400,
    kcal: 560,
    protein: 48,
    carbs: 6,
    fats: 36,
    diet: "keto",
    tier: "Reserve",
    tierExtra: 180,
    image: "/dishes/filete.jpg",
    ingredients: [
      "Ribeye corte prime",
      "Sal de mar y romero",
      "Aceite de ajo rostizado",
    ],
    allergens: "Libre de gluten y soya.",
  },
  {
    id: "atun-gf",
    name: "Atún Cítrico Sin Gluten",
    grams: 330,
    kcal: 430,
    protein: 40,
    carbs: 16,
    fats: 18,
    diet: "gluten-free",
    tier: "Signature",
    tierExtra: 120,
    image: "/dishes/atun.jpg",
    ingredients: [
      "Atún aleta amarilla",
      "Ensalada fresca de rábano",
      "Aderezo cítrico libre de gluten",
    ],
    allergens: "Contiene pescado.",
  },
  {
    id: "bowl-veg",
    name: "Bowl Proteico al Tahini",
    grams: 370,
    kcal: 440,
    protein: 24,
    carbs: 46,
    fats: 18,
    diet: "vegetariano",
    tier: "Selecto",
    tierExtra: 0,
    image: "/dishes/veggie-bowl.jpg",
    ingredients: [
      "Camote rostizado",
      "Portobello al grill",
      "Garbanzos especiados",
      "Aguacate y aderezo tahini",
    ],
    allergens: "Contiene ajonjolí (tahini).",
  },
];

const initialDays: DayPlan[] = [
  { id: "lunes", day: "Lunes", short: "Lun", unlocked: true, dishId: "pechuga-brasas", quantity: 1, side: null, sideExtra: 0 },
  { id: "martes", day: "Martes", short: "Mar", unlocked: true, dishId: "salmon-limon", quantity: 1, side: null, sideExtra: 0 },
  { id: "miercoles", day: "Miércoles", short: "Mié", unlocked: true, dishId: "filete-carbon", quantity: 1, side: null, sideExtra: 0 },
  { id: "jueves", day: "Jueves", short: "Jue", unlocked: true, dishId: "atun-sellado", quantity: 1, side: null, sideExtra: 0 },
  { id: "viernes", day: "Viernes", short: "Vie", unlocked: true, dishId: "medallones-res", quantity: 1, side: null, sideExtra: 0 },
  { id: "sabado", day: "Sábado", short: "Sáb", unlocked: false, dishId: "pechuga-brasas", quantity: 1, side: null, sideExtra: 0 },
  { id: "domingo", day: "Domingo", short: "Dom", unlocked: false, dishId: "salmon-limon", quantity: 1, side: null, sideExtra: 0 },
];

export default function MealWeekPrototype({ email }: { email: string }) {
  const [activeDiet, setActiveDiet] = useState<DietId>("al-fuego");
  const [activeTier, setActiveTier] = useState<"Todos" | TierId>("Selecto");
  const [days, setDays] = useState<DayPlan[]>(initialDays);
  const [focusedDayId, setFocusedDayId] = useState<string>("lunes");
  const [inspectedDish, setInspectedDish] = useState<Dish | null>(null);
  const [complementDayId, setComplementDayId] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmedState, setConfirmedState] = useState(false);
  const [kfwCart, setKfwCart] = useState<KfwCartItem[]>([]);

  const dayCardRefs = useRef<Record<string, HTMLElement | null>>({});
  const catalogRef = useRef<HTMLElement | null>(null);

  const dishById = useMemo(
    () => new Map(dishes.map((dish) => [dish.id, dish])),
    [],
  );

  const activeDietMeta =
    dietGroups.find((group) => group.id === activeDiet) ?? dietGroups[0];

  const dietDishes = useMemo(() => {
    const matching = dishes.filter((dish) => dish.diet === activeDiet);
    return matching.length > 0 ? matching : dishes;
  }, [activeDiet]);

  const catalogDishes = useMemo(() => {
    const base = dishes.filter((dish) =>
      activeDiet === "al-fuego" ? true : dish.diet === activeDiet || dish.tier === activeTier,
    );
    if (activeTier === "Todos") {
      return base;
    }
    const filtered = base.filter((dish) => dish.tier === activeTier);
    return filtered.length > 0 ? filtered : dishes.slice(0, 5);
  }, [activeDiet, activeTier]);

  const activeDays = useMemo(
    () => days.filter((day) => day.unlocked && day.quantity > 0),
    [days],
  );

  const totalConsumptions = useMemo(
    () => activeDays.reduce((sum, day) => sum + day.quantity, 0),
    [activeDays],
  );

  const complementDay = useMemo(
    () => days.find((day) => day.id === complementDayId) ?? null,
    [days, complementDayId],
  );

  function selectDay(dayId: string) {
    setFocusedDayId(dayId);
    dayCardRefs.current[dayId]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }

  function swapDayDish(dayId: string) {
    setConfirmedState(false);
    setDays((current) =>
      current.map((day) => {
        if (day.id !== dayId) return day;
        const pool = dietDishes;
        const currentIndex = pool.findIndex((item) => item.id === day.dishId);
        const nextDish = pool[(currentIndex + 1) % pool.length];
        return { ...day, dishId: nextDish.id };
      }),
    );
  }

  function updateQuantity(dayId: string, delta: number) {
    setConfirmedState(false);
    setDays((current) =>
      current.map((day) => {
        if (day.id !== dayId) return day;
        const nextQty = Math.min(4, Math.max(1, day.quantity + delta));
        return { ...day, quantity: nextQty };
      }),
    );
  }

  function confirmComplementForDay(dayId: string, option: ComplementOption) {
    setConfirmedState(false);
    setDays((current) =>
      current.map((day) =>
        day.id === dayId
          ? { ...day, side: option.name, sideExtra: option.extraPrice }
          : day,
      ),
    );
    setComplementDayId(null);
  }

  function clearComplementForDay(dayId: string) {
    setConfirmedState(false);
    setDays((current) =>
      current.map((day) =>
        day.id === dayId ? { ...day, side: null, sideExtra: 0 } : day,
      ),
    );
    setComplementDayId(null);
  }

  function unlockWeekendDay(dayId: string) {
    setConfirmedState(false);
    setFocusedDayId(dayId);
    const defaultDish = dietDishes[0] ?? dishes[0];
    setDays((current) =>
      current.map((day) =>
        day.id === dayId
          ? { ...day, unlocked: true, quantity: 1, dishId: defaultDish.id }
          : day,
      ),
    );
  }

  function assignDishToFocusedDay(dishId: string) {
    setConfirmedState(false);
    setDays((current) =>
      current.map((day) =>
        day.id === focusedDayId ? { ...day, unlocked: true, dishId } : day,
      ),
    );
  }

  function focusCatalogForDay(dayId: string) {
    setFocusedDayId(dayId);
    catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function addKfwItem(product: {
    id: string;
    name: string;
    size: string;
    price: number;
  }) {
    setConfirmedState(false);
    setKfwCart((current) => {
      const existing = current.find(
        (item) => item.id === product.id && item.size === product.size,
      );
      if (existing) {
        return current.map((item) =>
          item.id === product.id && item.size === product.size
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function removeKfwItem(id: string, size: string) {
    setConfirmedState(false);
    setKfwCart((current) =>
      current.filter((item) => !(item.id === id && item.size === size)),
    );
  }

  const focusedDay = days.find((day) => day.id === focusedDayId) ?? days[0];

  return (
    <div className={styles.app}>
      <a className={styles.skipLink} href="#contenido">
        Saltar al contenido
      </a>

      <header className={styles.header}>
        <Link aria-label="Kulinaria, volver al inicio" className={styles.brand} href="/">
          <Image
            alt=""
            className={styles.brandEmblem}
            height={756}
            priority
            src="/logo-oficial.png"
            width={720}
          />
          <span className={styles.brandText}>
            <strong>Kulinaria</strong>
            <small>Arte del fuego</small>
          </span>
        </Link>

        <nav aria-label="Navegación de plataforma" className={styles.desktopNav}>
          <Link className={styles.navItem} href="/">
            Inicio
          </Link>
          <a
            aria-current="page"
            className={`${styles.navItem} ${styles.navItemActive}`}
            href="#semana"
          >
            Mi semana
          </a>
          <a className={styles.navItem} href="#catalogo">
            Menú
          </a>
          <a className={styles.navItem} href="#kfw">
            Tienda KFW
          </a>
          <Link className={styles.navItem} href="/#programas">
            Programas
          </Link>
          <Link className={styles.navItem} href="/#alianzas">
            Alianzas
          </Link>
        </nav>

        <div className={styles.headerActions}>
          <button
            className={styles.blockPill}
            onClick={() => setConfirmOpen(true)}
            type="button"
          >
            <svg
              aria-hidden="true"
              className={styles.blockPillIcon}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20a7 7 0 0 1 14 0" />
            </svg>
            <span>Mi Bloque · {totalConsumptions}</span>
            <span aria-hidden="true" className={styles.blockCaret}>
              ▾
            </span>
          </button>

          <form action={signOutAction}>
            <button
              aria-label={`Cerrar sesión${email ? ` de ${email}` : ""}`}
              className={styles.profileButton}
              title={`Cerrar sesión${email ? ` (${email})` : ""}`}
              type="submit"
            >
              <span aria-hidden="true">
                {email ? email.charAt(0).toUpperCase() : "K"}
              </span>
            </button>
          </form>
        </div>
      </header>

      <main className={styles.main} id="contenido">
        <section aria-label="Selección de dieta y corte" className={styles.topControls}>
          <div
            aria-label="Grupos de dieta"
            className={styles.dietPills}
            role="tablist"
          >
            {dietGroups.map((group) => (
              <button
                aria-selected={activeDiet === group.id}
                className={`${styles.dietPill}${
                  activeDiet === group.id ? ` ${styles.dietPillActive}` : ""
                }`}
                key={group.id}
                onClick={() => setActiveDiet(group.id)}
                role="tab"
                type="button"
              >
                {group.label}
              </button>
            ))}
          </div>

          <div className={styles.cutoffBanner}>
            <p className={styles.cutoffPill}>
              <span aria-hidden="true">◷</span>
              Cierra: <strong>Sáb 10:00 AM</strong> · Auto-selección activa si no confirmas
            </p>
          </div>
        </section>

        <section aria-labelledby="semana-title" className={styles.weekSection} id="semana">
          <div className={styles.sectionHeader}>
            <div className={styles.sectionTitleBlock}>
              <span aria-hidden="true" className={styles.accentRule} />
              <h1 className={styles.sectionHeading} id="semana-title">
                {activeDietMeta.label}
              </h1>
            </div>

            <div aria-label="Saltar a un día" className={styles.dayJumpBar}>
              {days.map((day) => (
                <button
                  className={`${styles.dayJumpPill}${
                    focusedDayId === day.id ? ` ${styles.dayJumpPillActive}` : ""
                  }`}
                  key={day.id}
                  onClick={() => selectDay(day.id)}
                  type="button"
                >
                  {day.short}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.weekGrid}>
            {days.map((day) => {
              const dish = dishById.get(day.dishId) ?? dishes[0];
              const isFocused = focusedDayId === day.id;

              if (!day.unlocked) {
                return (
                  <article
                    className={`${styles.dayCard} ${styles.dayCardLocked}`}
                    key={day.id}
                    ref={(el) => {
                      dayCardRefs.current[day.id] = el;
                    }}
                  >
                    <div className={styles.lockedHeader}>
                      <svg
                        aria-hidden="true"
                        className={styles.lockedDayIcon}
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <rect height="16" rx="3" width="18" x="3" y="5" />
                        <path d="M8 3v4M16 3v4M3 10h18" />
                      </svg>
                      <span>{day.day}</span>
                    </div>

                    <button
                      className={styles.unlockArea}
                      onClick={() => unlockWeekendDay(day.id)}
                      type="button"
                    >
                      <span aria-hidden="true" className={styles.lockIcon}>
                        <svg
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-3a2 2 0 1 1 4 0v3h-4V7Zm3 9.72V18a1 1 0 1 1-2 0v-1.28a1.75 1.75 0 1 1 2 0Z" />
                        </svg>
                      </span>
                      <strong>+ Activar {day.day}</strong>
                      <span>Toca para despertar</span>
                    </button>
                  </article>
                );
              }

              return (
                <article
                  className={`${styles.dayCard}${
                    isFocused ? ` ${styles.dayCardFocused}` : ""
                  }`}
                  key={day.id}
                  onClick={() => setFocusedDayId(day.id)}
                  ref={(el) => {
                    dayCardRefs.current[day.id] = el;
                  }}
                >
                  <div className={styles.dayCardTop}>
                    <div className={styles.dayTitleGroup}>
                      <svg
                        aria-hidden="true"
                        className={styles.sunIcon}
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <circle cx="12" cy="12" fill="currentColor" r="4" />
                        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                      </svg>
                      <h3>{day.day}</h3>
                    </div>

                    <button
                      aria-label={`Cambiar platillo de ${day.day}`}
                      className={styles.swapButton}
                      onClick={(event) => {
                        event.stopPropagation();
                        swapDayDish(day.id);
                      }}
                      title="Rotar platillo"
                      type="button"
                    >
                      ⇄
                    </button>
                  </div>

                  <div className={styles.dayDishPhoto}>
                    <Image
                      alt={dish.name}
                      fill
                      sizes="(max-width: 700px) 220px, 190px"
                      src={dish.image}
                    />
                    <div
                      className={styles.photoStepper}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <button
                        aria-label={`Disminuir porciones de ${day.day}`}
                        onClick={() => updateQuantity(day.id, -1)}
                        type="button"
                      >
                        −
                      </button>
                      <span>{day.quantity}</span>
                      <button
                        aria-label={`Aumentar porciones de ${day.day}`}
                        onClick={() => updateQuantity(day.id, 1)}
                        type="button"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className={styles.dayDishMeta}>
                    <p className={styles.dayDishTitle}>{dish.name}</p>
                    <p className={styles.dayDishMacros}>
                      {dish.grams} g · {dish.kcal} kcal
                    </p>
                  </div>

                  <div className={styles.dayActions}>
                    <button
                      className={styles.detailButton}
                      onClick={(event) => {
                        event.stopPropagation();
                        setInspectedDish(dish);
                      }}
                      type="button"
                    >
                      <span>Ver detalle</span>
                      <span aria-hidden="true">›</span>
                    </button>

                    <button
                      className={`${styles.sideButton}${
                        day.side ? ` ${styles.sideButtonActive}` : ""
                      }`}
                      onClick={(event) => {
                        event.stopPropagation();
                        setFocusedDayId(day.id);
                        setComplementDayId(day.id);
                      }}
                      type="button"
                    >
                      {day.side ? `✓ ${day.side}` : "Elegir complemento"}
                    </button>

                    <button
                      className={styles.addDishButton}
                      onClick={(event) => {
                        event.stopPropagation();
                        focusCatalogForDay(day.id);
                      }}
                      type="button"
                    >
                      <span aria-hidden="true" className={styles.addPlus}>
                        +
                      </span>
                      Añadir platillo
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="catalogo-title"
          className={styles.catalogSection}
          id="catalogo"
          ref={catalogRef}
        >
          <div className={styles.catalogHeader}>
            <div className={styles.catalogTitleBlock}>
              <h2 className={styles.catalogHeading} id="catalogo-title">
                Catálogo
              </h2>
              <p className={styles.catalogSubtitle}>
                Elige de nuestro menú · asignando a <strong>{focusedDay.day}</strong>
              </p>
            </div>

            <div
              aria-label="Filtrar por categoría"
              className={styles.tierFilters}
              role="group"
            >
              {tierFilters.map((tier) => (
                <button
                  aria-pressed={activeTier === tier.id}
                  className={`${styles.tierPill}${
                    activeTier === tier.id ? ` ${styles.tierPillActive}` : ""
                  }`}
                  key={tier.id}
                  onClick={() => setActiveTier(tier.id)}
                  type="button"
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.catalogRow}>
            <div className={styles.catalogGrid}>
              {catalogDishes.slice(0, 5).map((dish) => {
                const isAssigned = focusedDay.dishId === dish.id;
                return (
                  <article
                    className={`${styles.catalogCard}${
                      isAssigned ? ` ${styles.catalogCardActive}` : ""
                    }`}
                    key={dish.id}
                  >
                    <div className={styles.catalogImage}>
                      <Image
                        alt={dish.name}
                        fill
                        sizes="(max-width: 700px) 180px, 210px"
                        src={dish.image}
                      />
                      {dish.tierExtra > 0 && (
                        <span className={styles.catalogExtraBadge}>
                          +${dish.tierExtra}
                        </span>
                      )}
                    </div>

                    <div className={styles.catalogMeta}>
                      <strong>{dish.name}</strong>
                      <small>
                        {dish.grams} g · {dish.kcal} kcal
                      </small>
                    </div>

                    <div className={styles.catalogCardActions}>
                      <button
                        className={styles.detailButton}
                        onClick={() => setInspectedDish(dish)}
                        type="button"
                      >
                        <span>Ver detalle</span>
                        <span aria-hidden="true">›</span>
                      </button>
                      <button
                        className={`${styles.catalogAddBtn}${
                          isAssigned ? ` ${styles.catalogAddBtnActive}` : ""
                        }`}
                        onClick={() => assignDishToFocusedDay(dish.id)}
                        type="button"
                      >
                        {isAssigned ? "✓ En tu día" : "+ Añadir platillo"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <button
              className={styles.confirmButton}
              onClick={() => setConfirmOpen(true)}
              type="button"
            >
              <span>
                Confirmar semana
                <small>({totalConsumptions} consumos)</small>
              </span>
              <span aria-hidden="true" className={styles.confirmChevron}>
                ›
              </span>
            </button>
          </div>
        </section>

        <KfwCollection cart={kfwCart} onAddItem={addKfwItem} />
      </main>

      {complementDay && (
        <ComplementModal
          currentSide={complementDay.side}
          dayName={complementDay.day}
          dishName={(dishById.get(complementDay.dishId) ?? dishes[0]).name}
          onClear={() => clearComplementForDay(complementDay.id)}
          onClose={() => setComplementDayId(null)}
          onConfirm={(option) => confirmComplementForDay(complementDay.id, option)}
        />
      )}

      {inspectedDish && (
        <div
          aria-modal="true"
          className={styles.lightModalBackdrop}
          onClick={() => setInspectedDish(null)}
          role="dialog"
        >
          <div
            className={styles.modalSheet}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div>
                <p className={styles.modalEyebrow}>
                  {inspectedDish.tier} · {inspectedDish.grams} g
                </p>
                <h2>{inspectedDish.name}</h2>
              </div>
              <button
                aria-label="Cerrar ficha"
                className={styles.modalClose}
                onClick={() => setInspectedDish(null)}
                type="button"
              >
                ✕
              </button>
            </div>

            <div className={styles.modalHeroPhoto}>
              <Image
                alt={inspectedDish.name}
                fill
                sizes="420px"
                src={inspectedDish.image}
              />
            </div>

            <div className={styles.macroGrid}>
              <div>
                <strong>{inspectedDish.kcal}</strong>
                <span>kcal</span>
              </div>
              <div>
                <strong>{inspectedDish.protein} g</strong>
                <span>Proteína</span>
              </div>
              <div>
                <strong>{inspectedDish.carbs} g</strong>
                <span>Carbos</span>
              </div>
              <div>
                <strong>{inspectedDish.fats} g</strong>
                <span>Grasas</span>
              </div>
            </div>

            <div className={styles.modalSection}>
              <h3>Ingredientes clave</h3>
              <ul>
                {inspectedDish.ingredients.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <p className={styles.modalAllergens}>
              <strong>Alérgenos:</strong> {inspectedDish.allergens}
            </p>

            <button
              className={styles.modalAction}
              onClick={() => {
                assignDishToFocusedDay(inspectedDish.id);
                setInspectedDish(null);
              }}
              type="button"
            >
              Asignar a {focusedDay.day}
            </button>
          </div>
        </div>
      )}

      {confirmOpen && (
        <div
          aria-modal="true"
          className={styles.lightModalBackdrop}
          onClick={() => setConfirmOpen(false)}
          role="dialog"
        >
          <div
            className={styles.modalSheet}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div>
                <p className={styles.modalEyebrow}>Resumen de tu semana</p>
                <h2>{totalConsumptions} consumos listos</h2>
              </div>
              <button
                aria-label="Cerrar resumen"
                className={styles.modalClose}
                onClick={() => setConfirmOpen(false)}
                type="button"
              >
                ✕
              </button>
            </div>

            <ul className={styles.summaryList}>
              {activeDays.map((day) => {
                const dish = dishById.get(day.dishId) ?? dishes[0];
                return (
                  <li key={day.id}>
                    <div>
                      <strong>
                        {day.day} · {dish.name}
                      </strong>
                      <span>
                        {day.quantity}× porción
                        {day.side ? ` + ${day.side}` : ""}
                      </span>
                    </div>
                    <span className={styles.summaryTier}>{dish.tier}</span>
                  </li>
                );
              })}
              {kfwCart.map((item) => (
                <li key={`${item.id}-${item.size}`}>
                  <div>
                    <strong>KFW · {item.name}</strong>
                    <span>
                      {item.quantity}× ({item.size}) · $
                      {(item.price * item.quantity).toLocaleString("es-MX")} MXN
                    </span>
                  </div>
                  <button
                    aria-label={`Quitar ${item.name}`}
                    className={styles.summaryRemove}
                    onClick={() => removeKfwItem(item.id, item.size)}
                    type="button"
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>

            {confirmedState ? (
              <p className={styles.confirmedBanner}>
                Selección guardada en vista previa. Recibirás tu corte antes del sábado 10:00 AM.
              </p>
            ) : (
              <button
                className={styles.modalAction}
                onClick={() => setConfirmedState(true)}
                type="button"
              >
                Confirmar selección de semana
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
