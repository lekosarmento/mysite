"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { guardarOrigem } from "@/lib/retorno";

/** Fim da cena Eventos: uma frase e o botão para o estudo de caso do PULSE. */
export function ChamadaPulse() {
  const { t } = useLanguage();
  return (
    <div className="chamada-pulse rv">
      <p>{t("eventos.pulse.texto")}</p>
      <Link href="/projetos/pulse" className="pill primary" onClick={() => guardarOrigem("eventos")}>
        {t("eventos.pulse.botao")}
      </Link>
    </div>
  );
}
