"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { RECORTE } from "@/lib/pulse/dados";
import type { TextosPulse } from "@/lib/pulse/textos";

const PROPORCAO = (RECORTE.x1 - RECORTE.x0) / (RECORTE.y1 - RECORTE.y0);
/** no celular o quadro é mais estreito que a imagem; este é o object-position em x */
const ANCORA = 0.42;

/**
 * Planta e render do mesmo recorte do terreno, na mesma escala (20 px por metro).
 * Os dois usam object-fit: cover com a mesma âncora, então continuam alinhados
 * mesmo quando o quadro corta as laterais.
 */
export function Comparador({ t, locale }: { t: TextosPulse["comparador"]; locale: string }) {
  const quadro = useRef<HTMLDivElement>(null);
  const arrastando = useRef(false);
  const [pos, setPos] = useState(50);
  const [metros, setMetros] = useState(69);
  const [mexeu, setMexeu] = useState(false);

  const mudar = useCallback((v: number) => {
    const q = quadro.current;
    if (!q) return;
    const p = Math.min(100, Math.max(0, v));
    setPos(p);
    // parte do terreno visível no quadro, para a leitura em metros continuar certa
    const visivel = Math.min(1, q.clientWidth / q.clientHeight / PROPORCAO);
    const fracao = (1 - visivel) * ANCORA + (visivel * p) / 100;
    setMetros(RECORTE.x0 + fracao * (RECORTE.x1 - RECORTE.x0));
  }, []);

  // uma passada da linha quando a seção aparece, para mostrar que ela se move
  useEffect(() => {
    const q = quadro.current;
    if (!q) return;
    let raf = 0;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ver = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      ver.disconnect();
      if (reduzir) return mudar(50);
      const inicio = performance.now();
      const passo = (agora: number) => {
        if (arrastando.current) return;
        const k = Math.min(1, (agora - inicio) / 1600);
        mudar(94 - 44 * (1 - Math.pow(1 - k, 4)));
        if (k < 1) raf = requestAnimationFrame(passo);
      };
      raf = requestAnimationFrame(passo);
    }, { threshold: 0.45 });
    ver.observe(q);
    return () => {
      ver.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [mudar]);

  const doPonteiro = (ev: React.PointerEvent) => {
    const r = ev.currentTarget.getBoundingClientRect();
    mudar(((ev.clientX - r.left) / r.width) * 100);
  };
  const leitura = `${metros.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m`;

  return (
    <section id="implantacao" className="pl-comparador">
      <div className="cp-texto">
        <h2>{t.titulo}</h2>
        <p>{t.texto}</p>
        <p className="cp-instrucao">{t.instrucao}</p>
      </div>
      <div
        ref={quadro}
        className={`cp-quadro${mexeu ? " mexeu" : ""}`}
        style={{ "--pos": `${pos}%`, "--prop": PROPORCAO, "--ancora": `${ANCORA * 100}%` } as React.CSSProperties}
        onPointerDown={(ev) => {
          if (ev.pointerType === "mouse" && ev.button !== 0) return;
          arrastando.current = true;
          setMexeu(true);
          ev.currentTarget.setPointerCapture(ev.pointerId);
          doPonteiro(ev);
        }}
        onPointerMove={(ev) => arrastando.current && doPonteiro(ev)}
        onPointerUp={() => (arrastando.current = false)}
        onPointerCancel={() => (arrastando.current = false)}
      >
        <Image src="/images/pulse/comparar-3d.webp" alt={t.altRender} fill sizes="(max-width: 820px) 190vw, 76vw" draggable={false} />
        <div className="cp-planta">
          <Image src="/images/pulse/comparar-planta.webp" alt={t.altPlanta} fill sizes="(max-width: 820px) 190vw, 76vw" draggable={false} />
        </div>
        <span className="cp-lado cp-esq" aria-hidden>{t.planta}</span>
        <span className="cp-lado cp-dir" aria-hidden>{t.render}</span>
        <div
          className="cp-linha"
          role="slider"
          tabIndex={0}
          aria-label={t.rotulo}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={leitura}
          onKeyDown={(ev) => {
            const passo = { ArrowLeft: -2, ArrowRight: 2, ArrowDown: -2, ArrowUp: 2, PageDown: -10, PageUp: 10, Home: -100, End: 100 }[ev.key];
            if (!passo) return;
            ev.preventDefault();
            setMexeu(true);
            mudar(pos + passo);
          }}
        >
          <span aria-hidden>{leitura}</span>
        </div>
      </div>
    </section>
  );
}
