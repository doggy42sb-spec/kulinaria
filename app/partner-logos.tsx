import Image from "next/image";
import Link from "next/link";

type PartnerLogo = {
  name: string;
  src: string;
  tone: "dark-bg" | "light-bg" | "light-box";
};

const partners: PartnerLogo[] = [
  {
    name: "Sports World",
    src: "/logos/images.png",
    tone: "light-box",
  },
  {
    name: "Empire Fitness",
    src: "/logos/images (1).png",
    tone: "dark-bg",
  },
  {
    name: "Smart Fit",
    src: "/logos/smartfit.jpg",
    tone: "dark-bg",
  },
  {
    name: "Anytime Fitness",
    src: "/logos/Anytime-Fitness-logo-500x281.jpg",
    tone: "light-bg",
  },
  {
    name: "Prime Fitness",
    src: "/logos/unnamed.png",
    tone: "dark-bg",
  },
  {
    name: "Gimnasio aliado con monograma SF",
    src: "/logos/images (2).jfif",
    tone: "dark-bg",
  },
  {
    name: "Gimnasio aliado con monograma W",
    src: "/logos/w-1.png",
    tone: "light-bg",
  },
  {
    name: "Lomas Training",
    src: "/logos/Gemini_Generated_Image_fmhs2cfmhs2cfmhs.jpeg",
    tone: "dark-bg",
  },
];

export default function PartnerLogos() {
  return (
    <section
      aria-labelledby="partner-logos-title"
      className="partner-logos section-shell"
    >
      <div className="partner-logos__heading">
        <p className="eyebrow">
          <span aria-hidden="true" className="eyebrow__line" />
          Una red que suma bienestar
        </p>
        <h2 id="partner-logos-title">Gimnasios aliados</h2>
      </div>

      <div className="partner-logos__showcase">
        <ul className="partner-logos__list">
          {partners.map((partner) => (
            <li
              className={`partner-logos__item partner-logos__item--${partner.tone}`}
              key={partner.src}
            >
              <Image
                alt={partner.name}
                height={120}
                sizes="(max-width: 700px) 42vw, (max-width: 1100px) 22vw, 180px"
                src={partner.src}
                width={220}
              />
            </li>
          ))}
        </ul>

        <aside
          aria-label="Afilia tu gimnasio"
          className="partner-logos__cta"
        >
          <span className="partner-logos__cta-badge">Afilia tu gimnasio</span>
          <p className="partner-logos__cta-copy">
            <strong>Afilia tu gimnasio</strong>
            <span>¿Dueño o gerente? Suma tu sede a la red Kulinaria.</span>
          </p>
          <Link className="button partner-logos__cta-button" href="/login">
            Agendar reunión
          </Link>
        </aside>
      </div>
    </section>
  );
}
