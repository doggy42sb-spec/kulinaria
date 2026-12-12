"use client";

import Image from "next/image";
import Link from "next/link";
import { type KeyboardEvent, type TouchEvent, useEffect, useRef, useState } from "react";

type PricingPlan = {
  id: string;
  tabLabel: string;
  badge?: string;
  badgeTone?: "popular" | "savings";
  featured?: boolean;
  tier: string;
  subtitle: string;
  discount: string;
  bullets: string[];
  ctaLabel: string;
  href: string;
};

type CommunityEvent = {
  id: string;
  title: string;
  coach: string;
  date: string;
  image: string;
};

type TrainerCard = {
  id: string;
  name: string;
  credential: string;
  specialty: string;
  location: string;
  image: string;
};

type HeroSlide = {
  id: string;
  pillLabel: string;
  layout:
    | "full"
    | "split"
    | "expert"
    | "editorial"
    | "plans"
    | "ambassadors"
    | "coaches";
  eyebrow?: string;
  titleLineOne: string;
  titleLineTwo: string;
  description: string;
  details?: string;
  subheading?: string;
  highlights?: string[];
  events?: CommunityEvent[];
  trainers?: TrainerCard[];
  eventsCta?: {
    title: string;
    description: string;
    label: string;
    href: string;
  };
  gallery?: {
    id: string;
    src: string;
    alt: string;
  }[];
  plans?: PricingPlan[];
  action?: {
    label: string;
    href: string;
  };
  image?: {
    src: string;
    alt: string;
  };
};

const slides: HeroSlide[] = [
  {
    id: "cero-estres",
    pillLabel: "Menú",
    layout: "editorial",
    eyebrow: "Alta cocina a tu medida",
    titleLineOne: "Cero compras.",
    titleLineTwo: "Cero cocina. Cero estrés.",
    description:
      "Elige tu ciclo de 4 semanas y recibe tus platillos frescos directamente en casa.",
    action: {
      label: "Diseñar mi plan",
      href: "/login?next=%2Fmi-semana",
    },
    image: {
      src: "https://kulinariamx.com/cdn/shop/t/10/assets/photo-dish-6.webp",
      alt: "Bowl de quinoa, garbanzos, vegetales y aderezo",
    },
    gallery: [
      {
        id: "chef",
        src: "/male-chef-kitchen-cooking.jpg",
        alt: "Chef emplatando cuidadosamente un platillo",
      },
      {
        id: "nutrition",
        src: "/young-smiling-lady-doctor.jpg",
        alt: "Profesional de nutrición sosteniendo una manzana",
      },
      {
        id: "dish",
        src: "https://kulinariamx.com/cdn/shop/t/10/assets/photo-dish-0.webp",
        alt: "Pollo a las hierbas con puré rústico",
      },
    ],
  },
  {
    id: "cenas-privadas",
    pillLabel: "Chef",
    layout: "split",
    eyebrow: "Karta Kulinaria · Cenas privadas",
    titleLineOne: "Tu mesa,",
    titleLineTwo: "nuestro chef.",
    description:
      "Nuestro chef prepara en casa un menú de degustación pensado para ti y tus invitados.",
    details: "3–5 tiempos · Insumos premium · Cristalería y limpieza incluidas",
    action: {
      label: "Consultar disponibilidad",
      href: "mailto:Equipo@kulinariamx.com?subject=Cena%20privada",
    },
    image: {
      src: "/male-chef-kitchen-cooking.jpg",
      alt: "Chef emplatando cuidadosamente un platillo",
    },
  },
  {
    id: "nutricion-adaptable",
    pillLabel: "Nutrición",
    layout: "expert",
    eyebrow: "Familia Kulinaria · Nutrición",
    titleLineOne: "Nutrición adaptable,",
    titleLineTwo: "respaldada por expertos.",
    description:
      "Diseñamos un plan alineado con tu estilo de vida, bienestar y objetivos.",
    details: "Atención personalizada · Plan flexible · Enfoque integral",
    action: {
      label: "Reservar consulta",
      href: "mailto:Equipo@kulinariamx.com?subject=Consulta%20nutricional",
    },
    image: {
      src: "/young-smiling-lady-doctor.jpg",
      alt: "Profesional de la salud con una manzana, para la sección de nutrición",
    },
  },
  {
    id: "planes-y-pagos",
    pillLabel: "Planes",
    layout: "plans",
    eyebrow: "Planes y pagos · Compromiso Kulinaria",
    titleLineOne: "Elige tu ritmo.",
    titleLineTwo: "Maximiza tu ahorro.",
    description:
      "Selecciona la duración de tu plan de comidas y obtén descuentos directos según tu modalidad de pago.",
    plans: [
      {
        id: "1-semana",
        tabLabel: "1 Sem · 0%",
        tier: "1 semana",
        subtitle: "Prueba Flexible",
        discount: "0% descuento",
        bullets: [
          "Pago único por semana",
          "Ideal para conocer nuestro menú",
          "Sin compromiso a largo plazo",
        ],
        ctaLabel: "Elegir 1 semana",
        href: "/login?next=%2Fmi-semana",
      },
      {
        id: "4-semanas",
        tabLabel: "4 Sem · 5%",
        badge: "Más popular",
        badgeTone: "popular",
        featured: true,
        tier: "4 semanas",
        subtitle: "Compromiso de 4 Semanas",
        discount: "5% descuento",
        bullets: [
          "Cargo automático semanal (compromiso 4 sem.)",
          "5% de descuento directo en cada entrega",
          "Menú adaptable semana a semana",
        ],
        ctaLabel: "Elegir pago semanal",
        href: "/login?next=%2Fmi-semana",
      },
      {
        id: "1-mes",
        tabLabel: "1 Mes · 10%",
        badge: "Máximo ahorro",
        badgeTone: "savings",
        tier: "1 mes completo",
        subtitle: "Pago Único por Adelantado",
        discount: "10% descuento",
        bullets: [
          "Un solo pago por las 4 semanas",
          "El mayor ahorro directo en tu plan",
          "Prioridad en selección de platillos",
        ],
        ctaLabel: "Elegir pago mensual",
        href: "/login?next=%2Fmi-semana",
      },
    ],
  },
  {
    id: "embajadoras-kulinaria",
    pillLabel: "Comunidad",
    layout: "ambassadors",
    eyebrow: "Embajadoras Kulinaria · Estilo de vida",
    titleLineOne: "Transforma tu mente.",
    titleLineTwo: "Conquista tu físico.",
    description:
      "Tu nutrición abre la puerta a nuestro círculo privado. Entrena, compite y vive experiencias deportivas exclusivas junto a quienes lideran el cambio.",
    subheading: "Experiencias y comunidad",
    highlights: [
      "Eventos deportivos y activaciones exclusivas",
      "Entrenamientos grupales y retos fitness",
      "Acceso VIP a la comunidad Kulinaria",
    ],
    image: {
      src: "/embajadoras-kulinaria.jpg",
      alt: "Tres embajadoras de Kulinaria en ropa deportiva negra dentro de un gimnasio iluminado",
    },
    events: [
      {
        id: "clinica-tenis",
        title: "Clínica de tenis",
        coach: "Jessica",
        date: "Mié 26 Nov",
        image: "/events/tenis.jpg",
      },
      {
        id: "circuito-funcional",
        title: "Circuito funcional",
        coach: "Paulina",
        date: "Sáb 29 Nov",
        image: "/events/funcional.jpg",
      },
      {
        id: "rodada-nocturna",
        title: "Rodada nocturna",
        coach: "Ren Jiménez",
        date: "Mié 03 Dic",
        image: "/events/rodada.jpg",
      },
      {
        id: "torneo-padel",
        title: "Torneo de pádel",
        coach: "Anny",
        date: "Sáb 06 Dic",
        image: "/events/padel.jpg",
      },
    ],
    eventsCta: {
      title: "Acceso Familia Kulinaria",
      description:
        "Adquiere tu bloque de 4 semanas para desbloquear ubicaciones, horarios y ser parte de nuestra comunidad exclusiva.",
      label: "Empezar mi bloque",
      href: "/login?next=%2Fmi-semana",
    },
  },
  {
    id: "equipo-campeon",
    pillLabel: "Coaches",
    layout: "coaches",
    eyebrow: "Equipo campeón Kulinaria",
    titleLineOne: "Los mejores entrenadores",
    titleLineTwo: "de tu ciudad.",
    description:
      "Al unirte a Kulinaria, obtienes acceso exclusivo para entrenar de forma personalizada con nuestros atletas campeones.",
    subheading: "Palmarés de nuestro equipo",
    highlights: [
      "1x Campeón Mundial IFBB Elite Pro",
      "2x Mr. México Absoluto",
      "1x Campeón North American",
      "1x Subcampeón Atlanta Pro",
      "1x 3er Lugar Pittsburgh Pro",
    ],
    image: {
      src: "/entrenadores-kulinaria.jpg",
      alt: "Dos entrenadores campeones de Kulinaria dentro de un gimnasio moderno iluminado",
    },
    trainers: [
      {
        id: "carla",
        name: "Carla.",
        credential: "IFBB Elite Pro.",
        specialty: "Especialista en recomposición corporal.",
        location: "Club Lomas · 2.4 km",
        image: "/trainers/carla.jpg",
      },
      {
        id: "ramon",
        name: "Ramón.",
        credential: "Mr. México.",
        specialty: "Preparación física de alto rendimiento.",
        location: "La Vista · 3.5 km",
        image: "/trainers/ramon.jpg",
      },
      {
        id: "elena",
        name: "Elena.",
        credential: "Trainer cert.",
        specialty: "Entrenamiento funcional y fuerza.",
        location: "Cholula · 5.1 km",
        image: "/trainers/elena.jpg",
      },
      {
        id: "fernando",
        name: "Fernando.",
        credential: "Mr. México.",
        specialty: "Hipertrofia y acondicionamiento.",
        location: "Zavaleta · 4.2 km",
        image: "/trainers/fernando.jpg",
      },
      {
        id: "jaime",
        name: "Jaime.",
        credential: "IFBB Elite Pro.",
        specialty: "Atleta de élite y asesoría integral.",
        location: "Angelópolis · 1.8 km",
        image: "/trainers/jaime.jpg",
      },
    ],
    eventsCta: {
      title: "Roster élite de entrenadores",
      description:
        "Explora a todos nuestros atletas y entrenadores certificados para elegir al ideal para tus metas.",
      label: "Elegir a mi entrenador",
      href: "/login?next=%2Fmi-semana",
    },
  },
];

const howItWorksSteps = [
  {
    id: "choose",
    lead: "1. Elige",
    text: "tu bloque y frecuencia de pago",
  },
  {
    id: "select",
    lead: "2. Selecciona",
    text: "tus platillos antes del sábado 10:00 AM",
  },
  {
    id: "receive",
    lead: "3. Recibe",
    text: "tus comidas frescas a domicilio",
  },
] as const;

function HowItWorksIcon({ id }: { id: (typeof howItWorksSteps)[number]["id"] }) {
  const sharedProps = {
    "aria-hidden": true as const,
    className: "hero-plans__how-icon",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
    viewBox: "0 0 48 32",
  };

  switch (id) {
    case "choose":
      return (
        <svg {...sharedProps}>
          <rect x="4" y="6" width="18" height="19" rx="2.5" />
          <path d="M9 3v5M17 3v5M4 12h18M9 16h2M13 16h2M17 16h2M9 20h2M13 20h2" />
          <rect x="26" y="8" width="18" height="15" rx="2.5" />
          <path d="M26 13h18M37 18h4" />
        </svg>
      );
    case "select":
      return (
        <svg {...sharedProps}>
          <path d="M11 5v9M8 5v6a3 3 0 0 0 6 0V5M11 14v13M20 5v22M20 5c2.5 2 3 5.5 3 9h-3" />
          <circle cx="34" cy="16" r="9.5" />
          <path d="M34 11v5l3.5 2.5" />
        </svg>
      );
    case "receive":
      return (
        <svg {...sharedProps}>
          <path d="M6 12h6M4 17h8M8 22h4" />
          <rect x="14" y="8" width="18" height="14" rx="2" />
          <path d="M32 12h6.5l4.5 5v5H32V12Z" />
          <circle cx="20" cy="24" r="3" />
          <circle cx="37" cy="24" r="3" />
        </svg>
      );
  }
}

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activePlanIndex, setActivePlanIndex] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hasMountedRef = useRef(false);
  const activeSlide = slides[activeIndex];
  const layoutClassName =
    activeSlide.layout === "split"
      ? " hero--carousel--split"
      : activeSlide.layout === "expert"
        ? " hero--carousel--expert"
        : activeSlide.layout === "editorial"
          ? " hero--carousel--editorial"
          : activeSlide.layout === "plans"
            ? " hero--carousel--plans"
            : activeSlide.layout === "ambassadors"
              ? " hero--carousel--ambassadors"
              : activeSlide.layout === "coaches"
                ? " hero--carousel--ambassadors hero--carousel--coaches"
                : "";
  const isPaused = isHovered || isFocused || !isPageVisible;

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMotionPreference = () => {
      setPrefersReducedMotion(motionPreference.matches);
    };

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    return () => {
      motionPreference.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    const updatePageVisibility = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };

    document.addEventListener("visibilitychange", updatePageVisibility);
    return () => {
      document.removeEventListener("visibilitychange", updatePageVisibility);
    };
  }, []);

  useEffect(() => {
    if (slides.length < 2 || isPaused || prefersReducedMotion) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 7000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [activeIndex, isPaused, prefersReducedMotion]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const activePill = pillRefs.current[activeIndex];
    if (!activePill) {
      return;
    }

    activePill.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeIndex, prefersReducedMotion]);

  function showSlide(index: number) {
    setActiveIndex((index + slides.length) % slides.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (slides.length < 2) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + 1);
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    if (slides.length < 2 || event.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }

    const target = event.target as HTMLElement | null;
    if (
      target?.closest(
        ".hero-ambassadors__events-track, .hero-carousel__pills",
      )
    ) {
      touchStartRef.current = null;
      return;
    }

    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || event.changedTouches.length !== 1) {
      return;
    }

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        showSlide(activeIndex + 1);
      } else {
        showSlide(activeIndex - 1);
      }
    }
  }

  return (
    <section
      aria-label="Destacados de Kulinaria"
      aria-roledescription="carrusel"
      className="hero-carousel-shell"
      id="inicio"
      onBlur={() => setIsFocused(false)}
      onFocus={() => setIsFocused(true)}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {slides.length > 1 && (
        <div className="hero-carousel__stories">
          <div
            aria-hidden="true"
            className="hero-carousel__progress"
            style={{
              gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))`,
            }}
          >
            {slides.map((slide, index) => (
              <span
                className={`hero-carousel__progress-bar${
                  index < activeIndex
                    ? " hero-carousel__progress-bar--done"
                    : index === activeIndex
                      ? " hero-carousel__progress-bar--active"
                      : ""
                }`}
                key={slide.id}
              >
                {index === activeIndex && !isPaused && !prefersReducedMotion ? (
                  <span className="hero-carousel__progress-fill" key={activeIndex} />
                ) : (
                  <span className="hero-carousel__progress-fill hero-carousel__progress-fill--static" />
                )}
              </span>
            ))}
          </div>

          <div
            aria-label="Explorar secciones destacadas"
            className="hero-carousel__pills"
            role="tablist"
          >
            {slides.map((slide, index) => (
              <button
                aria-selected={index === activeIndex}
                className={`hero-carousel__pill${
                  index === activeIndex ? " hero-carousel__pill--active" : ""
                }`}
                key={slide.id}
                onClick={() => showSlide(index)}
                ref={(el) => {
                  pillRefs.current[index] = el;
                }}
                role="tab"
                type="button"
              >
                {slide.pillLabel}
              </button>
            ))}
          </div>
        </div>
      )}

      <div
        className={`hero hero--carousel${layoutClassName}`}
        onTouchEnd={handleTouchEnd}
        onTouchStart={handleTouchStart}
      >
      {activeSlide.layout === "editorial" && activeSlide.image ? (
        <div className="hero-carousel__collage" aria-label="Comida, cocina y nutrición">
          <div className="hero-carousel__tile hero-carousel__tile--meal">
            <Image
              src={activeSlide.image.src}
              alt={activeSlide.image.alt}
              fill
              priority={activeIndex === 0}
              sizes="(max-width: 700px) 50vw, 25vw"
            />
          </div>
          {activeSlide.gallery?.map((image) => (
            <div
              className={`hero-carousel__tile hero-carousel__tile--${image.id}`}
              key={image.id}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 700px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      ) : activeSlide.layout === "plans" ? (
        <div className="hero-plans__backdrop" aria-hidden="true" />
      ) : activeSlide.image ? (
        <>
          <div className="hero-carousel__background">
            <Image
              src={activeSlide.image.src}
              alt={activeSlide.image.alt}
              fill
              priority={activeIndex === 0}
              sizes={
                activeSlide.layout === "split"
                  ? "(max-width: 700px) 100vw, 42vw"
                  : "100vw"
              }
              className="hero-carousel__image"
            />
          </div>
          <div className="hero-carousel__overlay" aria-hidden="true" />
        </>
      ) : null}

      {activeSlide.layout === "plans" && activeSlide.plans ? (
        <div
          aria-live={isPaused || prefersReducedMotion ? "polite" : "off"}
          className="hero-plans hero-carousel__slide"
          key={activeSlide.id}
        >
          <div className="hero-plans__header">
            {activeSlide.eyebrow && (
              <p className="hero-carousel__eyebrow">{activeSlide.eyebrow}</p>
            )}
            <h1>
              {activeSlide.titleLineOne} {activeSlide.titleLineTwo}
            </h1>
            <p className="hero-plans__description">{activeSlide.description}</p>
          </div>

          <div
            aria-label="Seleccionar modalidad de plan"
            className="hero-plans__tabs"
            role="tablist"
          >
            {activeSlide.plans.map((plan, index) => (
              <button
                aria-selected={index === activePlanIndex}
                className={`hero-plans__tab${
                  index === activePlanIndex ? " hero-plans__tab--active" : ""
                }`}
                key={plan.id}
                onClick={() => setActivePlanIndex(index)}
                role="tab"
                type="button"
              >
                {plan.tabLabel}
              </button>
            ))}
          </div>

          <div className="hero-plans__grid">
            {activeSlide.plans.map((plan, index) => (
              <article
                className={`hero-plan-card${
                  plan.featured ? " hero-plan-card--featured" : ""
                }${index === activePlanIndex ? " hero-plan-card--active" : ""}`}
                key={plan.id}
              >
                {plan.badge && (
                  <span
                    className={`hero-plan-card__badge hero-plan-card__badge--${
                      plan.badgeTone ?? "popular"
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}
                <div className="hero-plan-card__head">
                  <h2>{plan.tier}</h2>
                  <p>{plan.subtitle}</p>
                </div>
                <p className="hero-plan-card__discount">{plan.discount}</p>
                <ul className="hero-plan-card__bullets">
                  {plan.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <Link
                  className={`hero-plan-card__cta${
                    plan.featured ? " hero-plan-card__cta--featured" : ""
                  }`}
                  href={plan.href}
                >
                  {plan.ctaLabel}
                </Link>
              </article>
            ))}
          </div>

          <div
            aria-label="Cómo funciona"
            className="hero-plans__how"
          >
            <p className="hero-plans__how-title">¿Cómo funciona?</p>
            <ol className="hero-plans__how-list">
              {howItWorksSteps.map((step) => (
                <li className="hero-plans__how-item" key={step.id}>
                  <HowItWorksIcon id={step.id} />
                  <p>
                    <strong>{step.lead}</strong> {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ) : activeSlide.layout === "ambassadors" || activeSlide.layout === "coaches" ? (
        <div
          aria-live={isPaused || prefersReducedMotion ? "polite" : "off"}
          className="hero-ambassadors hero-carousel__slide"
          key={activeSlide.id}
        >
          <div className="hero-ambassadors__body">
            {activeSlide.eyebrow && (
              <p className="hero-carousel__eyebrow">{activeSlide.eyebrow}</p>
            )}
            <h1>
              {activeSlide.titleLineOne}
              <br />
              {activeSlide.titleLineTwo}
            </h1>
            <p className="hero-ambassadors__description">
              {activeSlide.description}
            </p>
            {activeSlide.subheading && (
              <p className="hero-ambassadors__subheading">
                {activeSlide.subheading}
              </p>
            )}
            {activeSlide.highlights && (
              <ul className="hero-ambassadors__highlights">
                {activeSlide.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>

          {(activeSlide.events || activeSlide.trainers) && (
            <div className="hero-ambassadors__events-bar">
              <div
                aria-label={
                  activeSlide.trainers
                    ? "Roster de entrenadores"
                    : "Próximas experiencias y eventos"
                }
                className={`hero-ambassadors__events-grid${
                  activeSlide.trainers
                    ? " hero-ambassadors__events-grid--coaches"
                    : ""
                }`}
              >
                <div
                  className={`hero-ambassadors__events-track${
                    activeSlide.trainers
                      ? " hero-ambassadors__events-track--coaches"
                      : ""
                  }`}
                >
                  {activeSlide.events?.map((event) => (
                    <article className="hero-event-card" key={event.id}>
                      <div className="hero-event-card__thumb">
                        <Image
                          alt={event.title}
                          fill
                          sizes="96px"
                          src={event.image}
                        />
                      </div>
                      <div className="hero-event-card__info">
                        <h3>{event.title}</h3>
                        <p>
                          <span>Coach:</span> {event.coach}
                        </p>
                        <p>
                          <span>Fecha:</span> {event.date}
                        </p>
                      </div>
                    </article>
                  ))}

                  {activeSlide.trainers?.map((trainer) => (
                    <article className="hero-trainer-card" key={trainer.id}>
                      <div className="hero-trainer-card__thumb">
                        <Image
                          alt={`${trainer.name} ${trainer.credential}`}
                          fill
                          sizes="160px"
                          src={trainer.image}
                        />
                      </div>
                      <div className="hero-trainer-card__info">
                        <h3>
                          {trainer.name}{" "}
                          <span>{trainer.credential}</span>
                        </h3>
                        <p className="hero-trainer-card__specialty">
                          {trainer.specialty}
                        </p>
                        <p className="hero-trainer-card__location">
                          {trainer.location}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                {activeSlide.eventsCta && (
                  <aside className="hero-event-cta">
                    <div className="hero-event-cta__copy">
                      <h3>{activeSlide.eventsCta.title}</h3>
                      <p>{activeSlide.eventsCta.description}</p>
                    </div>
                    <Link
                      className="hero-event-cta__button"
                      href={activeSlide.eventsCta.href}
                    >
                      {activeSlide.eventsCta.label}
                    </Link>
                  </aside>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div
          aria-live={isPaused || prefersReducedMotion ? "polite" : "off"}
          className="hero-carousel__content hero-carousel__slide"
          key={activeSlide.id}
        >
          {activeSlide.eyebrow && (
            <p className="hero-carousel__eyebrow">{activeSlide.eyebrow}</p>
          )}
          <h1>
            {activeSlide.titleLineOne}
            <br />
            {activeSlide.titleLineTwo}
          </h1>
          <p>{activeSlide.description}</p>
          {activeSlide.details && (
            <p className="hero-carousel__details">{activeSlide.details}</p>
          )}
          {activeSlide.action && (
            <a className="hero-carousel__cta" href={activeSlide.action.href}>
              {activeSlide.action.label}
              <span aria-hidden="true"> →</span>
            </a>
          )}
        </div>
      )}

      {slides.length > 1 && (
        <div
          className="hero-carousel__controls"
          role="group"
          aria-label="Controles del carrusel"
        >
          <button
            aria-label="Slide anterior"
            className="hero-carousel__arrow hero-carousel__arrow--previous"
            onClick={() => showSlide(activeIndex - 1)}
            type="button"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <div
            className="hero-carousel__indicators"
            role="group"
            aria-label="Elegir slide"
          >
            {slides.map((slide, index) => (
              <button
                aria-current={index === activeIndex ? "true" : undefined}
                aria-label={`Mostrar slide ${index + 1}`}
                className="hero-carousel__indicator"
                key={slide.id}
                onClick={() => showSlide(index)}
                type="button"
              />
            ))}
          </div>
          <button
            aria-label="Slide siguiente"
            className="hero-carousel__arrow hero-carousel__arrow--next"
            onClick={() => showSlide(activeIndex + 1)}
            type="button"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
          <span
            className="hero-carousel__status"
            aria-live={isPaused || prefersReducedMotion ? "polite" : "off"}
          >
            Slide {activeIndex + 1} de {slides.length}
          </span>
        </div>
      )}
      </div>
    </section>
  );
}
