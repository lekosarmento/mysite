"use client";

import { useEffect, useRef, useState } from "react";
import { useLoading } from "@/lib/LoadingContext";
import { SECOES, type IdSecao } from "@/lib/pulse/dados";

const ABERTURA = "abertura";

function irPara(id: string, comportamento: ScrollBehavior) {
  const secao = document.getElementById(id);
  if (!secao) return;
  window.scrollTo({ top: secao.getBoundingClientRect().top + window.scrollY - 56, behavior: comportamento });
  // leva o teclado e o leitor de tela junto com a rolagem
  secao.tabIndex = -1;
  secao.focus({ preventScroll: true });
}

export function Atalhos({ rotulo, secoes }: { rotulo: string; secoes: Record<IdSecao, string> }) {
  const nav = useRef<HTMLElement>(null);
  const [atual, setAtual] = useState(ABERTURA);
  const { loading } = useLoading();

  useEffect(() => {
    const ver = new IntersectionObserver((ents) => {
      for (const e of ents) if (e.isIntersecting) setAtual(e.target.id);
    }, { rootMargin: "-40% 0px -59% 0px" });
    document.querySelectorAll(".pulse main > section").forEach((s) => ver.observe(s));
    return () => ver.disconnect();
  }, []);

  // link direto para uma seção: espera a abertura do site terminar, que volta a página ao topo
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (loading || !SECOES.some((s) => s === id)) return;
    const quadro = requestAnimationFrame(() => irPara(id, "instant"));
    return () => cancelAnimationFrame(quadro);
  }, [loading]);

  // no celular a faixa rola de lado: mantém o item atual visível
  useEffect(() => {
    const n = nav.current;
    const a = n?.querySelector<HTMLElement>("[aria-current]");
    if (n && a) n.scrollTo({ left: a.offsetLeft - (n.clientWidth - a.offsetWidth) / 2, behavior: "smooth" });
  }, [atual]);

  return (
    <nav ref={nav} className={`pl-atalhos${atual === ABERTURA ? " na-abertura" : ""}`} aria-label={rotulo}>
      {SECOES.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={atual === id ? "true" : undefined}
          onClick={(ev) => {
            if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
            ev.preventDefault();
            // troca o endereço sem criar histórico: o voltar do navegador continua indo para a home
            window.history.replaceState(window.history.state, "", `#${id}`);
            irPara(id, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth");
          }}
        >
          {secoes[id]}
        </a>
      ))}
    </nav>
  );
}
