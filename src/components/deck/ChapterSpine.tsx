"use client";

import { useReducedMotion } from "framer-motion";
import { SCENES } from "./scenes";
import { sceneScrollTop } from "./useDeck";
import { useLanguage } from "@/lib/LanguageContext";

/**
 * Trilho de capítulos fixo à direita (desktop). Um item por cena; o item da
 * cena ativa (activeId, vindo do useDeck) fica em terracota. A cor segue o
 * tema da cena ativa (sem mix-blend, que obrigava a recompor a página toda). Oculto < 820px.
 */
export function ChapterSpine({ activeId }: { activeId: string | null }) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  // Cada cena é sticky, então scrollIntoView não funciona (todas ficam
  // grudadas). sceneScrollTop dá a posição de layout real da cena (cenas podem
  // ser mais altas que a viewport, então índice × altura não serve mais).
  const go = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    window.scrollTo({ top: sceneScrollTop(index), behavior: reduce ? "auto" : "smooth" });
  };

  // a capa é clara, mas o trilho fica sobre a foto escura
  const ativa = SCENES.find((s) => s.id === activeId);
  const claro = !!ativa && ativa.id !== "inicio" && ativa.theme !== "ink" && ativa.theme !== "terra";

  return (
    <nav className={`spine${claro ? " spine-claro" : ""}${ativa?.theme === "terra" ? " spine-terra" : ""}`} aria-label="Capítulos">
      {SCENES.map((s, i) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className={s.id === activeId ? "active" : ""}
          onClick={(e) => go(e, i)}
        >
          <span className="lbl">{t(s.labelKey)}</span>
          <span className="dot" aria-hidden />
        </a>
      ))}
    </nav>
  );
}
