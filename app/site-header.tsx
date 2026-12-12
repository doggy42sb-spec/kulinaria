"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const navigationItems = [
  { id: "inicio", label: "Inicio", href: "#inicio" },
  { id: "programas", label: "Programas", href: "#programas" },
  { id: "alianzas", label: "Alianzas", href: "#alianzas" },
  { id: "contacto", label: "Contacto", href: "#contacto" },
] as const;

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("inicio");
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const updateScrollState = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 18);

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      setScrollProgress(progress);

      const triggerLine = scrollY + 140;
      let currentId: string = navigationItems[0].id;

      for (const item of navigationItems) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= triggerLine) {
          currentId = item.id;
        }
      }

      if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
        currentId = "contacto";
      }

      setActiveSection(currentId);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileMenuRef.current?.open) {
        mobileMenuRef.current.open = false;
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      const menu = mobileMenuRef.current;
      if (menu?.open && !menu.contains(event.target as Node)) {
        menu.open = false;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  function closeMobileMenu() {
    if (mobileMenuRef.current) {
      mobileMenuRef.current.open = false;
    }
  }

  return (
    <header
      className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}
    >
      <div className="site-header__inner">
        <a
          aria-label="Kulinaria, Arte del fuego, inicio"
          className="brand"
          href="#inicio"
        >
          <span aria-hidden="true" className="brand__aura" />
          <span aria-hidden="true" className="brand__smoke" />
          <Image
            alt=""
            className="brand__logo"
            height={756}
            priority
            sizes="(max-width: 900px) 46px, 58px"
            src="/logo-oficial.png"
            width={720}
          />
        </a>

        <nav aria-label="Navegación principal" className="site-nav">
          {navigationItems.map((item) => (
            <a
              aria-current={activeSection === item.id ? "page" : undefined}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link
            className="header-mobile-cta"
            href="/login?next=%2Fmi-semana"
          >
            Armar plan
            <span aria-hidden="true">→</span>
          </Link>

          <Link
            aria-label="Entrar a la plataforma"
            className="header-login"
            href="/login"
            title="Entrar a la plataforma"
          >
            <span aria-hidden="true" className="header-login__aura" />
            <span aria-hidden="true" className="header-login__smoke" />
            <span aria-hidden="true" className="header-login__badge">
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.1"
                viewBox="0 0 24 24"
              >
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <path d="M10 17l5-5-5-5" />
                <path d="M15 12H3" />
              </svg>
            </span>
          </Link>

          <details className="mobile-menu" ref={mobileMenuRef}>
            <summary className="mobile-menu__toggle">
              <span className="visuallyHidden">Abrir menú de navegación</span>
              <span aria-hidden="true" className="mobile-menu__icon">
                <span />
                <span />
                <span />
              </span>
            </summary>
            <nav aria-label="Navegación principal" className="mobile-menu__panel">
              {navigationItems.map((item) => (
                <a
                  aria-current={activeSection === item.id ? "page" : undefined}
                  href={item.href}
                  key={item.href}
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </a>
              ))}
              <Link
                className="button button--small mobile-menu__login"
                href="/login"
                onClick={closeMobileMenu}
              >
                Entrar a la plataforma
                <span aria-hidden="true">→</span>
              </Link>
            </nav>
          </details>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="site-header__progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
}
