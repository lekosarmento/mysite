"use client";

import { Fragment, useEffect, useRef } from "react";
import { SCENES } from "./scenes";
import { Scene } from "./Scene";
import { useDeck } from "./useDeck";
import { ChapterSpine } from "./ChapterSpine";
import { useLanguage } from "@/lib/LanguageContext";
import { posicaoDeRetorno } from "@/lib/retorno";

import { Hero } from "@/components/sections/Hero";
import { Sobre } from "@/components/sections/Sobre";
import { Statement } from "@/components/sections/Statement";
import { Products } from "@/components/sections/WhatsAppAgent";
import { Projetos } from "@/components/sections/Projetos";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Recruiters } from "@/components/sections/Recruiters";
import { Resultados } from "@/components/sections/Resultados";
import { Casas } from "@/components/sections/Casas";
import { Eventos } from "@/components/sections/Eventos";
import { Bastidores } from "@/components/sections/Bastidores";
import { Palco } from "@/components/sections/Palco";
import { FinalCTA } from "@/components/sections/FinalCTA";

// As 14 cenas do deck, na ordem de SCENES.
// (Products = "O resultado que eu entrego"; Projetos = "Portfólio".)
const REGISTRY: Record<string, React.ComponentType> = {
  inicio: Hero,
  sobre: Sobre,
  tese: Statement,
  construo: Products,
  portfolio: Projetos,
  resultados: Resultados,
  palco: Palco,
  eventos: Eventos,
  bastidores: Bastidores,
  casas: Casas,
  experiencia: Experience,
  formacao: Education,
  stack: Recruiters,
  contato: FinalCTA,
};

export function Deck() {
  const ref = useRef<HTMLDivElement>(null);
  const activeId = useDeck(ref, SCENES.length);
  const { t } = useLanguage();

  // quem volta de uma página de projeto cai no ponto da home de onde saiu
  useEffect(() => {
    const posicao = posicaoDeRetorno();
    if (!posicao) return;
    const ir = () => window.scrollTo({ top: posicao(), behavior: "instant" });
    ir();
    requestAnimationFrame(ir);
  }, []);

  return (
    <div className="deck" ref={ref}>
      <ChapterSpine activeId={activeId} />
      {SCENES.map((s, i) => {
        const C = REGISTRY[s.id];
        return (
          <Fragment key={s.id}>
            {/* Pausa de leitura: a cena anterior fica um tempo INTEIRA na tela
                (dá pra ler o final) antes de esta começar a subir por cima. */}
            {i > 0 && <div className="scene-gap" aria-hidden />}
            <Scene id={s.id} theme={s.theme} index={i}>
              {C ? (
                <C />
              ) : (
                <h2
                  className="rv"
                  style={{ fontWeight: 800, fontSize: "clamp(40px,8vw,120px)", letterSpacing: "-.03em" }}
                >
                  {t(s.labelKey)}
                </h2>
              )}
            </Scene>
          </Fragment>
        );
      })}
    </div>
  );
}
