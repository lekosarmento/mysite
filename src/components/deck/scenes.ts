export type SceneTheme = "paper" | "paper2" | "sand" | "ink" | "terra";

export interface SceneMeta {
  /** vira o anchor (#id) e a key do registry de componentes */
  id: string;
  /** chave i18n para o spine e o menu */
  labelKey: string;
  theme: SceneTheme;
}

// ORDEM AUTORITATIVA (14 cenas). Convergência marketing + operação + IA.
export const SCENES: SceneMeta[] = [
  { id: "inicio", labelKey: "menu.inicio", theme: "paper" },
  { id: "palco", labelKey: "menu.palco", theme: "sand" },
  { id: "eventos", labelKey: "menu.eventos", theme: "ink" },
  { id: "bastidores", labelKey: "menu.bastidores", theme: "paper2" },
  { id: "casas", labelKey: "menu.casas", theme: "terra" },
  { id: "sobre", labelKey: "menu.sobre", theme: "ink" },
  { id: "tese", labelKey: "menu.tese", theme: "terra" },
  { id: "construo", labelKey: "menu.construo", theme: "paper2" },
  { id: "resultados", labelKey: "menu.resultados", theme: "ink" },
  { id: "experiencia", labelKey: "menu.experiencia", theme: "paper" },
  { id: "portfolio", labelKey: "menu.portfolio", theme: "sand" },
  { id: "formacao", labelKey: "menu.formacao", theme: "terra" },
  { id: "stack", labelKey: "menu.stack", theme: "paper2" },
  { id: "contato", labelKey: "menu.contato", theme: "ink" },
];

/**
 * Número da cena como ele aparece na tela ("01", "07"...).
 *
 * Existe porque esses números já estiveram escritos na mão dentro de cada
 * seção: ao inserir uma cena no meio do deck, todas as seguintes passaram a
 * exibir o número da vizinha. Derivar de SCENES faz a ordem ter uma fonte só.
 */
export function sceneNumber(id: string): string {
  const i = SCENES.findIndex((s) => s.id === id);
  if (i === -1) throw new Error(`cena desconhecida em sceneNumber: ${id}`);
  return String(i + 1).padStart(2, "0");
}
