"use client";

import { useState } from "react";
import { CABINE } from "@/lib/eventos/dados";
import type { TextosEventos } from "@/lib/eventos/textos";

function Player({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 112)`}>
      <rect width="150" height="196" rx="8" />
      <rect x="22" y="14" width="106" height="44" rx="3" className="cb-tela" />
      <path d="M30 40l8-12 8 18 8-24 8 26 8-16 8 10 8-20 8 22 8-10 8 6 8-8" className="cb-onda" />
      <circle cx="75" cy="122" r="52" />
      <circle cx="75" cy="122" r="22" />
      <circle cx="20" cy="176" r="8" /><circle cx="20" cy="154" r="8" />
      <path d="M137 84v88" /><rect x="131" y="122" width="12" height="16" rx="2" className="cb-cheio" />
    </g>
  );
}

/** Cabine vista de cima. Os botões ficam por cima do desenho e o texto muda ao lado. */
export function Cabine({ t }: { t: TextosEventos["rider"] }) {
  const [ponto, setPonto] = useState(0);
  return (
    <div className="ev-cabine rv">
      <div className="cb-desenho">
        <svg viewBox="0 0 1000 520" role="img" aria-label={t.alt}>
          <path d="M94 78h812v266H94z" className="cb-mesa" />
          <Player x={110} /><Player x={270} /><Player x={580} /><Player x={740} />
          <g transform="translate(430 104)">
            <rect width="140" height="212" rx="8" />
            {[0, 1, 2, 3].map((c) => (
              <g key={c} transform={`translate(${22 + c * 32} 0)`}>
                <circle cy="30" r="8" /><circle cy="58" r="8" /><circle cy="86" r="8" />
                <path d="M0 110v64" /><rect x="-7" y={124 + c * 8} width="14" height="10" rx="2" className="cb-cheio" />
              </g>
            ))}
            <path d="M34 194h72" /><rect x="64" y="187" width="12" height="14" rx="2" className="cb-cheio" />
          </g>
          <path d="M20 96h46l14 64-14 64H20zM980 96h-46l-14 64 14 64h46z" />
          <circle cx="44" cy="160" r="22" /><circle cx="956" cy="160" r="22" />
          <rect x="460" y="44" width="80" height="24" rx="4" />
          <path d="M185 112V56h275M345 112V68h115M655 112V68H540M815 112V56H540" className="cb-cabo" />
          <g transform="translate(790 392)" className="cb-reserva">
            <rect width="180" height="100" rx="8" /><circle cx="54" cy="50" r="32" /><circle cx="54" cy="50" r="12" /><rect x="104" y="22" width="56" height="56" rx="4" />
          </g>
        </svg>
        {CABINE.map((p, i) => (
          <button key={i} type="button" style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-pressed={i === ponto} aria-label={t.pontos[i].titulo} onClick={() => setPonto(i)}>
            {i + 1}
          </button>
        ))}
      </div>
      <div className="cb-texto">
        <p className="cb-dica">{t.instrucao}</p>
        <ul>
          {t.pontos.map((p, i) => (
            <li key={i}><button type="button" aria-pressed={i === ponto} onClick={() => setPonto(i)}><span>{i + 1}</span>{p.titulo}</button></li>
          ))}
        </ul>
        <p className="cb-explica" aria-live="polite">{t.pontos[ponto].texto}</p>
      </div>
    </div>
  );
}
