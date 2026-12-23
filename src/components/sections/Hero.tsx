"use client";

import { motion, MotionConfig } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { useLoading } from "@/lib/LoadingContext";
import { SCENES } from "@/components/deck/scenes";
import { sceneScrollTop } from "@/components/deck/useDeck";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Cena 01 do deck (tema paper). O wrapper sticky/altura/centragem vêm do
 * componente Scene; aqui renderizamos só o conteúdo da cena: foto sangrando à
 * direita (duotone quente), copy e HUD. A entrada (kicker/headline/subtitle)
 * só dispara quando a cortina do preloader sobe (useLoading). O recuo no scroll
 * agora é responsabilidade do Scene (--cov), então não há mais parallax próprio.
 */
export function Hero() {
  const { t } = useLanguage();
  const { loading } = useLoading();
  const ready = !loading;

  // uma linha por \n: cada uma sobe de trás da própria máscara
  const headlineLines = (t("hero.headline") as string).split("\n");

  const verPalco = () =>
    window.scrollTo({ top: sceneScrollTop(SCENES.findIndex((s) => s.id === "palco")), behavior: "smooth" });

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  };
  const lineV = {
    hidden: { y: "110%" },
    visible: { y: 0, transition: { duration: 1, ease: EASE } },
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* FOTO — sangra à direita da cena */}
      <div className="hero-photo" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/leko-7.png" alt="José Werkley" />
        <div className="duo" />
        <div className="fade" />
      </div>

      {/* COPY */}
      <div className="hero-copy">
        <motion.div
          className="kick"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {t("hero.kicker")}
        </motion.div>

        <motion.h1
          className="big hero-h"
          style={{ marginTop: 18 }}
          variants={container}
          initial="hidden"
          animate={ready ? "visible" : "hidden"}
        >
          {headlineLines.map((w, i) => (
            <span key={i} className="block overflow-hidden pb-[0.14em] -mb-[0.1em]">
              <motion.span variants={lineV} className="block">
                {w}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="sub hero-sub"
          style={{ marginTop: 22 }}
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1, ease: EASE, delay: 0.55 }}
        >
          {t("hero.subtitle")}
        </motion.p>

        <motion.div
          className="pills"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1, ease: EASE, delay: 0.7 }}
        >
          <a
            className="pill solid"
            href="https://wa.me/5583981741213?text=Oi%20Leko%2C%20vim%20pelo%20site"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("hero.cta_primary")}
          </a>
          <button type="button" className="pill" onClick={verPalco}>
            {t("hero.cta_secondary")}
          </button>
        </motion.div>
      </div>

      {/* HUD */}
      <div className="hud">
        <span>LAT -7.115° · LON -34.861°</span>
        <span>{t("hero.scroll")} ↓</span>
      </div>
    </MotionConfig>
  );
}
