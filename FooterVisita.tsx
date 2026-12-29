import Link from "next/link";
import { CONTATO } from "@/lib/data";

export function FooterVisita() {
  return (
    <footer
      id="visita"
      className="relative border-t border-[var(--ink)]/12 bg-[#071014] px-5 pb-24 pt-16 text-[var(--ink)] md:px-12 md:pb-24 md:pt-24 lg:pb-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="cinema-eb text-xs md:text-sm">Onde Encontrar</div>
        <h2 className="mt-3 font-titulo text-4xl uppercase leading-none sm:text-5xl md:text-6xl">
          Te esperamos na <span className="text-[var(--accent)]">Armação</span>.
        </h2>

        <div className="mt-12 grid gap-10 border-t border-[var(--ink)]/12 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
              Endereço
            </p>
            <p className="mt-3 font-titulo text-xl leading-snug">
              {CONTATO.enderecoLinha1}
              <br />
              {CONTATO.enderecoLinha2}
            </p>
            <p className="mt-2 text-sm text-[var(--ink)]/70">{CONTATO.enderecoLinha3}</p>
            <p className="mt-1 text-xs text-[var(--ink)]/55">{CONTATO.referencia}</p>
            <a
              href={CONTATO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block border-b border-[var(--accent)] pb-0.5 text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase"
            >
              Abrir no Mapa →
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
              Horário
            </p>
            <p className="mt-3 font-titulo text-xl leading-snug">{CONTATO.horario}</p>
            <p className="mt-2 text-sm text-[var(--ink)]/65">{CONTATO.notaHorario}</p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
              Contato & Redes
            </p>
            <div className="mt-3 flex flex-col gap-2.5">
              <a
                href={CONTATO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-titulo text-xl hover:text-[var(--accent)]"
              >
                WhatsApp · {CONTATO.whatsapp}
              </a>
              <a
                href={CONTATO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[var(--ink)]/80 hover:text-[var(--accent)]"
              >
                Instagram · {CONTATO.instagram}
              </a>
              <Link
                href="/cardapio"
                className="mt-2 inline-flex w-fit items-center justify-center rounded-full border border-[var(--accent)] px-5 py-2 text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase transition-colors hover:bg-[var(--accent)] hover:text-[#0A1418]"
              >
                Ver Cardápio
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[var(--ink)]/10 pt-6 text-xs text-[var(--ink)]/50 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {CONTATO.nome} · {CONTATO.subtitulo}</span>
          <span>Imagens ilustrativas geradas para apresentação visual.</span>
        </div>
      </div>
    </footer>
  );
}
