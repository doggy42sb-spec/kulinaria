"use client";

import Image from "next/image";
import { type KeyboardEvent, useEffect, useState } from "react";

type HeroSlide = {
  id: string;
  layout: "full" | "split" | "expert" | "editorial";
  eyebrow?: string;
  titleLineOne: string;
  titleLineTwo: string;
  description: string;
  details?: string;
  gallery?: {
    id: string;
    src: string;
    alt: string;
  }[];
  action: {
    label: string;
    href: string;
  };
  image: {
    src: string;
    alt: string;
  };
};

const slides: HeroSlide[] = [
  {
    id: "cero-estres",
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
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const activeSlide = slides[activeIndex];
  const layoutClassName =
    activeSlide.layout === "split"
      ? " hero--carousel--split"
      : activeSlide.layout === "expert"
        ? " hero--carousel--expert"
        : activeSlide.layout === "editorial"
          ? " hero--carousel--editorial"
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

  return (
    <section
      aria-label="Destacados de Kulinaria"
      aria-roledescription="carrusel"
      className={`hero hero--carousel${layoutClassName}`}
      id="inicio"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      {activeSlide.layout === "editorial" ? (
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
      ) : (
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
      )}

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
        <a href={activeSlide.action.href}>
          {activeSlide.action.label}
        </a>
      </div>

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
    </section>
  );
}
