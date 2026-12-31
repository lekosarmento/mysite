"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { PDF } from "@/lib/pulse/dados";
import { PRODUCAO } from "@/lib/pulse/producao";
import { TEXTOS } from "@/lib/pulse/textos";
import { esquecerOrigem, marcarVolta } from "@/lib/retorno";
import { Barra } from "./Barra";
import { Abertura } from "./Abertura";
import { Desafio } from "./Desafio";
import { Comparador } from "./Comparador";
import { Pranchas } from "./Pranchas";
import { Vistas } from "./Vistas";
import { Metodo } from "./Metodo";
import { Producao } from "./Producao";

/** Estudo de caso do PULSE, festival fictício. Página fora do deck da home. */
export function Pulse() {
  const { locale } = useLanguage();
  const t = TEXTOS[locale];

  // vale para o link, para o encerramento e para o botão voltar do navegador
  useEffect(() => marcarVolta, []);

  return (
    <div className="pulse" lang={locale}>
      <Barra />
      <main>
        <Abertura t={t.abertura} />
        <Desafio t={t.desafio} />
        <Comparador t={t.comparador} locale={locale} />
        <Pranchas t={t.pranchas} visor={t.visor} />
        <Vistas t={t.vistas} visor={t.visor} />
        <Metodo t={t.metodo} />
        <Producao t={PRODUCAO[locale]} />
        <section className="pl-fim">
          <h2>{t.fim.titulo}</h2>
          <div>
            <p>{t.fim.texto}</p>
            <ul>
              <li><Link href="/" scroll={false} onClick={esquecerOrigem}>{t.fim.eventos}</Link></li>
              <li><a href={`https://wa.me/5583981741213?text=${encodeURIComponent(t.fim.whatsapp)}`} target="_blank" rel="noopener noreferrer">{t.fim.conversar}</a></li>
              <li><a href={PDF} download>{t.fim.baixar}</a></li>
              <li><Link href="/" scroll={false}>{t.fim.voltar}</Link></li>
            </ul>
          </div>
        </section>
      </main>
      <footer className="pl-rodape">
        <p>{t.fim.nota}</p>
        <p>Leko Sarmento</p>
      </footer>
    </div>
  );
}
