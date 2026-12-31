"use client";

import { useState } from "react";
import type { TextosProducao } from "@/lib/pulse/producao";

/** Produção executiva em nove assuntos. No desktop o índice fica ao lado, no celular cada assunto abre no lugar. */
export function Producao({ t }: { t: TextosProducao }) {
  const [aberto, setAberto] = useState(0);
  return (
    <section id="producao" className="px">
      <div className="px-cabeca">
        <h2>{t.titulo}</h2>
        <div>
          <p>{t.texto}</p>
          <p className="px-aviso">{t.aviso}</p>
        </div>
      </div>
      <div className="px-mesa">
        {t.assuntos.map((a, i) => (
          <div key={i} className="px-item">
            <h3>
              <button type="button" aria-expanded={i === aberto} aria-controls={`producao-${i}`} onClick={() => setAberto(i)}>{a.nome}</button>
            </h3>
            <div id={`producao-${i}`} className="px-painel" hidden={i !== aberto}>
              <p className="px-frase">{a.frase}</p>
              {a.itens && <dl>{a.itens.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
              {a.carta && <blockquote lang="en">{a.carta.map((l) => <p key={l}>{l}</p>)}</blockquote>}
              {a.nota && <p className="px-nota">{a.nota}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
