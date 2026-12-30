"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const MAXIMO = 8;
type Estado = { x: number; y: number; z: number };

/**
 * Zoom e arraste de um conteúdo que ocupa o quadro inteiro (inset 0).
 * O transform vai direto no elemento, sem renderizar a cada quadro; só a
 * escala vira estado, porque decide quando baixar a imagem grande.
 */
export function useZoom({ roda }: { roda: boolean }) {
  const quadro = useRef<HTMLDivElement>(null);
  const alvo = useRef<HTMLDivElement>(null);
  const e = useRef<Estado>({ x: 0, y: 0, z: 1 });
  const [escala, setEscala] = useState(1);

  const aplicar = useCallback((n: Estado, suave = false) => {
    const q = quadro.current;
    const a = alvo.current;
    if (!q || !a) return;
    const z = Math.min(MAXIMO, Math.max(1, n.z));
    const x = Math.min(0, Math.max(q.clientWidth * (1 - z), n.x));
    const y = Math.min(0, Math.max(q.clientHeight * (1 - z), n.y));
    e.current = { x, y, z };
    a.classList.toggle("suave", suave);
    a.style.transform = z === 1 ? "" : `translate3d(${x}px, ${y}px, 0) scale(${z})`;
    setEscala(z);
  }, []);

  /** Multiplica a escala mantendo parado o ponto (px, py) do quadro; sem ponto, usa o centro. */
  const ampliar = useCallback((fator: number, px?: number, py?: number, suave = true) => {
    const q = quadro.current;
    if (!q) return;
    const { x, y, z } = e.current;
    const nz = Math.min(MAXIMO, Math.max(1, z * fator));
    const cx = px ?? q.clientWidth / 2;
    const cy = py ?? q.clientHeight / 2;
    aplicar({ x: cx - ((cx - x) * nz) / z, y: cy - ((cy - y) * nz) / z, z: nz }, suave);
  }, [aplicar]);

  /** Centraliza um ponto do conteúdo, em fração do quadro. */
  const irPara = useCallback((fx: number, fy: number, z: number) => {
    const q = quadro.current;
    if (!q) return;
    aplicar({ x: q.clientWidth * (0.5 - fx * z), y: q.clientHeight * (0.5 - fy * z), z }, true);
  }, [aplicar]);

  const mover = useCallback((dx: number, dy: number, suave = true) => {
    const { x, y, z } = e.current;
    aplicar({ x: x + dx, y: y + dy, z }, suave);
  }, [aplicar]);

  const inteira = useCallback((suave = true) => aplicar({ x: 0, y: 0, z: 1 }, suave), [aplicar]);

  useEffect(() => {
    const q = quadro.current;
    if (!q) return;
    const dedos = new Map<number, { x: number; y: number }>();
    let distancia = 0;
    const local = (x: number, y: number) => {
      const r = q.getBoundingClientRect();
      return [x - r.left, y - r.top] as const;
    };
    const abertura = () => {
      const [a, b] = [...dedos.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };
    const desce = (ev: PointerEvent) => {
      if (ev.pointerType === "mouse" && ev.button !== 0) return;
      dedos.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (dedos.size === 2) distancia = abertura();
    };
    const move = (ev: PointerEvent) => {
      const p = dedos.get(ev.pointerId);
      if (!p) return;
      const dx = ev.clientX - p.x;
      const dy = ev.clientY - p.y;
      p.x = ev.clientX;
      p.y = ev.clientY;
      if (dedos.size === 2) {
        const d = abertura();
        const [a, b] = [...dedos.values()];
        const [cx, cy] = local((a.x + b.x) / 2, (a.y + b.y) / 2);
        if (distancia > 0) ampliar(d / distancia, cx, cy, false);
        distancia = d;
      } else if (e.current.z > 1) {
        // captura só depois que mexe, para o clique simples continuar sendo clique
        if (!q.hasPointerCapture(ev.pointerId)) q.setPointerCapture(ev.pointerId);
        mover(dx, dy, false);
      }
    };
    const sobe = (ev: PointerEvent) => dedos.delete(ev.pointerId);
    const girar = (ev: WheelEvent) => {
      if (!roda) return;
      ev.preventDefault();
      ev.stopPropagation();
      const [px, py] = local(ev.clientX, ev.clientY);
      ampliar(Math.exp(-ev.deltaY * 0.0018), px, py, false);
    };
    const duplo = (ev: MouseEvent) => {
      const [px, py] = local(ev.clientX, ev.clientY);
      if (e.current.z > 1.05) inteira();
      else ampliar(3, px, py);
    };
    const redimensionar = () => inteira(false);
    q.addEventListener("pointerdown", desce);
    q.addEventListener("pointermove", move);
    q.addEventListener("pointerup", sobe);
    q.addEventListener("pointercancel", sobe);
    q.addEventListener("pointerleave", sobe);
    q.addEventListener("wheel", girar, { passive: false });
    q.addEventListener("dblclick", duplo);
    window.addEventListener("resize", redimensionar);
    return () => {
      q.removeEventListener("pointerdown", desce);
      q.removeEventListener("pointermove", move);
      q.removeEventListener("pointerup", sobe);
      q.removeEventListener("pointercancel", sobe);
      q.removeEventListener("pointerleave", sobe);
      q.removeEventListener("wheel", girar);
      q.removeEventListener("dblclick", duplo);
      window.removeEventListener("resize", redimensionar);
    };
  }, [roda, ampliar, mover, inteira]);

  return { quadro, alvo, escala, ampliar, irPara, mover, inteira };
}
