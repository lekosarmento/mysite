"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { SceneTheme } from "@/components/deck/scenes";

/** Seção da página, com os temas e a entrada das cenas da home, sem o empilhamento. */
export function Secao({ id, tema, classe = "", rotulo, children }: { id?: string; tema: SceneTheme; classe?: string; rotulo?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ver = new IntersectionObserver((ents) => {
      if (!ents.some((e) => e.isIntersecting)) return;
      el.classList.add("in");
      ver.disconnect();
    }, { rootMargin: "0px 0px -12% 0px" });
    ver.observe(el);
    return () => ver.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className={`scene t-${tema} ${classe}`} aria-label={rotulo}>
      <div className="ev-dentro">{children}</div>
    </section>
  );
}
