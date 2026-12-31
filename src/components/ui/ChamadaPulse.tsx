"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { guardarOrigem } from "@/lib/retorno";

/** Fim da cena Eventos: a trajetória completa em destaque e, depois, o estudo de caso do PULSE. */
export function ChamadaPulse() {
  const { t } = useLanguage();
  return (
    <>
      <div className="chamada-pulse chamada-trajetoria rv">
        <p>{t("eventos.trajetoria.texto")}</p>
        <Link href="/eventos" className="pill solid" onClick={() => guardarOrigem("eventos")}>
          {t("eventos.trajetoria.botao")}
        </Link>
      </div>
      <div className="chamada-pulse rv">
        <p>{t("eventos.pulse.texto")}</p>
        <Link href="/projetos/pulse" className="pill primary" onClick={() => guardarOrigem("eventos")}>
          {t("eventos.pulse.botao")}
        </Link>
      </div>
    </>
  );
}
