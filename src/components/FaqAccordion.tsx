"use client";

import { useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import { FAQ_ITEMS } from "@/data/portfolio";
import { HankoSeal } from "./HankoSeal";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative py-20 md:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <div className="mb-4 flex items-center gap-3">
            <HankoSeal mark="伍" size="sm" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-bright">
              Perguntas Frequentes
            </span>
          </div>
          <h2
            id="faq-heading"
            className="display-heading text-2xl font-bold text-washi sm:text-3xl"
          >
            Respostas Diretas Antes de Começar
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ash">
            Clareza sobre escopo, prazos, atendimento para empresas ou uso
            pessoal e disponibilidade para recrutadores.
          </p>
        </div>

        <div className="divide-y divide-slate-mist border-y border-slate-mist lg:col-span-8">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-11 w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-base font-semibold text-washi transition-colors hover:text-ember-bright">
                    {item.question}
                  </span>
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-slate-mist bg-wood text-ember-bright"
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus size={16} weight="regular" />
                    ) : (
                      <Plus size={16} weight="regular" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ash sm:text-base">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
