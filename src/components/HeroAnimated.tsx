"use client";

import { useEffect, useRef } from "react";
import { createTimeline, stagger, svg } from "animejs";
import { ArrowDownRight, WhatsappLogo } from "@phosphor-icons/react";
import { getWhatsAppUrl, HERO_DATA, SITE_CONFIG } from "@/data/portfolio";
import { AmbientEmbers } from "./AmbientEmbers";
import { HankoSeal } from "./HankoSeal";

export function HeroAnimated() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const revealItems = root.querySelectorAll<HTMLElement>("[data-hero-reveal]");
    const slashPaths = root.querySelectorAll<SVGGeometryElement>(
      "[data-hero-stroke]",
    );

    const tl = createTimeline({
      defaults: {
        ease: "outExpo",
      },
    });

    tl.add(revealItems, {
      opacity: [0, 1],
      translateY: [24, 0],
      duration: 850,
      delay: stagger(90),
    });

    if (slashPaths.length > 0) {
      tl.add(
        svg.createDrawable(slashPaths),
        {
          draw: ["0 0", "0 1"],
          duration: 1100,
          delay: stagger(120),
          ease: "outQuart",
        },
        "-=650",
      );
    }

    return () => {
      tl.pause();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative flex min-h-[100dvh] items-center overflow-hidden border-b border-slate-mist bg-gradient-to-b from-sumi via-night to-sumi py-16 md:py-24"
    >
      {/* Chiaroscuro ambient vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 78% 28%, rgba(217, 119, 54, 0.12) 0%, rgba(20, 25, 35, 0) 48%)",
        }}
        aria-hidden="true"
      />
      <AmbientEmbers />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left-Aligned Asymmetric Content (7 cols) */}
        <div className="lg:col-span-7">
          <div
            data-hero-reveal
            className="mb-6 inline-flex items-center gap-3 border border-slate-mist rounded-[2px] bg-wood/90 px-3 py-2"
          >
            <HankoSeal mark="壱" size="sm" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ash">
              {HERO_DATA.eyebrow}
            </span>
          </div>

          <h1
            data-hero-reveal
            className="display-heading text-3xl font-bold leading-[1.12] text-washi sm:text-5xl lg:text-[3.4rem]"
          >
            {HERO_DATA.headline}
          </h1>

          {/* AEO Extraction Blockquote immediately after H1 */}
          <blockquote
            data-hero-reveal
            className="mt-6 max-w-[62ch] border-l-2 border-ember pl-5 text-base leading-relaxed text-ash sm:text-lg"
          >
            {HERO_DATA.aeoSummary}
          </blockquote>

          <div
            data-hero-reveal
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="ember-cta slash-sweep inline-flex h-12 items-center justify-center gap-2.5 px-6 text-xs font-bold uppercase tracking-[0.1em]"
            >
              <WhatsappLogo size={20} weight="regular" aria-hidden="true" />
              <span>{HERO_DATA.primaryCta}</span>
            </a>

            <a
              href="#projetos"
              className="slash-sweep inline-flex h-12 items-center justify-center gap-2 border border-slate-mist rounded-[2px] bg-wood px-6 text-xs font-semibold uppercase tracking-[0.1em] text-washi transition-colors hover:border-ember hover:text-ember-bright"
            >
              <span>{HERO_DATA.secondaryCta}</span>
              <ArrowDownRight size={18} weight="regular" aria-hidden="true" />
            </a>
          </div>

          {/* Metrics Row */}
          <dl
            data-hero-reveal
            className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-mist pt-8 sm:grid-cols-3"
          >
            {HERO_DATA.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <dt className="display-heading text-xl font-bold text-ember-bright sm:text-2xl">
                  {metric.value}
                </dt>
                <dd className="text-xs leading-relaxed text-ash">
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right-Aligned Ukiyo-e Woodblock Frame & Tategaki (5 cols) */}
        <div
          data-hero-reveal
          className="relative lg:col-span-5"
        >
          <div className="woodblock-panel wagara-asanoha relative overflow-hidden p-6 sm:p-8">
            {/* Decorative Tategaki right edge */}
            <div
              className="tategaki display-heading pointer-events-none absolute right-4 top-6 select-none text-[11px] font-semibold tracking-[0.22em] text-washi/60"
              aria-hidden="true"
            >
              RAMON.DEV · TAISHŌ CRAFT · 2026
            </div>

            {/* Bespoke Ukiyo-e Sun & Hokusai Wave SVG */}
            <div className="pr-8">
              <svg
                viewBox="0 0 360 320"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-auto w-full"
                role="img"
                aria-label="Ilustração geométrica em xilogravura Ukiyo-e representando ondas e precisão artesanal"
              >
                {/* Moon / Ember Halo */}
                <circle
                  cx="224"
                  cy="106"
                  r="58"
                  fill="rgba(217, 119, 54, 0.14)"
                  stroke="#D97736"
                  strokeWidth="1.5"
                  data-hero-stroke
                />
                <circle
                  cx="224"
                  cy="106"
                  r="40"
                  stroke="#E89C54"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  data-hero-stroke
                />

                {/* Katana diagonal ink stroke */}
                <path
                  d="M24 238 L314 54"
                  stroke="#EAE4D7"
                  strokeWidth="1.5"
                  strokeOpacity="0.85"
                  data-hero-stroke
                />
                <path
                  d="M46 256 L290 100"
                  stroke="#D97736"
                  strokeWidth="1"
                  strokeOpacity="0.6"
                  data-hero-stroke
                />

                {/* Stylized Hokusai wave ridges */}
                <path
                  d="M12 276 C68 228, 128 214, 178 242 C214 262, 268 230, 344 252"
                  stroke="#EAE4D7"
                  strokeWidth="1.6"
                  data-hero-stroke
                />
                <path
                  d="M12 296 C82 252, 148 248, 206 270 C252 288, 296 264, 344 282"
                  stroke="#A6A094"
                  strokeWidth="1.2"
                  strokeOpacity="0.7"
                  data-hero-stroke
                />
                <path
                  d="M78 206 C106 168, 152 166, 176 196 C150 190, 122 198, 106 218"
                  stroke="#D97736"
                  strokeWidth="1.4"
                  data-hero-stroke
                />
              </svg>
            </div>

            <div className="mt-6 flex items-end justify-between border-t border-slate-mist pt-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ash">
                  Disponibilidade
                </p>
                <p className="mt-1 text-sm font-medium text-washi">
                  Projetos &amp; Vagas Tech
                </p>
                <p className="mt-0.5 text-xs text-ash">
                  {SITE_CONFIG.location}
                </p>
              </div>
              <HankoSeal mark="信" size="md" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
