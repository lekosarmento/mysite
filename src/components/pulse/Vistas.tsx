"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LARGURA_VISTA, TERRENO, VISTAS } from "@/lib/pulse/dados";
import type { TextosPulse } from "@/lib/pulse/textos";
import { Terreno } from "./Desafio";
import { Visor } from "./Visor";

const caminho = (id: string) => `/images/pulse/vistas/${id}.webp`;

/** Planta reduzida com a câmera do render: mesma posição, mesma direção e mesmo ângulo da cena 3D. */
function Mapa({ camera, rotulo }: { camera: (typeof VISTAS)[number]["camera"]; rotulo: string }) {
  let cone = "";
  let ponto: [number, number] | null = null;
  if (camera) {
    const direcao = Math.atan2(camera.y - camera.ay, camera.ax - camera.x);
    // câmera distante: avança na linha de visão até a borda do desenho
    const foraX = Math.max(0, camera.x - TERRENO.largura) / Math.abs(Math.cos(direcao));
    const foraY = Math.max(0, -camera.y) / Math.abs(Math.sin(direcao));
    const avanco = Math.max(foraX, foraY) || 0;
    const cx = camera.x + avanco * Math.cos(direcao);
    const cy = TERRENO.profundidade - camera.y + avanco * Math.sin(direcao);
    const meio = (camera.abertura / 2) * (Math.PI / 180);
    const alcance = 58;
    const borda = (a: number) => `${(cx + alcance * Math.cos(a)).toFixed(1)} ${(cy + alcance * Math.sin(a)).toFixed(1)}`;
    cone = `M${cx.toFixed(1)} ${cy.toFixed(1)}L${borda(direcao - meio)}A${alcance} ${alcance} 0 0 1 ${borda(direcao + meio)}Z`;
    ponto = [cx, cy];
  }
  return (
    <div className="vs-mapa" role="img" aria-label={rotulo}>
      <Terreno />
      <svg viewBox={`-1 -1 ${TERRENO.largura + 2} ${TERRENO.profundidade + 2}`} aria-hidden>
        {ponto ? (
          <>
            <path d={cone} className="vs-cone" />
            <circle cx={ponto[0]} cy={ponto[1]} r="3" className="vs-ponto" />
          </>
        ) : (
          <rect x="0" y="0" width={TERRENO.largura} height={TERRENO.profundidade} className="vs-cone" />
        )}
      </svg>
    </div>
  );
}

/**
 * No desktop, um quadro fixo em que cada vista sobe por cima da anterior
 * conforme a rolagem. No celular e com movimento reduzido, fluxo normal.
 */
export function Vistas({ t, visor }: { t: TextosPulse["vistas"]; visor: TextosPulse["visor"] }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const [aberta, setAberta] = useState<number | null>(null);

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const figuras = Array.from(el.querySelectorAll<HTMLElement>("figure"));
    let raf = 0;
    const atualizar = () => {
      const vh = window.innerHeight;
      const passo = (el.offsetHeight - vh) / (figuras.length - 1);
      const p = passo > 0 ? -el.getBoundingClientRect().top / passo : 0;
      figuras.forEach((f, i) => {
        // cada vista fica parada um pouco antes de a próxima subir
        const r = i === 0 ? 1 : Math.min(1, Math.max(0, (p - (i - 1) - 0.3) / 0.7));
        f.style.setProperty("--r", r.toFixed(4));
      });
      setAtual(Math.min(figuras.length - 1, Math.max(0, Math.round(p))));
    };
    const rolar = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(atualizar);
    };
    atualizar();
    window.addEventListener("scroll", rolar, { passive: true });
    window.addEventListener("resize", rolar);
    return () => {
      window.removeEventListener("scroll", rolar);
      window.removeEventListener("resize", rolar);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="perspectivas" className="pl-vistas">
      <h2>{t.titulo}</h2>
      <div ref={trilho} className="vs-trilho">
        <div className="vs-palco">
          {VISTAS.map((v, i) => {
            const x = t.itens[v.id];
            return (
              <figure key={v.id} className={`${i > atual + 1 ? "longe" : ""}${i === atual ? " atual" : ""}`} style={{ zIndex: i }}>
                <div className="vs-imagem">
                  <Image src={caminho(v.id)} alt={x.alt} fill sizes="(max-width: 820px) 160vw, 100vw" />
                </div>
                <figcaption>
                  <div>
                    <h3>{x.titulo}</h3>
                    <p>{x.texto}</p>
                    <button type="button" onClick={() => setAberta(i)} aria-label={`${t.ampliar}: ${x.titulo}`}>{t.ampliar}</button>
                  </div>
                  <Mapa camera={v.camera} rotulo={t.mapa} />
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
      {aberta !== null && (
        <Visor
          itens={VISTAS.map((v) => ({ src: caminho(v.id), largura: LARGURA_VISTA, altura: v.altura, alt: t.itens[v.id].alt, titulo: t.itens[v.id].titulo }))}
          inicio={aberta}
          t={visor}
          aoFechar={() => setAberta(null)}
        />
      )}
    </section>
  );
}
