"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import {
  ArrowUpRight,
  Code,
  FolderOpen,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import {
  getWhatsAppUrl,
  PROJECTS,
  type ProjectItem,
} from "@/data/portfolio";
import { HankoSeal } from "./HankoSeal";

const CATEGORIES = ["Todos", "Web", "Apps", "Automação"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Todos");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Todos") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = grid.querySelectorAll<HTMLElement>("[data-project-card]");
    if (cards.length === 0) return;

    const anim = animate(cards, {
      opacity: [0, 1],
      translateY: [16, 0],
      duration: 520,
      delay: stagger(70),
      ease: "outExpo",
    });

    return () => {
      anim.pause();
    };
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projetos"
      className="relative py-20 md:py-28"
      aria-labelledby="projetos-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <HankoSeal mark="参" size="sm" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-bright">
                Vitrine de Projetos
              </span>
            </div>
            <h2
              id="projetos-heading"
              className="display-heading text-2xl font-bold text-washi sm:text-4xl"
            >
              Painéis de Soluções Aplicadas
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ash sm:text-base">
              Exemplos ilustrativos da arquitetura, do rigor visual e dos
              resultados de negócio que construo em web, aplicativos e
              automações.
            </p>
          </div>

          {/* Category Filters — unified 2px sharp geometry */}
          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`h-11 rounded-[2px] border px-4 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                    isActive
                      ? "border-ember bg-ember text-ink-contour"
                      : "border-slate-mist bg-wood text-ash hover:border-ember/70 hover:text-washi"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Manga-Panel Grid (2-col with alternating span widths on desktop) */}
        {filteredProjects.length === 0 ? (
          <div className="woodblock-panel mt-12 flex flex-col items-center justify-center p-12 text-center">
            <FolderOpen
              size={32}
              weight="regular"
              className="text-ash"
              aria-hidden="true"
            />
            <p className="mt-4 text-base font-medium text-washi">
              Nenhum projeto encontrado nesta categoria.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("Todos")}
              className="mt-4 h-11 rounded-[2px] border border-ember px-5 text-xs font-semibold uppercase tracking-[0.1em] text-ember-bright transition-colors hover:bg-ember hover:text-ink-contour"
            >
              Ver todos os projetos
            </button>
          </div>
        ) : (
          <div
            ref={gridRef}
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12"
          >
            {filteredProjects.map((project, index) => {
              const spanClass =
                index % 4 === 0 || index % 4 === 3
                  ? "md:col-span-7"
                  : "md:col-span-5";

              return (
                <article
                  key={project.id}
                  data-project-card
                  className={`woodblock-panel slash-sweep wagara-seigaiha group relative flex flex-col justify-between p-6 sm:p-8 ${spanClass}`}
                >
                  {/* Decorative Tategaki Number */}
                  <span
                    className="tategaki display-heading pointer-events-none absolute right-4 top-6 select-none text-[11px] font-semibold tracking-[0.2em] text-washi/55"
                    aria-hidden="true"
                  >
                    {project.code} · {project.year}
                  </span>

                  <div className="pr-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-[2px] border border-slate-mist bg-night px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ember-bright">
                        {project.category}
                      </span>
                      {project.isIllustrative && (
                        <span className="rounded-[2px] border border-slate-mist/80 bg-sumi px-2.5 py-1 text-[11px] font-medium text-ash">
                          Case Ilustrativo
                        </span>
                      )}
                    </div>

                    <h3 className="display-heading mt-5 text-xl font-bold text-washi transition-colors group-hover:text-ember-bright sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-ash sm:text-base">
                      {project.oneLiner}
                    </p>

                    <div className="mt-5 border-l-2 border-ember/80 bg-sumi/65 px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ash">
                        Impacto Projetado
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-washi">
                        {project.impact}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-slate-mist pt-5">
                    <ul
                      aria-label={`Tecnologias de ${project.title}`}
                      className="flex flex-wrap gap-2"
                    >
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-[2px] border border-slate-mist bg-sumi px-2.5 py-1 text-xs text-ash"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-slate-mist bg-night px-4 text-xs font-semibold uppercase tracking-[0.1em] text-washi transition-colors hover:border-ember hover:text-ember-bright"
                      >
                        <span>Ler Estudo de Caso</span>
                        <ArrowUpRight
                          size={16}
                          weight="regular"
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-1.5 px-2 text-xs font-medium text-ash transition-colors hover:text-washi"
                        aria-label={`Ver código relacionado a ${project.title} no GitHub`}
                      >
                        <Code size={16} weight="regular" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Case Study Drawer / Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-end bg-ink-contour/80 backdrop-blur-[2px]"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="h-full w-full max-w-xl overflow-y-auto border-l border-slate-mist bg-night p-6 sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-mist pb-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <HankoSeal mark={selectedProject.code} size="sm" />
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ember-bright">
                    {selectedProject.category} · {selectedProject.year}
                  </span>
                </div>
                <h3
                  id="case-study-title"
                  className="display-heading mt-3 text-xl font-bold text-washi sm:text-2xl"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-slate-mist bg-wood text-washi transition-colors hover:border-ember"
                aria-label="Fechar estudo de caso"
              >
                <X size={20} weight="regular" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div className="border-l-2 border-ember bg-wood p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ash">
                  Resultado-Chave
                </p>
                <p className="mt-1 text-base font-semibold text-washi">
                  {selectedProject.impact}
                </p>
              </div>

              <div>
                <h4 className="display-heading text-xs font-bold text-ember-bright">
                  O Desafio
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ash">
                  {selectedProject.challenge}
                </p>
              </div>

              <div>
                <h4 className="display-heading text-xs font-bold text-ember-bright">
                  A Solução
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ash">
                  {selectedProject.solution}
                </p>
              </div>

              <div>
                <h4 className="display-heading text-xs font-bold text-ember-bright">
                  Atuação
                </h4>
                <p className="mt-2 text-sm text-washi">{selectedProject.role}</p>
              </div>

              <div>
                <h4 className="display-heading text-xs font-bold text-ember-bright">
                  Stack Utilizada
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-[2px] border border-slate-mist bg-sumi px-3 py-1 text-xs text-washi"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-mist pt-6">
                <a
                  href={getWhatsAppUrl(
                    `Olá Ramon! Vi o projeto "${selectedProject.title}" no ramon.dev e quero conversar sobre algo parecido.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ember-cta slash-sweep inline-flex h-12 w-full items-center justify-center gap-2.5 px-5 text-xs font-bold uppercase tracking-[0.1em]"
                >
                  <WhatsappLogo size={20} weight="regular" aria-hidden="true" />
                  <span>Quero uma solução parecida</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
