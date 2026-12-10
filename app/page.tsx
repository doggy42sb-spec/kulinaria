import Image from "next/image";
import HeroCarousel from "./hero-carousel";
import NutritionProgramsSlider from "./nutrition-programs-slider";

const meals = [
  { name: "Salmón con costra de almendra", detail: "Alta cocina · 2 tiempos" },
  { name: "Arrachera al carbón", detail: "Hecho para tu semana" },
  { name: "Bowl de res con quinoa", detail: "Ingredientes a la vista" },
];

const platformFeatures = [
  {
    number: "01",
    title: "Tu perfil, primero",
    description:
      "Cuéntanos tus preferencias y alergias para que cada elección tenga sentido para ti.",
  },
  {
    number: "02",
    title: "Elige tu semana",
    description:
      "Explora un menú rotativo y arma tus comidas con tiempo, desde un solo lugar.",
  },
  {
    number: "03",
    title: "Un plan flexible",
    description:
      "Organiza tu ciclo, revisa lo que incluye y consulta tus próximas entregas.",
  },
];

const navigationItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "La plataforma", href: "#plataforma" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Programas", href: "#programas" },
  { label: "Contacto", href: "#contacto" },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Saltar al contenido
      </a>

      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="#inicio" aria-label="Kulinaria, Arte del fuego, inicio">
            <span className="brand__symbol" aria-hidden="true">
              <Image
                className="brand__symbol-image"
                src="https://kulinariamx.com/cdn/shop/t/10/assets/logo-fuego.webp"
                alt=""
                width={220}
                height={72}
                priority
              />
            </span>
            <span className="brand__wordmark" aria-hidden="true">
              <span>Kulinaria</span>
              <small>Arte del fuego</small>
            </span>
          </a>

          <nav className="site-nav" aria-label="Navegación principal">
            {navigationItems.map((item) => (
              <a
                aria-current={item.href === "#inicio" ? "page" : undefined}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a className="button button--small" href="/login">
            Empezar ahora
            <span aria-hidden="true">→</span>
          </a>

          <details className="mobile-menu">
            <summary className="mobile-menu__toggle">
              <span className="visuallyHidden">Abrir menú de navegación</span>
              <span className="mobile-menu__icon" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </summary>
            <nav className="mobile-menu__panel" aria-label="Navegación principal">
              {navigationItems.map((item) => (
                <a
                  aria-current={item.href === "#inicio" ? "page" : undefined}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </a>
              ))}
              <a className="button button--small" href="/login">
                Empezar ahora
                <span aria-hidden="true">→</span>
              </a>
            </nav>
          </details>
        </div>
      </header>

      <main id="main">
        <HeroCarousel />

        <NutritionProgramsSlider />

        <section className="platform-section section-shell" id="plataforma">
          <div className="section-heading" id="como-funciona">
            <p className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              Más que una tienda
            </p>
            <h2>
              Todo tu plan.
              <br />
              <span>En un solo lugar.</span>
            </h2>
            <p>
              Kulinaria conecta tus preferencias, el menú de la semana y tus
              entregas en una experiencia clara y sencilla.
            </p>
          </div>

          <div className="platform-grid">
            <article className="menu-preview">
              <div className="menu-preview__header">
                <div>
                  <p className="card-kicker">Una muestra del menú</p>
                  <h3>Platillos que se antojan.</h3>
                </div>
                <span className="menu-preview__week">MENÚ ROTATIVO</span>
              </div>

              <ul className="meal-list">
                {meals.map((meal, index) => (
                  <li className="meal-row" key={meal.name}>
                    <span className={`meal-row__number meal-row__number--${index + 1}`}>
                      0{index + 1}
                    </span>
                    <span className="meal-row__details">
                      <strong>{meal.name}</strong>
                      <span>{meal.detail}</span>
                    </span>
                    <span className="meal-row__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </li>
                ))}
              </ul>

              <p className="menu-preview__footnote">
                Ejemplos de platillos · el menú cambia cada semana
              </p>
            </article>

            <div className="feature-list">
              {platformFeatures.map((feature) => (
                <article className="feature-item" key={feature.number}>
                  <span className="feature-item__number">{feature.number}</span>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                  <span className="feature-item__arrow" aria-hidden="true">
                    ↗
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="closing section-shell">
          <div className="closing__content">
            <p className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              Tu rutina, con mejor sabor
            </p>
            <h2>Menos pendientes. Más tiempo para ti.</h2>
            <p>
              Una plataforma pensada para que comer bien sea más fácil de
              planear y disfrutar.
            </p>
            <a className="button button--light" href="#inicio">
              Volver al inicio
              <span aria-hidden="true">↑</span>
            </a>
          </div>
          <div className="closing__seal" aria-hidden="true">
            <span>K</span>
            <small>ALTA COCINA<br />A TU MEDIDA</small>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell" id="contacto">
        <a className="footer-brand" href="#inicio">
          Kulinaria<span>.</span>
        </a>
        <p>Alta cocina adaptable a tu estilo de vida.</p>
        <a href="mailto:Equipo@kulinariamx.com">Equipo@kulinariamx.com</a>
        <span className="site-footer__copyright">
          © 2026 Kulinaria MX
        </span>
      </footer>
    </>
  );
}
