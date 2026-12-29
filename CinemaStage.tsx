"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ANATOMIA_BURGER, CONTATO, LINEUP_TAGS } from "@/lib/data";

const BG_RGB: [number, number, number] = [10, 20, 24]; // #0A1418

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const seg = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const eio = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eo3 = (t: number) => 1 - Math.pow(1 - t, 3);
const ss = (t: number) => t * t * (3 - 2 * t);

function carregarImagem(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
  });
}

function feather(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  x: number,
  y: number,
  w: number,
  h: number,
  f: number,
) {
  const bg = (a: number) =>
    `rgba(${BG_RGB[0]},${BG_RGB[1]},${BG_RGB[2]},${a})`;

  const grads: [number, number, number, number, number, number, number, number][] = [
    [x, y + h, x, y + h - f, 0, y + h - f, W, H - (y + h - f)],
    [x, y, x + f, y, 0, 0, x + f, H],
    [x + w, y, x + w - f, y, x + w - f, 0, W, H],
    [x, y, x, y + f, 0, 0, W, y + f],
  ];

  for (const [x0, y0, x1, y1, rx, ry, rw, rh] of grads) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, bg(1));
    g.addColorStop(1, bg(0));
    ctx.fillStyle = g;
    ctx.fillRect(rx, ry, rw, rh);
  }

  ctx.fillStyle = bg(1);
  if (y + h < H) ctx.fillRect(0, y + h, W, H - y - h);
  if (y > 0) ctx.fillRect(0, 0, W, y);
  if (x > 0) ctx.fillRect(0, 0, x, H);
  if (x + w < W) ctx.fillRect(x + w, 0, W - x - w, H);
}

export function CinemaStage() {
  const storyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const plateRef = useRef<HTMLImageElement>(null);

  const s1aRef = useRef<HTMLDivElement>(null);
  const s1bRef = useRef<HTMLDivElement>(null);
  const s2tRef = useRef<HTMLDivElement>(null);
  const s3tRef = useRef<HTMLDivElement>(null);
  const dashRef = useRef<HTMLDivElement>(null);
  const arrLRef = useRef<HTMLButtonElement>(null);
  const arrRRef = useRef<HTMLButtonElement>(null);
  const labsRef = useRef<(HTMLDivElement | null)[]>([]);
  const tagsRef = useRef<(HTMLDivElement | null)[]>([]);

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const story = storyRef.current;
    const stage = stageRef.current;
    const cv = canvasRef.current;
    const plate = plateRef.current;
    if (!story || !stage || !cv || !plate) return;

    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = window.innerWidth;
    let H = stage.clientHeight || window.innerHeight;
    let U = 1;
    let MOB = false;
    let DPR = 1;

    let heroImg: HTMLImageElement | null = null;
    let explodedImg: HTMLImageElement | null = null;
    let rafId = 0;

    const layout = () => {
      W = window.innerWidth;
      H = stage.clientHeight || window.innerHeight;
      MOB = W <= 820;
      U = MOB ? 1 : Math.min(W / 1440, H / 810);
      document.documentElement.style.setProperty("--u", `${U}px`);
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * DPR);
      cv.height = Math.round(H * DPR);
      story.style.height = `${H + H * (MOB ? 3.8 : 4.6)}px`;
    };

    const frameRect = (k2: number) => {
      if (MOB) {
        const fw = Math.min(W * 1.18, H * 1.05);
        const fh = (fw * 9) / 16;
        const cx = lerp(W * 0.5, W * 0.30, k2);
        const cy = lerp(H * 0.52, H * 0.54, k2);
        return { x: cx - fw * 0.5, y: cy - fh * 0.5, w: fw };
      }
      const fw = lerp(1280, 1340, k2) * U;
      const top = H / 2 + lerp(-370, -378, k2) * U;
      return {
        x: W / 2 + lerp(0, -18, k2) * U - fw * 0.5,
        y: top,
        w: fw,
      };
    };

    const plateRect = () => {
      if (MOB) {
        const pw = W * 0.96;
        const ph = (pw * 9) / 16;
        const top = Math.max(
          250,
          (s3tRef.current?.offsetTop ?? 84) +
            (s3tRef.current?.offsetHeight ?? 150) +
            16,
        );
        const bot = H - 64;
        const availH = Math.max(ph * 0.65, bot - top);
        const fitW = Math.min(pw, (availH * 16) / 9);
        const fitH = (fitW * 9) / 16;
        return {
          x: (W - fitW) / 2,
          y: top + (bot - top - fitH) * 0.4,
          w: fitW,
        };
      }
      const maxPw = Math.min(W * 0.96, 1380 * U);
      const maxPh = (maxPw * 9) / 16;
      const bottomSafe = H - 54 * U;
      const desiredY = H / 2 - 220 * U;
      const y = Math.min(desiredY, bottomSafe - maxPh);
      return { x: W / 2 - maxPw / 2, y: Math.max(H * 0.24, y), w: maxPw };
    };

    const setO = (el: HTMLElement | null, o: number, y = 0) => {
      if (!el) return;
      el.style.opacity = o.toFixed(3);
      // Usa transform em vez de translate para NÃO sobrescrever as classes
      // translate-x/translate-y do Tailwind v4.
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      el.style.visibility = o > 0.005 ? "visible" : "hidden";
    };

    const render = () => {
      const maxScroll = Math.max(1, H * (MOB ? 3.8 : 4.6));
      const rect = story.getBoundingClientRect();
      const scrolled = clamp(-rect.top, 0, maxScroll);
      const s = RM ? 0 : scrolled / maxScroll;

      // Transições contínuas dos 3 atos (sem vazio no meio do scroll):
      // 0.00–0.16: Ato 1 (Burger fechado + entrada)
      // 0.16–0.56: Ato 2 (Explosão em camadas + leader lines)
      // 0.56–1.00: Ato 3 (Máscara radial e pouso sobre PLATE com os clássicos)
      const k2 = eio(seg(s, 0.04, 0.18));
      const explodeMix = ss(seg(s, 0.13, 0.25));
      const land = eio(seg(s, 0.54, 0.74));
      const plO = ss(seg(s, 0.56, 0.72));

      let r = frameRect(k2);
      const pr = plateRect();
      const ph = (pr.w * 9) / 16;

      let mask = 0;
      if (land > 0) {
        const fh = (r.w * 9) / 16;
        const hx = r.x + 0.5 * r.w;
        const hy = r.y + 0.52 * fh;
        const scaleTarget = (0.19 * pr.w) / (0.34 * r.w);
        const tx = pr.x + 0.13 * pr.w;
        const ty = pr.y + 0.68 * ph;
        const kk = lerp(1, scaleTarget, land);
        const nx = lerp(hx, tx, land);
        const ny = lerp(hy, ty, land);
        r = { x: nx - 0.5 * r.w * kk, y: ny - 0.52 * fh * kk, w: r.w * kk };
        mask = clamp(land * 2.4);
      }

      // Desenha no canvas com feather ou máscara radial de pouso
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);

      if (!mask) {
        ctx.fillStyle = "#0A1418";
        ctx.fillRect(0, 0, W, H);
      }

      const h = (r.w * 9) / 16;
      const zoom = 1 + 0.04 * ss(seg(s, 0, 0.18)) - 0.04 * ss(seg(s, 0.36, 0.54));
      const drawW = r.w * zoom;
      const drawH = h * zoom;
      const drawX = r.x - (drawW - r.w) / 2;
      const drawY = r.y - (drawH - h) / 2;

      if (heroImg && explodeMix < 0.999) {
        ctx.globalAlpha = 1 - explodeMix;
        ctx.drawImage(heroImg, drawX, drawY, drawW, drawH);
      }
      if (explodedImg && explodeMix > 0.001) {
        ctx.globalAlpha = explodeMix;
        ctx.drawImage(explodedImg, drawX, drawY, drawW, drawH);
      }
      ctx.globalAlpha = 1;

      if (mask > 0) {
        ctx.globalCompositeOperation = "destination-in";
        const cx = r.x + 0.5 * r.w;
        const cy = r.y + 0.52 * h;
        const rx = 0.22 * r.w;
        const ry = 0.36 * h;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx * lerp(2.8, 0.95, mask));
        g.addColorStop(0, "#000");
        g.addColorStop(0.75, "#000");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(-W * 3, -H * 6, W * 6, H * 12);
        ctx.restore();
        ctx.globalCompositeOperation = "source-over";
      } else {
        feather(ctx, W, H, r.x, r.y, r.w, h, Math.max(44, r.w * 0.065));
      }

      // Fade do PLATE final
      plate.style.left = `${pr.x}px`;
      plate.style.top = `${pr.y}px`;
      plate.style.width = `${pr.w}px`;
      plate.style.height = `${ph}px`;
      plate.style.opacity = plO.toFixed(3);

      // Ato 1 UI
      const o1 = RM ? 1 : 1 - ss(seg(s, 0.04, 0.13));
      setO(s1aRef.current, o1, -seg(s, 0, 0.14) * 48 * (MOB ? 0.5 : U));
      setO(s1bRef.current, o1, -seg(s, 0, 0.14) * 48 * (MOB ? 0.5 : U));

      // Ato 2 Título
      const i2 = ss(seg(s, 0.12, 0.22));
      const out2 = seg(s, 0.50, 0.60);
      setO(
        s2tRef.current,
        RM ? 0 : i2 * (1 - ss(out2)),
        (1 - eo3(seg(s, 0.12, 0.24))) * 24 * U - eio(out2) * H * 0.16,
      );

      // Ato 2 Leader lines + rótulos
      const rf = frameRect(1);
      const fh = (rf.w * 9) / 16;
      labsRef.current.forEach((el, i) => {
        if (!el) return;
        const item = ANATOMIA_BURGER[i];
        const li = ss(seg(s, 0.24 + i * 0.018, 0.30 + i * 0.018));
        const lo = 1 - ss(seg(s, 0.49, 0.54));
        const x0 = MOB ? W * 0.47 : W / 2 + item.dx * U;
        const x1 = MOB ? W * 0.55 : W / 2 + 252 * U;
        const y = MOB ? rf.y + item.yPct * fh : H / 2 + item.dy * U;
        const line = el.querySelector("b");
        if (line) {
          line.style.width = `${Math.max(10, x1 - x0) * lerp(0.2, 1, eo3(li))}px`;
        }
        el.style.transform = `translate3d(${x0.toFixed(1)}px, ${(y - el.offsetHeight / 2).toFixed(1)}px, 0)`;
        el.style.opacity = (RM ? 0 : li * lo).toFixed(3);
      });

      const ao = RM ? 0 : ss(seg(s, 0.18, 0.26)) * (1 - ss(seg(s, 0.50, 0.58)));
      if (arrLRef.current) arrLRef.current.style.opacity = ao.toFixed(3);
      if (arrRRef.current) arrRRef.current.style.opacity = ao.toFixed(3);

      // Traços indicadores (Ato 1 / Ato 2 / Ato 3)
      const di = s < 0.13 ? 0 : s < 0.56 ? 1 : 2;
      if (dashRef.current) {
        Array.from(dashRef.current.children).forEach((child, i) => {
          child.classList.toggle("bg-[var(--accent)]", i === di);
          child.classList.toggle("opacity-100", i === di);
          child.classList.toggle("bg-[var(--ink)]", i !== di);
          child.classList.toggle("opacity-45", i !== di);
        });
        dashRef.current.style.opacity = (1 - ss(seg(s, 0.90, 0.98))).toFixed(3);
      }

      // Ato 3 Headline + tags verticais sobre o PLATE
      const i3 = seg(s, 0.62, 0.74);
      setO(s3tRef.current, RM ? 0 : ss(i3), (1 - eo3(i3)) * 24 * U);
      tagsRef.current.forEach((el, i) => {
        if (!el) return;
        const tag = LINEUP_TAGS[i];
        const ti = ss(seg(s, 0.68 + i * 0.016, 0.76 + i * 0.016));
        const x = pr.x + tag.x * pr.w;
        const ly = pr.y + tag.ly * ph;
        const tick = MOB ? 10 : 18 * U;
        const line = el.querySelector("b");
        if (line) line.style.height = `${tick}px`;
        const halfW = el.offsetWidth / 2;
        const clampedX = clamp(x, halfW + 8, W - halfW - 8);
        el.style.transform = `translate3d(${(clampedX - halfW).toFixed(1)}px, ${(ly - el.offsetHeight + (1 - eo3(ti)) * 10).toFixed(1)}px, 0)`;
        el.style.opacity = (RM ? 0 : ti).toFixed(3);
      });

      rafId = requestAnimationFrame(render);
    };

    const onResize = () => layout();
    window.addEventListener("resize", onResize);
    layout();

    Promise.all([
      carregarImagem("/assets/hero-burger.jpg"),
      carregarImagem("/assets/hero-exploded.jpg"),
    ]).then(([h, e]) => {
      heroImg = h;
      explodedImg = e;
    });

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const irParaAto = (frac: number) => {
    const story = storyRef.current;
    if (!story) return;
    const MOB = window.innerWidth <= 820;
    const H = stageRef.current?.clientHeight || window.innerHeight;
    const target = H * (MOB ? 3.8 : 4.6) * frac;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: { duration?: number }) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.1 });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Navegação fixa minimalista */}
      <header className="cinema-nav justify-between gap-3">
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          className="flex h-[20px] w-[26px] shrink-0 cursor-pointer flex-col justify-between border-0 bg-transparent p-0 md:hidden"
        >
          <i className="block h-[2px] w-full rounded bg-[var(--ink)]" />
          <i className="block h-[2px] w-full rounded bg-[var(--ink)]" />
          <i className="block h-[2px] w-full rounded bg-[var(--ink)]" />
        </button>

        <Link
          href="/"
          className="truncate text-center font-titulo text-[15px] uppercase tracking-[0.04em] text-[var(--ink)] md:hidden"
        >
          Sul da Ilha <span className="text-[var(--accent)]">Surf Bar</span>
        </Link>

        <Link
          href="/"
          className="hidden shrink-0 whitespace-nowrap font-titulo text-[calc(26*var(--u))] uppercase tracking-[0.04em] text-[var(--ink)] md:inline-block"
        >
          Sul da Ilha <span className="text-[var(--accent)]">Surf Bar</span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="ml-auto hidden items-center gap-[calc(28*var(--u))] text-[calc(12.5*var(--u))] font-semibold tracking-[0.14em] uppercase md:flex"
        >
          <button
            type="button"
            onClick={() => irParaAto(0.36)}
            className="cursor-pointer border-0 bg-transparent uppercase text-[var(--ink)] transition-opacity hover:opacity-75"
          >
            O Burger
          </button>
          <Link
            href="/cardapio"
            className="transition-opacity hover:opacity-75"
          >
            Cardápio
          </Link>
          <a href="#visita" className="transition-opacity hover:opacity-75">
            Endereço
          </a>
          <Link
            href="/cardapio"
            className="cinema-pill h-[calc(38*var(--u))] px-[calc(18*var(--u))] text-[calc(12*var(--u))]"
          >
            Ver Cardápio
          </Link>
        </nav>

        <Link
          href="/cardapio"
          className="cinema-pill h-[32px] shrink-0 px-3 text-[10px] md:hidden"
        >
          Cardápio
        </Link>
      </header>

      {/* Drawer mobile */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0A1418]/98 px-6 py-8 md:hidden">
          <div className="flex items-center justify-between">
            <span className="font-titulo text-xl uppercase tracking-wider text-[var(--ink)]">
              Sul da Ilha <span className="text-[var(--accent)]">Surf Bar</span>
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold tracking-widest text-[var(--accent)] uppercase"
            >
              Fechar
            </button>
          </div>
          <nav className="flex flex-col gap-6 font-titulo text-3xl uppercase">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                irParaAto(0.36);
              }}
              className="text-left uppercase text-[var(--ink)]"
            >
              O Burger
            </button>
            <Link
              href="/cardapio"
              onClick={() => setMenuOpen(false)}
              className="text-[var(--ink)]"
            >
              Cardápio Completo
            </Link>
            <a
              href="#visita"
              onClick={() => setMenuOpen(false)}
              className="text-[var(--ink)]"
            >
              Endereço & Horário
            </a>
          </nav>
          <a
            href={CONTATO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="cinema-pill cinema-pill-fill h-12 text-xs"
          >
            WhatsApp · {CONTATO.whatsapp}
          </a>
        </div>
      )}

      {/* Palco Sticky Cinematográfico em 3 Atos */}
      <section ref={storyRef} id="story" className="relative bg-[#0A1418]">
        <div
          ref={stageRef}
          id="stage"
          className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#0A1418]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={plateRef}
            src="/assets/plate-lineup.jpg"
            alt="Seleção Sul da Ilha Surf Bar: burger artesanal, camarão à milanesa, burger veggie, porção de peixe e caipirinha"
            className="plate-feather pointer-events-none absolute left-0 top-0 object-cover opacity-0 will-change-opacity"
          />

          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

          {/* ATO 1 */}
          <div className="pointer-events-none absolute inset-0">
            <div
              ref={s1aRef}
              className="cinema-reveal absolute left-[22px] top-[86px] md:left-1/2 md:top-1/2 md:-translate-x-[calc(638*var(--u))] md:-translate-y-[calc(175*var(--u))]"
            >
              <div className="cinema-eb">Armação · Pós-Praia</div>
              <h1 className="cinema-h mt-[10px] md:mt-[calc(22*var(--u))]">
                Feito na chapa,
                <br />
                servido perto
                <br />
                do mar.
              </h1>
              <Link
                href="/cardapio"
                className="cinema-pill pointer-events-auto mt-[calc(24*var(--u))] hidden h-[calc(52*var(--u))] gap-[calc(14*var(--u))] px-[calc(28*var(--u))] text-[calc(14.5*var(--u))] transition-colors hover:bg-[var(--accent)] hover:text-[#0A1418] md:inline-flex"
              >
                Ver Cardápio
                <svg
                  className="h-[calc(12*var(--u))] w-[calc(20*var(--u))]"
                  viewBox="0 0 22 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M0 6h20M15 1l5 5-5 5" />
                </svg>
              </Link>
            </div>

            <div
              ref={s1bRef}
              className="cinema-reveal absolute bottom-[64px] left-[22px] md:bottom-auto md:left-1/2 md:top-1/2 md:translate-x-[calc(280*var(--u))] md:-translate-y-[calc(130*var(--u))]"
            >
              <h2 className="cinema-h hidden md:block">
                Noite
                <br />
                de ilha.
              </h2>
              <p className="cinema-p max-w-[310px] md:mt-[calc(18*var(--u))] md:w-[calc(340*var(--u))] md:max-w-none">
                Burguers artesanais, camarão à milanesa, porções de peixe e
                caipirinhas geladas na Av. Antônio Borges dos Santos.
              </p>
              <Link
                href="/cardapio"
                className="cinema-pill cinema-pill-fill pointer-events-auto mt-4 inline-flex h-[42px] gap-3 px-5 text-[11px] md:hidden"
              >
                Ver Cardápio →
              </Link>
            </div>
          </div>

          {/* ATO 2 — Anatomia do Burger */}
          <div className="pointer-events-none absolute inset-0">
            <div
              ref={s2tRef}
              className="absolute left-1/2 top-[84px] w-full -translate-x-1/2 px-4 text-center opacity-0 md:top-1/2 md:-translate-y-[calc(336*var(--u))]"
            >
              <div className="cinema-eb">Ato 2 — Na Chapa</div>
              <h2 className="cinema-h mt-[8px] md:mt-[calc(18*var(--u))]">
                Sabor em cada camada.
              </h2>
            </div>

            {ANATOMIA_BURGER.map((item, i) => (
              <div
                key={item.label}
                ref={(el) => {
                  labsRef.current[i] = el;
                }}
                className="absolute left-0 top-0 flex items-center whitespace-nowrap font-sans text-[10.5px] font-semibold tracking-[0.15em] opacity-0 md:text-[calc(16.5*var(--u))]"
              >
                <b className="mr-2 block h-[1.5px] bg-[var(--ink)] opacity-90 md:mr-[calc(12*var(--u))]" />
                <span>{item.label}</span>
              </div>
            ))}

            <button
              ref={arrLRef}
              type="button"
              onClick={() => irParaAto(0)}
              aria-label="Voltar ao início"
              className="pointer-events-auto absolute left-[calc(28*var(--u))] top-1/2 hidden h-[calc(40*var(--u))] w-[calc(22*var(--u))] -translate-y-1/2 cursor-pointer border-0 bg-transparent text-[var(--ink)] opacity-0 md:block"
            >
              <svg viewBox="0 0 26 44" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M24 2L3 22l21 20" />
              </svg>
            </button>
            <button
              ref={arrRRef}
              type="button"
              onClick={() => irParaAto(0.88)}
              aria-label="Ver seleção completa"
              className="pointer-events-auto absolute right-[calc(28*var(--u))] top-1/2 hidden h-[calc(40*var(--u))] w-[calc(22*var(--u))] -translate-y-1/2 cursor-pointer border-0 bg-transparent text-[var(--ink)] opacity-0 md:block"
            >
              <svg viewBox="0 0 26 44" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 2l21 20L2 42" />
              </svg>
            </button>
          </div>

          {/* ATO 3 — Mesa / Lineup */}
          <div className="pointer-events-none absolute inset-0">
            <div
              ref={s3tRef}
              className="absolute left-[22px] right-[22px] top-[80px] opacity-0 md:left-1/2 md:right-auto md:top-[calc(88*var(--u))] md:w-[calc(1260*var(--u))] md:-translate-x-1/2"
            >
              <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="cinema-h">
                    Da praia direto
                    <br />
                    pra mesa.
                  </h2>
                  <p className="mt-1 font-titulo text-[18px] italic text-[var(--ink)]/85 md:mt-[calc(4*var(--u))] md:text-[calc(26*var(--u))]">
                    Os clássicos do Sul da Ilha.
                  </p>
                </div>
                <Link
                  href="/cardapio"
                  className="cinema-pill cinema-pill-fill pointer-events-auto inline-flex h-[42px] gap-3 px-5 text-[11px] md:h-[calc(50*var(--u))] md:px-[calc(28*var(--u))] md:text-[calc(14*var(--u))]"
                >
                  Abrir Cardápio Completo →
                </Link>
              </div>
            </div>

            {LINEUP_TAGS.map((tag, i) => (
              <div
                key={tag.label}
                ref={(el) => {
                  tagsRef.current[i] = el;
                }}
                className="absolute left-0 top-0 flex flex-col items-center whitespace-nowrap font-sans text-[9.5px] font-semibold tracking-[0.14em] opacity-0 md:text-[calc(15*var(--u))]"
              >
                <span>{tag.label}</span>
                <b className="mt-[6px] block w-[1.5px] bg-[var(--ink)] md:mt-[calc(8*var(--u))]" />
              </div>
            ))}
          </div>

          {/* Indicador de progresso em 3 traços */}
          <div
            ref={dashRef}
            className="pointer-events-none absolute bottom-[22px] left-1/2 flex -translate-x-1/2 gap-3 md:bottom-[calc(36*var(--u))] md:gap-[calc(14*var(--u))]"
          >
            <i className="block h-[2.5px] w-7 bg-[var(--accent)] opacity-100 md:w-[calc(42*var(--u))]" />
            <i className="block h-[2.5px] w-7 bg-[var(--ink)] opacity-45 md:w-[calc(42*var(--u))]" />
            <i className="block h-[2.5px] w-7 bg-[var(--ink)] opacity-45 md:w-[calc(42*var(--u))]" />
          </div>
        </div>
      </section>

      {/* Botão flutuante WhatsApp */}
      <a
        href={CONTATO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="fixed bottom-4 right-4 z-40 grid h-[52px] w-[52px] place-items-center rounded-full bg-[var(--accent)] text-[#0A1418] shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 md:bottom-[calc(28*var(--u))] md:right-[calc(28*var(--u))] md:h-[calc(62*var(--u))] md:w-[calc(62*var(--u))]"
      >
        <svg className="h-[46%] w-[46%]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
          <path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z" />
        </svg>
      </a>
    </>
  );
}
