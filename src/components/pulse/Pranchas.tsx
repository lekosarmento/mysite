"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { PDF, PDF_MB, PRANCHA, PRANCHAS } from "@/lib/pulse/dados";
import type { TextosPulse } from "@/lib/pulse/textos";
import { useZoom } from "./useZoom";
import { Visor } from "./Visor";

const caminho = (arquivo: string) => `/images/pulse/plantas/${arquivo}.webp`;

export function Pranchas({ t, visor }: { t: TextosPulse["pranchas"]; visor: TextosPulse["visor"] }) {
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  const { quadro, alvo, escala, irPara, inteira } = useZoom({ roda: false });
  const [i, setI] = useState(0);
  const [foco, setFoco] = useState<number | null>(null);
  const [detalhe, setDetalhe] = useState(false);
  const [aberto, setAberto] = useState(false);

  const p = PRANCHAS[i];
  const texto = t.itens[p.id];
  const numero = (n: number) => String(n + 1).padStart(2, "0");

  if (escala === 1 && foco !== null && !detalhe) setFoco(null);

  const escolher = (n: number) => {
    inteira(false);
    setFoco(null);
    setDetalhe(false);
    setI(n);
  };
  const focar = (n: number) => {
    const f = p.focos[n];
    setDetalhe(true);
    setFoco(n);
    irPara(f.cx, f.cy, f.z);
  };
  const verInteira = () => {
    inteira();
    setFoco(null);
  };
  const tecla = (ev: React.KeyboardEvent) => {
    const passo = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[ev.key];
    if (!passo) return;
    ev.preventDefault();
    const n = (i + passo + PRANCHAS.length) % PRANCHAS.length;
    escolher(n);
    abas.current[n]?.focus();
  };

  return (
    <section className="pl-pranchas" id="pranchas">
      <div className="pr-cabeca">
        <h2>{t.titulo}</h2>
        <p>{t.texto} {t.idiomaPlantas}</p>
      </div>

      <div className="pr-mesa">
        <div className="pr-lista" role="tablist" aria-label={t.lista} aria-orientation="vertical" onKeyDown={tecla}>
          {PRANCHAS.map((x, n) => (
            <button
              key={x.id}
              ref={(el) => { abas.current[n] = el; }}
              type="button"
              role="tab"
              id={`aba-${x.id}`}
              aria-selected={n === i}
              aria-controls="prancha-aberta"
              tabIndex={n === i ? 0 : -1}
              onClick={() => escolher(n)}
            >
              <span>{numero(n)}</span>
              {t.itens[x.id].titulo}
            </button>
          ))}
        </div>

        <div className="pr-folha" id="prancha-aberta" role="tabpanel" aria-labelledby={`aba-${p.id}`}>
          <div ref={quadro} className={`pr-quadro${escala > 1 ? " ampliado" : ""}`}>
            <div ref={alvo} className="pr-alvo">
              <Image key={p.id} src={caminho(p.arquivo)} alt={texto.alt} fill sizes="(max-width: 820px) 100vw, 72vw" draggable={false} />
              {detalhe && <Image key={`${p.id}-cheia`} src={caminho(p.arquivo)} alt="" fill sizes="100vw" unoptimized draggable={false} loading="eager" />}
            </div>
          </div>
          <button type="button" className="pr-cheia" onClick={() => setAberto(true)}>{t.telaCheia}</button>
        </div>

        <div className="pr-explica" aria-live="polite">
          <p>{texto.problema}</p>
          <div className="pr-focos" role="group" aria-label={t.focos}>
            {texto.focos.map((f, n) => (
              <button key={f} type="button" aria-pressed={foco === n} onClick={() => focar(n)}>{f}</button>
            ))}
            {escala > 1 && <button type="button" className="pr-inteira" onClick={verInteira}>{t.inteira}</button>}
          </div>
        </div>
      </div>

      <a className="pl-link" href={PDF} download>
        {t.baixar} <span>({PDF_MB})</span>
      </a>

      {aberto && (
        <Visor
          itens={PRANCHAS.map((x, n) => ({ src: caminho(x.arquivo), largura: PRANCHA.largura, altura: PRANCHA.altura, alt: t.itens[x.id].alt, titulo: `${numero(n)} ${t.itens[x.id].titulo}`, papel: true }))}
          inicio={i}
          t={visor}
          aoFechar={(n) => {
            setAberto(false);
            if (n !== i) escolher(n);
          }}
        />
      )}
    </section>
  );
}
