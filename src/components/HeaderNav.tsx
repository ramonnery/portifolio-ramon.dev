"use client";

import { useState } from "react";
import { List, WhatsappLogo, X } from "@phosphor-icons/react";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/portfolio";
import { HankoSeal } from "./HankoSeal";

const NAV_LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#projetos", label: "Projetos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#faq", label: "Dúvidas" },
];

export function HeaderNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-mist bg-sumi/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="group inline-flex min-h-11 items-center gap-3"
          aria-label="ramon.dev — Voltar ao início"
        >
          <HankoSeal mark="RD" size="sm" />
          <span className="display-heading text-base font-bold text-washi transition-colors group-hover:text-ember-bright">
            {SITE_CONFIG.brand}
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ash transition-colors hover:text-washi"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="ember-cta slash-sweep inline-flex h-11 items-center gap-2 px-4 text-xs font-bold uppercase tracking-[0.08em]"
          >
            <WhatsappLogo size={18} weight="regular" aria-hidden="true" />
            <span>Chamar no WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center border border-slate-mist rounded-[2px] bg-wood text-washi transition-colors hover:border-ember md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? (
            <X size={20} weight="regular" aria-hidden="true" />
          ) : (
            <List size={20} weight="regular" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-mist bg-night px-4 py-6 md:hidden"
        >
          <nav
            aria-label="Navegação mobile"
            className="flex flex-col gap-2"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center border-b border-slate-mist/60 text-base font-medium text-washi transition-colors hover:text-ember-bright"
              >
                {item.label}
              </a>
            ))}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="ember-cta mt-4 inline-flex h-12 w-full items-center justify-center gap-2 px-4 text-xs font-bold uppercase tracking-[0.1em]"
            >
              <WhatsappLogo size={18} weight="regular" aria-hidden="true" />
              <span>Chamar no WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
