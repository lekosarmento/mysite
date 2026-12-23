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
  /** ocupa duas colunas (foto horizontal) e fecha a grade */
  larga?: boolean;
  /** foto enviada pelo Leko, sem licença CC a creditar */
  foto?: boolean;
  /** sem `credito` nem `foto`, o card mostra as iniciais */
  credito?: Credito;
}

/** Fotos em public/images/artistas/<slug>.webp, coloridas, geradas por scripts/preparar-artistas.py.
 * O tom neutro é filtro de CSS: a cor aparece no hover. */
export const PALCO: { id: "djs" | "musicos" | "atores" | "humoristas" | "palestrantes"; artistas: Artista[] }[] = [
  {
    id: "djs",
    artistas: [
      {
        slug: "alok",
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
        slug: "kvsh",
        nome: "KVSH",
        credito: {
          autor: "UB Tutorials",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:KVSH_2019-11-08.jpg",
        },
      },
      {
        slug: "liu",
        nome: "Liu",
        credito: {
          autor: "Pablo Diego from Pará de Minas, MG, Brazil",
          licenca: "CC BY-SA 2.0",
          licencaUrl: "https://creativecommons.org/licenses/by-sa/2.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Liu_(36736299093)_2.jpg",
        },
      },
      {
        slug: "bhaskar",
        nome: "Bhaskar",
        credito: {
          autor: "Pablodiego15",
          licenca: "CC BY-SA 4.0",
          licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Bhaskar_Petrillo.jpg",
        },
      },
      {
        slug: "gui-boratto",
        nome: "Gui Boratto",
        credito: {
          autor: "Dave Van den Eynde (GroovBird)",
          licenca: "CC BY-SA 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by-sa/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Gui-boratto@ten-days-off-2008.jpg",
        },
      },
      {
        slug: "rooftime",
        nome: "Rooftime",
        credito: {
          autor: "Rooftime",
          licenca: "CC BY-SA 4.0",
          licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Rooftime_highs_and_lows_laroc_club.jpg",
        },
      },
      {
        slug: "jesus-luz",
        nome: "Jesus Luz",
        credito: {
          autor: "Gabriel Marchi",
          licenca: "CC BY 2.0",
          licencaUrl: "https://creativecommons.org/licenses/by/2.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Jesus_Luz.jpg",
        },
      },
      { slug: "dubdogz", nome: "Dubdogz", foto: true },
      { slug: "cat-dealers", nome: "Cat Dealers", foto: true },
      { slug: "bruno-be", nome: "Bruno Be", foto: true },
      { slug: "elekfantz", nome: "Elekfantz", foto: true },
      { slug: "evokings", nome: "Evokings", foto: true },
      { slug: "santti", nome: "Santti", foto: true },
      { slug: "groove-delight", nome: "Groove Delight", foto: true },
      { slug: "devochka", nome: "Devochka", foto: true },
      { slug: "mad-dogz", nome: "Mad Dogz", foto: true },
      { slug: "rocksted", nome: "Rocksted", foto: true },
    ],
  },
  {
    id: "musicos",
    artistas: [
      {
        slug: "maria-bethania",
        nome: "Maria Bethânia",
        credito: {
          autor: "26º Prêmio da Música Brasileira",
          licenca: "CC BY 2.0",
          licencaUrl: "https://creativecommons.org/licenses/by/2.0",
          fonte: "https://commons.wikimedia.org/wiki/File:26_Pr%C3%AAmio_da_M%C3%BAsica_Brasileira_(18072631074).jpg",
        },
      },
      {
        slug: "marilia-mendonca",
        nome: "Marília Mendonça",
        credito: {
          autor: "Record Goiás",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Marilia_Mendonca_Pecuaria_de_Goiania_2018_2.jpg",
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
        slug: "matheus-e-kauan",
        larga: true,
        nome: "Matheus & Kauan",
        credito: {
          autor: "Record TV Goiás",
          licenca: "CC BY-SA 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by-sa/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:MATHEUS_%26_KAUAN.jpg",
        },
      },
      {
        slug: "padre-fabio-de-melo",
        nome: "Padre Fábio de Melo",
        credito: {
          autor: "Humor Multishow",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:F%C3%A1bio_de_Melo_in_2019_02.jpg",
        },
      },
      {
        slug: "adriana-calcanhotto",
        larga: true,
        nome: "Adriana Calcanhotto",
        credito: {
          autor: "Sérgio Savarese",
          licenca: "CC BY 2.0",
          licencaUrl: "https://creativecommons.org/licenses/by/2.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Adriana_Calcanhoto_Show.jpg",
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
    id: "atores",
    artistas: [
      {
        slug: "klebber-toledo",
        nome: "Klebber Toledo",
        credito: {
          autor: "Anderson Riedel",
          licenca: "CC BY 2.0",
          licencaUrl: "https://creativecommons.org/licenses/by/2.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Klebber_Toledo_se_re%C3%BAne_com_o_vice-presidente_Michel_Temer_(03)_(cropped).jpg",
        },
      },
      {
        slug: "malvino-salvador",
        nome: "Malvino Salvador",
        credito: {
          autor: "Giovanna Faustini",
          licenca: "CC BY 2.0",
          licencaUrl: "https://creativecommons.org/licenses/by/2.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Malvino_Salvador,_2011.jpg",
        },
      },
      {
        slug: "sidney-sampaio",
        nome: "Sidney Sampaio",
        credito: {
          autor: "Renan Katayama",
          licenca: "CC BY-SA 2.0",
          licencaUrl: "https://creativecommons.org/licenses/by-sa/2.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Atores_do_Brasil_IMG_1745_(24642780855).jpg",
        },
      },
      { slug: "wagner-santisteban", nome: "Wagner Santisteban", foto: true },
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
        slug: "fabio-porchat",
        nome: "Fábio Porchat",
        credito: {
          autor: "Kayo Magalhães / Câmara dos Deputados",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:F%C3%A1bio_Porchat_-_Pr%C3%AAmio_Paulo_Gustavo_(cropped_2).jpg",
        },
      },
      {
        slug: "tiririca",
        nome: "Tiririca",
        credito: {
          autor: "Fabio Rodrigues Pozzebom/ABr",
          licenca: "CC BY 2.5 br",
          licencaUrl: "https://creativecommons.org/licenses/by/2.5/br/deed.en",
          fonte: "https://commons.wikimedia.org/wiki/File:Tiririca_na_camara.jpg",
        },
      },
      {
        slug: "tirullipa",
        nome: "Tirullipa",
        credito: {
          autor: "Multishow",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Tirullipa_2019.jpg",
        },
      },
      {
        slug: "carlinhos-maia",
        nome: "Carlinhos Maia",
        credito: {
          autor: "Humor Multishow",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Carlinhos_Maia.jpg",
        },
      },
      {
        slug: "felipe-neto",
        nome: "Felipe Neto",
        credito: {
          autor: "Humor Multishow",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Felipe_Neto_at_the_Lady_Night_in_2022_(01).png",
        },
      },
      {
        slug: "eduardo-sterblitch",
        nome: "Eduardo Sterblitch",
        credito: {
          autor: "Humor Multishow",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Eduardo_Sterblitch.png",
        },
      },
      {
        slug: "oscar-filho",
        nome: "Oscar Filho",
        credito: {
          autor: "Digitalks",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Oscar_Filho_2019.jpg",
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
      {
        slug: "fernanda-souza",
        nome: "Fernanda Souza",
        credito: {
          autor: "Fernanda Souza",
          licenca: "CC BY 3.0",
          licencaUrl: "https://creativecommons.org/licenses/by/3.0",
          fonte: "https://commons.wikimedia.org/wiki/File:Fernanda_Souza_na_Se_eleve.jpg",
        },
      },
      {
        slug: "porta-dos-fundos",
        nome: "Porta dos Fundos",
        credito: {
          autor: "Porta dos Fundos",
          licenca: "Domínio público",
          fonte: "https://commons.wikimedia.org/wiki/File:Porta_dos_Fundos.jpeg",
        },
      },
      { slug: "thiago-ventura", nome: "Thiago Ventura", foto: true },
      { slug: "rodrigo-marques", nome: "Rodrigo Marques", foto: true },
      { slug: "nando-viana", nome: "Nando Viana", foto: true },
      { slug: "4-amigos", nome: "4 Amigos", foto: true },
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
