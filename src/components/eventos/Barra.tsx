"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { useLoading } from "@/lib/LoadingContext";
import { SECOES } from "@/lib/eventos/dados";
import type { TextosEventos } from "@/lib/eventos/textos";

const IDIOMAS = [
  { codigo: "pt-BR", rotulo: "PT", nome: "Português" },
  { codigo: "en", rotulo: "EN", nome: "English" },
  { codigo: "es", rotulo: "ES", nome: "Español" },
] as const;

/** Barra fixa: volta ao site, atalhos da página e idioma, com o visual da barra da home. */
export function Barra({ t }: { t: TextosEventos["barra"] }) {
  const { locale, setLocale } = useLanguage();
  const { loading } = useLoading();
  const [atual, setAtual] = useState("");
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const ver = new IntersectionObserver((ents) => {
      for (const e of ents) if (e.isIntersecting) setAtual((e.target as HTMLElement).id);
    }, { rootMargin: "-40% 0px -59% 0px" });
    SECOES.forEach((id) => {
      const el = document.getElementById(id);
      if (el) ver.observe(el);
    });
    const aoRolar = () => setRolou(window.scrollY > 60);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => {
      ver.disconnect();
      window.removeEventListener("scroll", aoRolar);
    };
  }, []);

  // link direto para uma seção: a cortina de abertura devolve a página ao topo, então espera ela terminar
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (loading || !id) return;
    const quadro = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(quadro);
  }, [loading]);

  return (
    <header className={`ev-barra${rolou ? " rolou" : ""}`}>
      <Link href="/" className="ev-voltar">
        <ArrowLeft size={16} aria-hidden /> <span>{t.voltar}</span>
      </Link>
      <nav aria-label={t.navegacao}>
        {SECOES.map((id) => (
          <a key={id} href={`#${id}`} aria-current={atual === id ? "true" : undefined}>{t.secoes[id]}</a>
        ))}
      </nav>
      <div role="group" aria-label={t.idioma}>
        {IDIOMAS.map((i) => (
          <button key={i.codigo} type="button" onClick={() => setLocale(i.codigo)} aria-pressed={locale === i.codigo} aria-label={i.nome}>{i.rotulo}</button>
        ))}
      </div>
    </header>
  );
}
