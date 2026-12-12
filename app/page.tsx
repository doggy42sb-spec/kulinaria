import Link from "next/link";
import AllianceMap from "./alliance-map";
import HeroCarousel from "./hero-carousel";
import NutritionProgramsSlider from "./nutrition-programs-slider";
import PartnerLogos from "./partner-logos";
import SiteHeader from "./site-header";
import VideoPreview from "./video-preview";
import WelcomeIntro from "./welcome-intro";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Saltar al contenido
      </a>

      <WelcomeIntro />

      <SiteHeader />

      <main id="main">
        <aside className="start-strip" aria-label="Empieza con Kulinaria">
          <div className="start-strip__inner">
            <a className="start-strip__copy" href="/login">
              Empieza a disfrutar
            </a>
          </div>
        </aside>

        <HeroCarousel />

        <VideoPreview />

        <NutritionProgramsSlider />

        <AllianceMap />

        <PartnerLogos />
      </main>

      <footer className="site-footer section-shell" id="contacto">
        <div className="site-footer__main">
          <div className="site-footer__info">
            <a className="footer-brand" href="#inicio">
              Kulinaria<span>.</span>
            </a>
            <p className="site-footer__tagline">
              Alta cocina adaptable a tu estilo de vida.
            </p>
            <div className="site-footer__contacts" aria-label="Canales de contacto">
              <a
                className="site-footer__contact-link"
                href="mailto:Equipo@kulinariamx.com"
              >
                Equipo@kulinariamx.com
              </a>
              <a
                className="site-footer__contact-link"
                href="https://api.whatsapp.com/send/?phone=525650309656&type=phone_number&app_absent=0"
                rel="noreferrer"
                target="_blank"
              >
                WhatsApp
              </a>
              <a
                className="site-footer__contact-link"
                href="https://www.instagram.com/kulinariamx"
                rel="noreferrer"
                target="_blank"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="site-footer__subscribe">
            <p className="site-footer__subscribe-kicker">Empieza tu plan</p>
            <p className="site-footer__subscribe-copy">
              Arma tu menú semanal y activa tu suscripción en minutos.
            </p>
            <Link
              className="button site-footer__cta"
              href="/login?next=%2Fmi-semana"
            >
              Suscribirme ahora
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 Kulinaria MX · Puebla</span>
          <a className="site-footer__top" href="#inicio">
            Volver arriba ↑
          </a>
        </div>
      </footer>
    </>
  );
}
