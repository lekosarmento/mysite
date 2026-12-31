"use client";

import { useState } from "react";
import type { TextosEventos } from "@/lib/eventos/textos";

/** As seis etapas de uma produção. No desktop abrem de lado, no celular para baixo. */
export function Metodo({ t }: { t: TextosEventos["metodo"] }) {
  const [aberta, setAberta] = useState(0);
  return (
    <ol className="ev-fases rv">
      {t.fases.map((f, i) => (
        <li key={i} className={i === aberta ? "aberta" : undefined}>
          <button type="button" aria-expanded={i === aberta} aria-controls={`fase-${i}`} onClick={() => setAberta(i)}>
            <span className="ev-fase-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="ev-fase-t">{f.titulo}</span>
          </button>
          <div id={`fase-${i}`} hidden={i !== aberta}>
            <p>{f.texto}</p>
            <ul>{f.itens.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
