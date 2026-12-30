"use client";

import { useEffect, useRef } from "react";
import { APOIOS, MUROS, PALCO, PISTA, TERRENO, VIP } from "@/lib/pulse/dados";
import type { TextosPulse } from "@/lib/pulse/textos";

const { largura: L, profundidade: P } = TERRENO;
const DURACAO = 3200;
const suavizar = (t: number) => 1 - Math.pow(1 - t, 3);

/** As 5.000 posições da planta, entrando pelas catracas e indo cada uma para o seu lugar. */
function Publico() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const tela = ref.current;
    const ctx = tela?.getContext("2d");
    if (!tela || !ctx) return;
    let vivo = true;
    let raf = 0;
    let pontos: Uint16Array | null = null;
    let progresso = 0;

    const desenhar = () => {
      if (!pontos) return;
      const w = tela.clientWidth;
      const h = tela.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (tela.width !== Math.round(w * dpr)) {
        tela.width = Math.round(w * dpr);
        tela.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(tela).color;
      const e = w / L;
      const r = Math.max(0.55, 0.2 * e);
      ctx.beginPath();
      const n = pontos.length / 2;
      for (let i = 0; i < n; i++) {
        const x = pontos[i * 2] / 400;
        const y = pontos[i * 2 + 1] / 400;
        // quem fica mais perto do palco entra primeiro
        const atraso = ((x - 47) / 53) * 0.5 + ((i * 37) % 100) / 1000;
        const t = Math.min(1, Math.max(0, (progresso - atraso) / 0.4));
        if (t === 0) continue;
        const k = suavizar(t);
        const y0 = 45 + ((i * 53) % 110) / 10;
        const px = 138 + (x - 138) * k;
        const py = y0 + (y - y0) * Math.pow(k, 1.6);
        ctx.moveTo(px * e + r, h - py * e);
        ctx.arc(px * e, h - py * e, r, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const animar = (inicio: number) => (agora: number) => {
      progresso = Math.min(1, (agora - inicio) / DURACAO);
      desenhar();
      if (progresso < 1 && vivo) raf = requestAnimationFrame(animar(inicio));
    };

    const ver = new IntersectionObserver(([ent]) => {
      if (!ent.isIntersecting) return;
      ver.disconnect();
      fetch("/images/pulse/publico.bin")
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
        .then((b) => {
          if (!vivo) return;
          pontos = new Uint16Array(b);
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            progresso = 1;
            desenhar();
          } else raf = requestAnimationFrame((a) => animar(a)(a));
        })
        .catch((erro) => console.error("Posições do público não carregaram:", erro));
    }, { threshold: 0.35 });
    ver.observe(tela);

    const redesenhar = new ResizeObserver(desenhar);
    redesenhar.observe(tela);
    const tema = new MutationObserver(desenhar);
    tema.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
      ver.disconnect();
      redesenhar.disconnect();
      tema.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden />;
}

/** Desenho do terreno em metros, com y para cima como na prancha. */
export function Terreno({ className }: { className?: string }) {
  const caixa = ([x0, y0, x1, y1]: readonly number[]) => ({ x: x0, y: P - y1, width: x1 - x0, height: y1 - y0 });
  return (
    <svg viewBox={`-1 -1 ${L + 2} ${P + 2}`} className={className} aria-hidden>
      {APOIOS.map((r) => <rect key={r.join()} {...caixa(r)} className="tr-apoio" />)}
      <rect {...caixa(PISTA)} className="tr-setor" />
      <rect {...caixa(VIP)} className="tr-setor" />
      <rect {...caixa(PALCO)} className="tr-palco" />
      <line x1={44} x2={44} y1={P - 100} y2={P - 64} className="tr-divisa" />
      <line x1={44} x2={44} y1={P - 36} y2={P} className="tr-divisa" />
      {MUROS.map(([x0, y0, x1, y1]) => <line key={`${x0},${y0},${x1},${y1}`} x1={x0} x2={x1} y1={P - y0} y2={P - y1} className="tr-muro" />)}
    </svg>
  );
}

const TREZENTOS = Array.from({ length: 300 }, (_, i) => i);

export function Desafio({ t }: { t: TextosPulse["desafio"] }) {
  return (
    <section id="conceito" className="pl-desafio">
      <div className="df-texto">
        <h2>{t.titulo}</h2>
        <div>
          <p>{t.p1}</p>
          <p>{t.p2}</p>
        </div>
      </div>

      <div className="df-prancheta">
        <div className="df-desenho" role="img" aria-label={t.desenho}>
          <span className="cota cota-x">140,00 m</span>
          <span className="cota cota-y">100,00 m</span>
          <div className="df-planta">
            <Terreno />
            <Publico />
          </div>
        </div>
        <p className="df-pessoas"><strong>{t.pessoas[0]}</strong>{t.pessoas[1]}</p>
        <dl className="df-numeros">
          <div>
            <dt>{t.terreno[1]}</dt>
            <dd>{t.terreno[0]}</dd>
          </div>
          <div>
            <dt>{t.equipe[1]}</dt>
            <dd>{t.equipe[0]}</dd>
            <svg viewBox="0 0 60 20" aria-hidden>{TREZENTOS.map((i) => <circle key={i} cx={(i % 30) * 2 + 1} cy={Math.floor(i / 30) * 2 + 1} r=".62" />)}</svg>
          </div>
          <div>
            <dt>{t.pranchas[1]}</dt>
            <dd>{t.pranchas[0]}</dd>
          </div>
          <div>
            <dt>{t.perspectivas[1]}</dt>
            <dd>{t.perspectivas[0]}</dd>
          </div>
        </dl>
        <p className="df-lotacao">{t.lotacao}</p>
      </div>
    </section>
  );
}
