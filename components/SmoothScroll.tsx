"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useGSAP(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.085,
      anchors: true,
    });
    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    const quadro = (tempo: number) => lenis.raf(tempo * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(quadro);
    gsap.ticker.lagSmoothing(0);

    const atualizar = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(atualizar);
    window.addEventListener("load", atualizar);

    return () => {
      window.removeEventListener("load", atualizar);
      gsap.ticker.remove(quadro);
      gsap.ticker.lagSmoothing(500, 33);
      lenisRef.current = null;
      lenis.destroy();
    };
  });

  useEffect(() => {
    if (!window.location.hash) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
