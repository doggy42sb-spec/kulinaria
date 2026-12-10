import Image from "next/image";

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

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Saltar al contenido
      </a>

      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="#inicio" aria-label="Kulinaria, inicio">
            <Image
              src="https://kulinariamx.com/cdn/shop/t/10/assets/logo-fuego.webp"
              alt="Kulinaria"
              width={220}
              height={72}
              priority
            />
          </a>

          <nav className="site-nav" aria-label="Navegación principal">
            <a href="#plataforma">La plataforma</a>
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <a className="button button--small" href="/login">
            Iniciar sesión
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero section-shell" id="inicio">
          <div className="hero__copy">
            <p className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              Alta cocina, en modo plataforma
            </p>
            <h1>
              Comer bien.
              <br />
              <span>Sin complicarte.</span>
            </h1>
            <p className="hero__description">
              Una experiencia para organizar tu alimentación semana a semana:
              define tus preferencias, elige tus platillos y recibe alta cocina
              donde estés.
            </p>
            <div className="hero__actions">
              <a className="button" href="#como-funciona">
                Explorar la experiencia
                <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#plataforma">
                Conocer la plataforma
                <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero__note">
              <span className="status-dot" aria-hidden="true" />
              Diseñado para tu estilo de vida, no al revés.
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual__image">
              <Image
                src="https://kulinariamx.com/cdn/shop/t/10/assets/photo-hs-welcome.webp"
                alt="Platillo de alta cocina servido en un plato"
                fill
                priority
                sizes="(max-width: 800px) 100vw, 48vw"
                className="hero-visual__photo"
              />
              <div className="hero-visual__shade" />
              <span className="image-caption">
                Alta cocina · preparada para ti
              </span>
            </div>

            <div className="week-card">
              <div className="week-card__top">
                <div>
                  <p className="card-kicker">Tu experiencia</p>
                  <h2>Una semana a tu medida</h2>
                </div>
                <span className="week-card__mark" aria-hidden="true">
                  K
                </span>
              </div>

              <div className="week-card__plan">
                <span>Plan de 4 semanas</span>
                <span className="plan-tag">20 comidas</span>
              </div>

              <div className="week-progress" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="week-card__footer">
                <span>5 comidas · lunes a viernes</span>
                <span>2 tiempos</span>
              </div>
              <p className="week-card__cutoff">
                Elige tu menú antes del sábado · 10:00 AM
              </p>
            </div>
          </div>
        </section>

        <section className="signal-strip" aria-label="Detalles del plan">
          <div className="signal-strip__inner">
            <p>
              <strong>4 semanas</strong>
              <span>un ciclo organizado</span>
            </p>
            <span className="signal-strip__divider" aria-hidden="true" />
            <p>
              <strong>5 comidas</strong>
              <span>de lunes a viernes</span>
            </p>
            <span className="signal-strip__divider" aria-hidden="true" />
            <p>
              <strong>A tu medida</strong>
              <span>preferencias y alergias visibles</span>
            </p>
          </div>
        </section>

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
