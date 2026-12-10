"use client";

import { useRef } from "react";

const programs = [
  {
    icon: "weight",
    title: "Plan de pérdida de peso",
    description: "Programa enfocado en la quema de grasa y hábitos saludables.",
  },
  {
    icon: "strength",
    title: "Plan de aumento de masa muscular",
    description: "Nutrición para el crecimiento muscular y fuerza.",
  },
  {
    icon: "running",
    title: "Nutrición deportiva de élite",
    description: "Optimización del rendimiento para atletas competitivos.",
  },
  {
    icon: "health",
    title: "Programa de salud integral",
    description: "Enfoque general para el bienestar y vitalidad a largo plazo.",
  },
  {
    icon: "consultation",
    title: "Consulta individual",
    description: "Sesión privada con Ángel Otero para metas específicas.",
  },
] as const;

type ProgramIconName = (typeof programs)[number]["icon"];

function ProgramIcon({ name }: { name: ProgramIconName }) {
  const sharedProps = {
    "aria-hidden": true as const,
    className: "nutrition-program__icon",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 2.5,
    viewBox: "0 0 64 64",
  };

  switch (name) {
    case "weight":
      return (
        <svg {...sharedProps}>
          <path d="M20 12h24l7 9v32H13V21l7-9Z" />
          <circle cx="32" cy="27" r="10" />
          <path d="m32 27 6-5M22 44h20M26 48h12" />
          <path d="M37 39h12v8H37zM40 43h6M42 41v4" />
        </svg>
      );
    case "strength":
      return (
        <svg {...sharedProps}>
          <path d="M18 22v20M12 27v10M24 18v28M40 18v28M46 22v20M52 27v10M24 32h16" />
        </svg>
      );
    case "running":
      return (
        <svg {...sharedProps}>
          <circle cx="40" cy="13" r="5" />
          <path d="m34 24 9 5 7-3M35 23l-8 10-10 2M29 33l8 7-4 13M37 40l12 1 7 9M24 29l-5-7M17 35l-7 7M43 29l5 8" />
        </svg>
      );
    case "health":
      return (
        <svg {...sharedProps}>
          <path d="M32 7 51 14v15c0 12-8 21-19 28-11-7-19-16-19-28V14l19-7Z" />
          <path d="m23 32 6 6 13-14" />
        </svg>
      );
    case "consultation":
      return (
        <svg {...sharedProps}>
          <rect x="12" y="13" width="40" height="40" rx="4" />
          <path d="M21 8v11M43 8v11M12 25h40M23 33v3M32 33v3M41 33v3M23 42v3M32 42v3" />
          <circle cx="46" cy="47" r="8" fill="#171513" />
          <path d="M46 43v8M42 47h8" />
        </svg>
      );
  }
}

function Chevron({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      viewBox="0 0 24 24"
      width="20"
    >
      <path
        d={direction === "previous" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function NutritionProgramsSlider() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollPrograms(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    track.scrollBy({
      left: direction * Math.max(track.clientWidth * 0.8, 240),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <section
      aria-labelledby="nutrition-programs-title"
      className="nutrition-programs"
      id="programas"
    >
      <div className="nutrition-programs__inner">
        <div className="nutrition-programs__heading">
          <span aria-hidden="true" />
          <h2 id="nutrition-programs-title">
            Nuestros planes de nutrición <span>adaptables</span>
          </h2>
          <span aria-hidden="true" />
        </div>

        <div className="nutrition-programs__carousel">
          <button
            aria-label="Ver planes anteriores"
            className="nutrition-programs__arrow"
            onClick={() => scrollPrograms(-1)}
            type="button"
          >
            <Chevron direction="previous" />
          </button>

          <div
            aria-label="Planes de nutrición"
            className="nutrition-programs__track"
            ref={trackRef}
            role="list"
            tabIndex={0}
          >
            {programs.map((program) => (
              <article
                className="nutrition-program"
                key={program.title}
                role="listitem"
              >
                <ProgramIcon name={program.icon} />
                <h3>{program.title}</h3>
                <p>{program.description}</p>
              </article>
            ))}
          </div>

          <button
            aria-label="Ver más planes"
            className="nutrition-programs__arrow"
            onClick={() => scrollPrograms(1)}
            type="button"
          >
            <Chevron direction="next" />
          </button>
        </div>
      </div>
    </section>
  );
}
