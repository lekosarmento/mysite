import { SCENES } from "@/components/deck/scenes";
import { sceneScrollTop } from "@/components/deck/useDeck";

/**
 * Ida e volta entre a home e uma página de projeto. A posição é guardada em
 * relação ao topo da cena, então continua certa se a janela mudar de tamanho.
 */
const ORIGEM = "leko-origem";
const VOLTAR = "leko-voltar";
const CENA_PADRAO = "eventos";

export function guardarOrigem(cena: string) {
  const i = SCENES.findIndex((s) => s.id === cena);
  sessionStorage.setItem(ORIGEM, JSON.stringify({ cena, dy: Math.round(window.scrollY - sceneScrollTop(i)) }));
}

/** Volta para o topo da cena, e não para o ponto exato de onde a pessoa saiu. */
export function esquecerOrigem() {
  sessionStorage.removeItem(ORIGEM);
}

/** Chamado ao sair da página do projeto, por link ou pelo botão voltar do navegador. */
export function marcarVolta() {
  sessionStorage.setItem(VOLTAR, "1");
}

/** Na home: devolve a posição de retorno uma única vez, ou null se a visita não veio de um projeto. */
export function posicaoDeRetorno(): (() => number) | null {
  if (!sessionStorage.getItem(VOLTAR)) return null;
  sessionStorage.removeItem(VOLTAR);
  let cena = CENA_PADRAO;
  let dy = 0;
  try {
    const o = JSON.parse(sessionStorage.getItem(ORIGEM) ?? "{}");
    if (SCENES.some((s) => s.id === o.cena) && Number.isFinite(o.dy)) ({ cena, dy } = o);
  } catch {
    // origem ilegível: fica no topo da cena padrão
  }
  sessionStorage.removeItem(ORIGEM);
  const i = SCENES.findIndex((s) => s.id === cena);
  return () => sceneScrollTop(i) + dy;
}
