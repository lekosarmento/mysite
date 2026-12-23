/** Crédito exigido pelas licenças Creative Commons das fotos. */
export interface Credito {
  autor: string;
  licenca: string;
  licencaUrl?: string;
  fonte: string;
}

export interface Artista {
  slug: string;
  nome: string;
  /** ocupa duas colunas (foto horizontal) e fecha a grade de músicos */
  larga?: boolean;
  /** foto enviada pelo Leko, sem licença CC a creditar */
  foto?: boolean;
  /** sem `credito` nem `foto`, o card mostra as iniciais */
  credito?: Credito;
}

/** Fotos em public/images/artistas/<slug>.webp, geradas por scripts/preparar-artistas.py */
export const PALCO: { id: "musicos" | "humoristas" | "palestrantes"; artistas: Artista[] }[] = [
  {
    id: "musicos",
    artistas: [
      {
        slug: "alok",
        larga: true,
        nome: "Alok",
        credito: {
          autor: "Lucas Gavi",
          licenca: "CC BY 4.0",
          licencaUrl: "https://creativecommons.org/licenses/by/4.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Alok_Tomorrowland_Winter_2025.jpg",
        },
      },
      {
        slug: "vintage-culture",
        nome: "Vintage Culture",
        credito: {
          autor: "Deezrt",
          licenca: "CC BY-SA 2.5",
          licencaUrl: "https://creativecommons.org/licenses/by-sa/2.5",
          fonte: "https://commons.wikimedia.org/wiki/File:Vintage_Culture_in_2026.jpg",
        },
      },
      {
        slug: "luan-santana",
        nome: "Luan Santana",
        credito: {
          autor: "Raresinais",
          licenca: "CC BY-SA 4.0",
          licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          fonte: "https://commons.wikimedia.org/wiki/File:2Z9A7852.jpg",
        },
      },
      {
        slug: "leo-santana",
        nome: "Léo Santana",
        credito: {
          autor: "Nayana Magalhães/Secom GEA",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:2023-10-08_Show_L%C3%A9o_Santana_LII_Expofeira_do_Amap%C3%A1_04.jpg",
        },
      },
      {
        slug: "gabriel-diniz",
        nome: "Gabriel Diniz",
        credito: {
          autor: "Departamentos ISTAidsHV",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Gabriel_Diniz.jpg",
        },
      },
      {
        slug: "dorgival-dantas",
        nome: "Dorgival Dantas",
        credito: {
          autor: "Turismo Bahia",
          licenca: "CC BY-SA 2.0",
          licencaUrl: "https://creativecommons.org/licenses/by-sa/2.0",
          fonte: "https://commons.wikimedia.org/wiki/File:S%C3%A3o_Jo%C3%A3o_2014._Terreiro_de_Jesus._Dorgival_Dantas._Foto_Tatiana_Azeviche_Setur_(14291069338).jpg",
        },
      },
      {
        slug: "toni-garrido",
        nome: "Toni Garrido",
        credito: {
          autor: "Prefeitura de Pelotas",
          licenca: "Domínio público",
          fonte: "https://commons.wikimedia.org/wiki/File:2022-07-03_anivers%C3%A1rio_de_210_anos_de_Pelotas_-_09.jpg",
        },
      },
      {
        slug: "silva",
        nome: "Silva",
        credito: {
          autor: "Claudiafries",
          licenca: "CC BY-SA 4.0",
          licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Silva_foto_0008_.jpg",
        },
      },
      {
        slug: "latino",
        nome: "Latino",
        credito: {
          autor: "Humor Multishow",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Latino_in_2020.jpg",
        },
      },
    ],
  },
  {
    id: "humoristas",
    artistas: [
      {
        slug: "paulo-gustavo",
        nome: "Paulo Gustavo",
        credito: {
          autor: "Humor Multishow",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Paulo_Gustavo_em_novembro_de_2019_no_Humor_Multishow_(cropped).png",
        },
      },
      {
        slug: "whindersson-nunes",
        nome: "Whindersson Nunes",
        credito: {
          autor: "Teca Lamboglia",
          licenca: "CC BY-SA 2.0",
          licencaUrl: "https://creativecommons.org/licenses/by-sa/2.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Whindersson_Nunes_Tom_Brasil_2016_(27977124542)_(cropped).jpg",
        },
      },
      {
        slug: "mauricio-meirelles",
        nome: "Maurício Meirelles",
        credito: {
          autor: "Multishow",
          licenca: "CC BY 4.0",
          licencaUrl: "https://creativecommons.org/licenses/by/4.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Mauricio_Meirelles_-_Aberto_ao_P%C3%BAblico.png",
        },
      },
    ],
  },
  {
    id: "palestrantes",
    artistas: [
      {
        slug: "lucia-helena-galvao",
        nome: "Lúcia Helena Galvão",
        credito: {
          autor: "Agência Senado",
          licenca: "CC BY 2.0",
          licencaUrl: "https://creativecommons.org/licenses/by/2.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Sess%C3%A3o_Especial_-_65_anos_da_Nova_Acr%C3%B3pole_(52219188350)_(cropped).jpg",
        },
      },
      { slug: "murilo-gun", nome: "Murilo Gun", foto: true },
    ],
  },
];
