import type { Metadata } from "next";
import Link from "next/link";
import { CONTATO, SECOES_CARDAPIO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Cardápio | Sul da Ilha Surf Bar · Armação, Florianópolis",
  description:
    "Burguers artesanais, opções vegetarianas, camarão à milanesa, porções de peixe, pratos executivos, caipirinhas e drinks na Armação.",
};

export default function CardapioPage() {
  return (
    <div className="min-h-[100svh] bg-[#0A1418] text-[var(--ink)]">
      <header className="sticky top-0 z-40 border-b border-[var(--ink)]/12 bg-[#0A1418]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 md:px-8">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-2 font-titulo text-xl uppercase tracking-wide text-[var(--ink)] hover:text-[var(--accent)] sm:text-2xl"
          >
            <span aria-hidden="true" className="text-[var(--accent)]">
              ←
            </span>
            <span>Sul da Ilha</span>
          </Link>

          <a
            href={CONTATO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="cinema-pill min-h-9 px-4 text-[11px] transition-colors hover:bg-[var(--accent)] hover:text-[#0A1418]"
          >
            Consultar Preços
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-20 pt-12 sm:px-6 md:px-8 md:pt-16">
        <div className="cinema-eb text-xs">Armação · Florianópolis</div>
        <h1 className="mt-3 font-titulo text-5xl uppercase leading-none sm:text-6xl">
          Cardápio
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink)]/75 sm:text-base">
          Principais categorias e destaques da casa. Os valores e itens sazonais
          são confirmados diretamente no balcão ou pelo WhatsApp{" "}
          <a
            href={CONTATO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] underline underline-offset-4"
          >
            {CONTATO.whatsapp}
          </a>
          .
        </p>

        <nav
          aria-label="Atalhos de categorias"
          className="mt-8 flex flex-wrap gap-2 border-y border-[var(--ink)]/12 py-4"
        >
          {SECOES_CARDAPIO.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="rounded-full border border-[var(--ink)]/20 px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase text-[var(--ink)]/85 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {sec.titulo}
            </a>
          ))}
        </nav>

        <div className="mt-12 space-y-14">
          {SECOES_CARDAPIO.map((secao) => (
            <section key={secao.id} id={secao.id} className="scroll-mt-24">
              <h2 className="font-titulo text-3xl uppercase text-[var(--accent)] sm:text-4xl">
                {secao.titulo}
              </h2>
              <p className="mt-1 text-sm text-[var(--ink)]/65">
                {secao.subtitulo}
              </p>

              <ul className="mt-6 divide-y divide-[var(--ink)]/10 border-t border-[var(--ink)]/10">
                {secao.itens.map((item) => (
                  <li key={item.nome} className="py-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-titulo text-2xl text-[var(--ink)]">
                        {item.nome}
                      </h3>
                      {item.selo && (
                        <span className="rounded-full border border-[var(--accent)]/50 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                          {item.selo}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--ink)]/75">
                      {item.descricao}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
