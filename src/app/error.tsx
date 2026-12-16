"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-sumi px-4">
      <div className="woodblock-panel max-w-md p-8 text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ember-bright">
          Instabilidade Temporária
        </p>
        <h1 className="display-heading mt-3 text-2xl font-bold text-washi">
          Não foi possível carregar esta seção
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ash">
          Ocorreu um erro inesperado ao renderizar o conteúdo. Você pode tentar
          recarregar a página agora.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="ember-cta mt-6 inline-flex h-11 items-center justify-center px-5 text-xs font-bold uppercase tracking-[0.1em]"
        >
          Tentar novamente
        </button>
      </div>
    </main>
  );
}
