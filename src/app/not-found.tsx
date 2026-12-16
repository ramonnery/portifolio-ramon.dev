import Link from "next/link";
import { HankoSeal } from "@/components/HankoSeal";

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-sumi px-4">
      <div className="woodblock-panel max-w-md p-8">
        <div className="flex items-center gap-3">
          <HankoSeal mark="404" size="sm" />
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ember-bright">
            Página não encontrada
          </span>
        </div>
        <h1 className="display-heading mt-4 text-2xl font-bold text-washi">
          Este caminho não existe no pergaminho
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ash">
          O endereço acessado foi movido ou não existe. Volte para a página
          principal do ramon.dev para ver serviços e projetos.
        </p>
        <Link
          href="/"
          className="ember-cta mt-6 inline-flex h-11 items-center justify-center px-5 text-xs font-bold uppercase tracking-[0.1em]"
        >
          Voltar ao ramon.dev
        </Link>
      </div>
    </main>
  );
}
