"use client";

import Link from "next/link";
import { ArrowLeft, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { TEXTOS } from "@/lib/pulse/textos";
import { Atalhos } from "./Atalhos";

const IDIOMAS = [
  { codigo: "pt-BR", rotulo: "PT", nome: "Português" },
  { codigo: "en", rotulo: "EN", nome: "English" },
  { codigo: "es", rotulo: "ES", nome: "Español" },
] as const;

const assinarTema = (avisar: () => void) => {
  const o = new MutationObserver(avisar);
  o.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => o.disconnect();
};

/** Barra fixa da página: volta ao site, aviso de projeto fictício, atalhos, idioma e tema. */
export function Barra() {
  const { locale, setLocale } = useLanguage();
  const t = TEXTOS[locale].barra;
  const escuro = useSyncExternalStore(assinarTema, () => document.documentElement.classList.contains("dark"), () => false);

  const alternarTema = () => {
    document.documentElement.classList.toggle("dark", !escuro);
    localStorage.setItem("leko-theme", escuro ? "light" : "dark");
  };

  return (
    <header className="pl-barra">
      <Link href="/" scroll={false} className="pl-voltar">
        <ArrowLeft size={18} aria-hidden />
        <span className="so-largo">{t.voltar}</span>
        <span className="so-estreito">{t.voltarCurto}</span>
      </Link>
      <p>{t.aviso}</p>
      <Atalhos rotulo={t.navegacao} secoes={t.secoes} />
      <div className="pl-ajustes">
        <div role="group" aria-label={t.idioma}>
          {IDIOMAS.map((i) => (
            <button key={i.codigo} type="button" onClick={() => setLocale(i.codigo)} aria-pressed={locale === i.codigo} aria-label={i.nome}>
              {i.rotulo}
            </button>
          ))}
        </div>
        <button type="button" onClick={alternarTema} aria-label={t.tema}>
          {escuro ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
        </button>
      </div>
    </header>
  );
}
