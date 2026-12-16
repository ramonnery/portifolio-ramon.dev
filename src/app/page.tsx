import {
  ArrowUpRight,
  Browser,
  Check,
  Compass,
  DeviceMobile,
  FlowArrow,
  GithubLogo,
  LinkedinLogo,
  WhatsappLogo,
} from "@phosphor-icons/react/ssr";
import { CopyContactButton } from "@/components/CopyContactButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HankoSeal } from "@/components/HankoSeal";
import { HeaderNav } from "@/components/HeaderNav";
import { HeroAnimated } from "@/components/HeroAnimated";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { ScrollBlade } from "@/components/ScrollBlade";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionDivider } from "@/components/SectionDivider";
import {
  ABOUT_DATA,
  getWhatsAppUrl,
  PAIN_POINTS,
  PROCESS_STEPS,
  SERVICES,
  SITE_CONFIG,
} from "@/data/portfolio";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  web: <Browser size={22} weight="regular" aria-hidden="true" />,
  apps: <DeviceMobile size={22} weight="regular" aria-hidden="true" />,
  automacoes: <FlowArrow size={22} weight="regular" aria-hidden="true" />,
  solucoes: <Compass size={22} weight="regular" aria-hidden="true" />,
};

export default function HomePage() {
  return (
    <>
      <ScrollBlade />
      <HeaderNav />

      <main id="conteudo-principal">
        {/* 1. Hero — Asymmetric Taishō / Ukiyo-e + AEO Extraction Block */}
        <HeroAnimated />

        {/* 2. Problem Section (SEO-AEO Empathy First — Before Pitch) */}
        <section
          aria-labelledby="gargalos-heading"
          className="relative py-20 md:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-bright">
                  O Cenário Comum
                </p>
                <h2
                  id="gargalos-heading"
                  className="display-heading mt-3 text-2xl font-bold text-washi sm:text-3xl"
                >
                  Onde a maioria das operações perde tempo e margem
                </h2>
              </div>

              <ScrollReveal className="divide-y divide-slate-mist border-y border-slate-mist lg:col-span-8">
                {PAIN_POINTS.map((item) => (
                  <div
                    key={item.code}
                    data-reveal-item
                    className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="display-heading text-sm font-bold text-ember-bright sm:col-span-2">
                      {item.code}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="text-base font-semibold text-washi sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-ash">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </ScrollReveal>
            </div>
          </div>
        </section>

        <SectionDivider variant="wave" />

        {/* 3. Services — Web, Apps, Automações & Soluções Sob Medida */}
        <section
          id="servicos"
          aria-labelledby="servicos-heading"
          className="relative py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <div className="mb-4 flex items-center gap-3">
                  <HankoSeal mark="弐" size="sm" />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-bright">
                    Serviços &amp; Especialidades
                  </span>
                </div>
                <h2
                  id="servicos-heading"
                  className="display-heading text-2xl font-bold text-washi sm:text-4xl"
                >
                  Desenvolvimento Web, Apps, Automações e Soluções Sob Medida
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ash">
                Projetos estruturados para empresas, empreendedores ou uso
                pessoal — sempre guiados por clareza de negócio e execução
                técnica limpa.
              </p>
            </div>

            {/* 2-Column Asymmetric Woodblock Grid (no 3-equal-column row) */}
            <ScrollReveal className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  data-reveal-item
                  className="woodblock-panel wagara-asanoha relative flex flex-col justify-between p-6 sm:p-8"
                >
                  <span
                    className="tategaki display-heading pointer-events-none absolute right-4 top-6 select-none text-[11px] font-semibold tracking-[0.2em] text-washi/55"
                    aria-hidden="true"
                  >
                    {service.code} · {service.kanjiTag}
                  </span>

                  <div className="pr-8">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-slate-mist bg-night text-ember-bright">
                      {SERVICE_ICONS[service.id]}
                    </div>

                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ash">
                      {service.audience}
                    </p>
                    <h3 className="display-heading mt-2 text-lg font-bold text-washi sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ash sm:text-base">
                      {service.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {service.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2.5 text-sm text-washi/90"
                        >
                          <Check
                            size={16}
                            weight="regular"
                            className="mt-0.5 shrink-0 text-ember-bright"
                            aria-hidden="true"
                          />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-mist pt-5">
                    <p className="text-xs font-medium text-ember-bright">
                      {service.outcomeMetric}
                    </p>
                    <a
                      href={getWhatsAppUrl(
                        `Olá Ramon! Tenho interesse em "${service.title}" e gostaria de conversar.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-washi transition-colors hover:text-ember-bright"
                    >
                      <span>Solicitar escopo</span>
                      <ArrowUpRight
                        size={15}
                        weight="regular"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              ))}
            </ScrollReveal>
          </div>
        </section>

        <SectionDivider variant="brush" />

        {/* 4. Projects Showcase (Interactive Filters + Case Study Drawer) */}
        <ProjectsShowcase />

        <SectionDivider variant="wave" />

        {/* 5. About Ramon — Exact Bio + ADS & MBA Business Analyst */}
        <section
          id="sobre"
          aria-labelledby="sobre-heading"
          className="relative py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="woodblock-panel wagara-seigaiha relative p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-slate-mist pb-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ember-bright">
                        Perfil Profissional
                      </p>
                      <h2
                        id="sobre-heading"
                        className="display-heading mt-1.5 text-2xl font-bold text-washi"
                      >
                        {ABOUT_DATA.heading}
                      </h2>
                      <p className="mt-1 text-sm text-ash">{ABOUT_DATA.role}</p>
                    </div>
                    <HankoSeal mark="肆" size="md" />
                  </div>

                  <dl className="mt-6 space-y-5">
                    {ABOUT_DATA.credentials.map((cred) => (
                      <div
                        key={cred.label}
                        className="border-l-2 border-slate-mist pl-4 transition-colors hover:border-ember"
                      >
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ash">
                          {cred.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-washi">
                          {cred.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-mist pt-6">
                    <a
                      href={SITE_CONFIG.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-slate-mist bg-sumi px-4 text-xs font-semibold uppercase tracking-[0.08em] text-washi transition-colors hover:border-ember hover:text-ember-bright"
                    >
                      <LinkedinLogo
                        size={16}
                        weight="regular"
                        aria-hidden="true"
                      />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={SITE_CONFIG.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-slate-mist bg-sumi px-4 text-xs font-semibold uppercase tracking-[0.08em] text-washi transition-colors hover:border-ember hover:text-ember-bright"
                    >
                      <GithubLogo
                        size={16}
                        weight="regular"
                        aria-hidden="true"
                      />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-bright">
                  Sobre Mim
                </p>
                <h3 className="display-heading mt-3 text-2xl font-bold text-washi sm:text-3xl">
                  Engenharia orientada a resultado mensurável
                </h3>

                <div className="mt-6 space-y-5 text-base leading-relaxed text-ash">
                  {ABOUT_DATA.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="max-w-[65ch]">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* How It Works — 4 Numbered Steps */}
                <div className="mt-12 border-t border-slate-mist pt-10">
                  <h4 className="display-heading text-sm font-bold text-washi">
                    Como funciona o processo
                  </h4>
                  <ol className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {PROCESS_STEPS.map((step) => (
                      <li key={step.number} className="space-y-1.5">
                        <span className="display-heading text-xs font-bold text-ember-bright">
                          {step.number} · {step.title}
                        </span>
                        <p className="text-sm leading-relaxed text-ash">
                          {step.description}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider variant="brush" />

        {/* 6. FAQ — 6 AEO-Optimized Standalone Q&As */}
        <FaqAccordion />

        {/* 7. Final Conversion CTA — Direct WhatsApp */}
        <section
          id="contato"
          aria-labelledby="contato-heading"
          className="border-t border-slate-mist bg-night py-20 md:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="woodblock-panel wagara-asanoha relative overflow-hidden p-8 sm:p-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="mb-4 flex items-center gap-3">
                    <HankoSeal mark="縁" size="sm" />
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-bright">
                      Contato Direto
                    </span>
                  </div>
                  <h2
                    id="contato-heading"
                    className="display-heading text-2xl font-bold text-washi sm:text-4xl"
                  >
                    Tem um gargalo para resolver ou uma vaga em aberto?
                  </h2>
                  <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-ash sm:text-base">
                    Me mande uma mensagem no WhatsApp explicando o que você
                    precisa — seja um site rápido, um aplicativo sob medida, uma
                    automação ou uma conversa técnica sobre oportunidades.
                  </p>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ember-cta slash-sweep inline-flex h-12 w-full items-center justify-center gap-2.5 px-6 text-xs font-bold uppercase tracking-[0.1em] lg:w-auto"
                  >
                    <WhatsappLogo
                      size={20}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span>Iniciar conversa no WhatsApp</span>
                  </a>
                  <CopyContactButton
                    value={SITE_CONFIG.email}
                    label="Copiar e-mail"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-mist bg-sumi py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <HankoSeal mark="RD" size="sm" />
            <div>
              <p className="display-heading text-sm font-bold text-washi">
                {SITE_CONFIG.brand}
              </p>
              <p className="text-xs text-ash">
                © {new Date().getFullYear()} {SITE_CONFIG.author}. Todos os
                direitos reservados.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-ash">
            <a
              href="#servicos"
              className="transition-colors hover:text-washi"
            >
              Serviços
            </a>
            <a
              href="#projetos"
              className="transition-colors hover:text-washi"
            >
              Projetos
            </a>
            <a href="#sobre" className="transition-colors hover:text-washi">
              Sobre
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ember-bright transition-colors hover:text-washi"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
