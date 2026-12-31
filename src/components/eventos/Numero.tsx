"use client";

import { useEffect, useRef } from "react";

/** Conta até o valor quando entra na tela. O texto final já vem no HTML e é o que o leitor de tela lê. */
export function Numero({ valor }: { valor: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const partes = valor.match(/^(\D*)([\d.,]+)(.*)$/);
    if (!el || !partes || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, antes, numero, depois] = partes;
    const separador = numero.match(/[.,]/)?.[0] ?? "";
    const fim = Number(numero.replace(/[.,]/g, ""));
    const escrever = (n: number) => {
      const s = separador ? String(n).replace(/\B(?=(\d{3})+$)/g, separador) : String(n);
      el.textContent = antes + s + depois;
    };
    let quadro = 0;
    const ver = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      ver.disconnect();
      const inicio = performance.now();
      const passo = (agora: number) => {
        const p = Math.min(1, (agora - inicio) / 1100);
        escrever(Math.round(fim * (1 - (1 - p) ** 4)));
        if (p < 1) quadro = requestAnimationFrame(passo);
      };
      quadro = requestAnimationFrame(passo);
    }, { threshold: 0.6 });
    ver.observe(el);
    return () => {
      ver.disconnect();
      cancelAnimationFrame(quadro);
      el.textContent = valor;
    };
  }, [valor]);

  return (
    <>
      <span className="sr-only">{valor}</span>
      <span ref={ref} aria-hidden className="ev-conta">{valor}</span>
    </>
  );
}
