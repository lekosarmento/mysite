"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Minus, Plus, X, ArrowLeft, ArrowRight } from "lucide-react";
import type { TextosPulse } from "@/lib/pulse/textos";
import { useZoom } from "./useZoom";

export type ItemVisor = { src: string; largura: number; altura: number; alt: string; titulo: string; papel?: boolean };

/**
 * Tela cheia para as pranchas e os renders. <dialog> nativo: prende o foco,
 * fecha no Esc e devolve o foco a quem abriu.
 */
export function Visor({ itens, inicio, t, aoFechar }: { itens: ItemVisor[]; inicio: number; t: TextosPulse["visor"]; aoFechar: (i: number) => void }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(inicio);
  const { quadro, alvo, escala, ampliar, mover, inteira } = useZoom({ roda: true });
  const [detalhe, setDetalhe] = useState(false);
  const item = itens[i];

  // a imagem em resolução cheia só é pedida depois do primeiro zoom
  if (escala > 1.2 && !detalhe) setDetalhe(true);

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (!d.open) d.showModal();
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = antes;
    };
  }, []);

  const trocar = useCallback((passo: number) => {
    inteira(false);
    setDetalhe(false);
    setI((v) => (v + passo + itens.length) % itens.length);
  }, [inteira, itens.length]);

  const tecla = (ev: React.KeyboardEvent) => {
    const passos: Record<string, () => void> = {
      ArrowLeft: () => (escala > 1 ? mover(120, 0) : trocar(-1)),
      ArrowRight: () => (escala > 1 ? mover(-120, 0) : trocar(1)),
      ArrowUp: () => mover(0, 120),
      ArrowDown: () => mover(0, -120),
      "+": () => ampliar(1.5),
      "=": () => ampliar(1.5),
      "-": () => ampliar(1 / 1.5),
      "0": () => inteira(),
    };
    const acao = passos[ev.key];
    if (!acao || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    ev.preventDefault();
    acao();
  };

  return (
    <dialog ref={dialogo} className="visor" aria-label={item.titulo} data-lenis-prevent onKeyDown={tecla} onClose={() => aoFechar(i)}>
      <div className="visor-topo">
        <p aria-live="polite">
          {item.titulo} <span>{i + 1}/{itens.length}</span>
        </p>
        <button type="button" onClick={() => dialogo.current?.close()} aria-label={t.fechar}>
          <X size={20} aria-hidden />
        </button>
      </div>
      <div ref={quadro} className={`visor-quadro${escala > 1 ? " ampliado" : ""}`}>
        <div ref={alvo} className={`visor-alvo${item.papel ? " papel" : ""}`}>
          <div className="visor-folha" style={{ "--prop": item.largura / item.altura } as React.CSSProperties}>
            <Image key={item.src} src={item.src} alt={item.alt} fill sizes="100vw" draggable={false} loading="eager" />
            {detalhe && <Image key={`${item.src}-cheia`} src={item.src} alt="" fill sizes="100vw" unoptimized draggable={false} loading="eager" />}
          </div>
        </div>
      </div>
      <div className="visor-base">
        <div>
          <button type="button" onClick={() => trocar(-1)} aria-label={t.anterior}><ArrowLeft size={20} aria-hidden /></button>
          <button type="button" onClick={() => trocar(1)} aria-label={t.proxima}><ArrowRight size={20} aria-hidden /></button>
        </div>
        <p className="visor-ajuda"><span className="so-mouse">{t.ajuda}</span><span className="so-toque">{t.ajudaToque}</span></p>
        <div>
          <button type="button" onClick={() => ampliar(1 / 1.6)} aria-label={t.menos} disabled={escala <= 1}><Minus size={20} aria-hidden /></button>
          <button type="button" onClick={() => ampliar(1.6)} aria-label={t.mais}><Plus size={20} aria-hidden /></button>
        </div>
      </div>
    </dialog>
  );
}
