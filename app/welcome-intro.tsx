"use client";

import Image from "next/image";
import { type AnimationEvent, useEffect, useState } from "react";

const SESSION_KEY = "kulinaria:welcome-intro:v1";

export default function WelcomeIntro() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      try {
        if (window.sessionStorage.getItem(SESSION_KEY)) return;
        window.sessionStorage.setItem(SESSION_KEY, "shown");
      } catch (error) {
        console.error("Unable to initialize the welcome intro session state.", error);
        return;
      }

      setIsVisible(true);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const handleAnimationEnd = (event: AnimationEvent<HTMLElement>) => {
    if (event.target === event.currentTarget) {
      setIsVisible(false);
    }
  };

  if (!isVisible) return null;

  return (
    <section
      aria-label="Bienvenido a Kulinaria"
      className="welcome-intro"
      onAnimationEnd={handleAnimationEnd}
    >
      <div aria-hidden="true" className="welcome-intro__media">
        <Image
          alt=""
          className="welcome-intro__camera"
          fill
          loading="eager"
          sizes="100vw"
          src="/male-chef-kitchen-cooking.jpg"
        />
      </div>
      <div aria-hidden="true" className="welcome-intro__shade" />
      <div aria-hidden="true" className="welcome-intro__smoke" />

      <div className="welcome-intro__brand">
        <Image
          alt="Kulinaria, Arte del fuego"
          className="welcome-intro__logo"
          height={756}
          loading="eager"
          sizes="(max-width: 700px) 54vw, 240px"
          src="/logo-oficial.png"
          width={720}
        />
        <p>Una experiencia que comienza en la cocina</p>
      </div>

      <button
        className="welcome-intro__skip"
        onClick={() => setIsVisible(false)}
        type="button"
      >
        Saltar intro
      </button>
    </section>
  );
}
