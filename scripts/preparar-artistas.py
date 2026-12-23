"""Recorta os retratos da cena Palco (coloridos; o tom neutro é filtro de CSS).

Uso: python scripts/preparar-artistas.py <pasta com slug.img>
Os originais vêm do Wikimedia Commons (menos murilo-gun e o bloco final, enviados pelo Leko); autor, licença e link de cada um estão em
src/components/sections/palco-dados.ts. Foto nova: acrescente em CORTES e lá.
"""
import sys
from pathlib import Path

from PIL import Image, ImageFilter

# esquerda, topo e largura do recorte, em pixels do original
CORTES = {
    "alok": (0, 0, 1920), "vintage-culture": (290, 30, 800), "luan-santana": (330, 40, 1200),
    "leo-santana": (560, 0, 850), "gabriel-diniz": (180, 0, 650), "dorgival-dantas": (600, 20, 780),
    "toni-garrido": (480, 60, 1400), "silva": (1250, 330, 1700), "latino": (5, 0, 417),
    "paulo-gustavo": (0, 0, 535), "whindersson-nunes": (302, 40, 1300),
    "mauricio-meirelles": (40, 0, 400), "lucia-helena-galvao": (330, 39, 1200),
    "murilo-gun": (50, 0, 720),
    "carlinhos-maia": (157, 0, 360),
    "fabio-porchat": (20, 20, 305),
    "fernanda-souza": (24, 24, 444),
    "felipe-neto": (28, 0, 779),
    "tiririca": (73, 0, 888),
    "tirullipa": (306, 11, 490),
    "eduardo-sterblitch": (42, 0, 402),
    "oscar-filho": (178, 25, 790),
    "klebber-toledo": (145, 0, 1016),
    "malvino-salvador": (157, 0, 1017),
    "sidney-sampaio": (31, 13, 352),
    "adriana-calcanhotto": (0, 92, 1411),
    "maria-bethania": (167, 42, 959),
    "rooftime": (390, 0, 573),
    "kvsh": (80, 20, 440),
    "liu": (101, 182, 566),
    "bhaskar": (0, 221, 612),
    "gui-boratto": (0, 0, 390),
    "jesus-luz": (89, 22, 579),
    "matheus-e-kauan": (143, 0, 1067),
    "marilia-mendonca": (122, 0, 609),
    "padre-fabio-de-melo": (59, 0, 352),
    # enviadas pelo Leko
    "4-amigos": (246, 0, 558),
    "bruno-be": (215, 0, 700),
    "cat-dealers": (110, 100, 900),
    "nando-viana": (560, 0, 560),
    "rodrigo-marques": (41, 18, 300),
    "thiago-ventura": (0, 200, 1978),
    "wagner-santisteban": (108, 0, 384),
    "devochka": (0, 10, 474),
    "dubdogz": (260, 50, 480),
    "elekfantz": (180, 100, 640),
    "evokings": (50, 0, 400),
    "groove-delight": (67, 0, 400),
    "mad-dogz": (75, 0, 356),
    "rocksted": (42, 60, 440),
    "santti": (94, 0, 390),
}
LARGA = {"adriana-calcanhotto", "matheus-e-kauan"}  # ocupa duas colunas na grade
MAX = {False: 600, True: 1000}  # nunca amplia: foto pequena sai no tamanho dela

PEQUENAS = {"rodrigo-marques"}  # original pequeno: amplia com acabamento


def ampliar(im):
    """Dobra o tamanho, limpa o ruído de JPEG na cor e devolve nitidez na luz."""
    y, cb, cr = im.resize((640, 800), Image.LANCZOS).convert("YCbCr").split()
    cb, cr = (c.filter(ImageFilter.GaussianBlur(1.6)) for c in (cb, cr))
    y = y.filter(ImageFilter.GaussianBlur(0.5)).filter(ImageFilter.UnsharpMask(2.2, 70, 2))
    return Image.merge("YCbCr", (y, cb, cr)).convert("RGB")


origem = Path(sys.argv[1])
destino = Path(__file__).resolve().parent.parent / "public/images/artistas"
destino.mkdir(parents=True, exist_ok=True)

for slug, (x, y, w) in CORTES.items():
    larga = slug in LARGA
    h = round(w / 1.66) if larga else w * 5 // 4
    im = Image.open(origem / f"{slug}.img").convert("RGB")
    assert x + w <= im.width and y + h <= im.height, (slug, im.size, x + w, y + h)
    im = im.crop((x, y, x + w, y + h))
    if w > MAX[larga]:
        im = im.resize((MAX[larga], round(MAX[larga] * h / w)), Image.LANCZOS)
    if slug in PEQUENAS:
        im = ampliar(im)
    im.save(destino / f"{slug}.webp", quality=86, method=6)
    print(slug, im.size)

# marca quadrada: entra inteira, com o próprio fundo preto completando o 4:5
marca = Image.open(origem / "porta-dos-fundos.img").convert("RGB")
quadro = Image.new("RGB", (560, 700), "black")
quadro.paste(marca.resize((520, 520), Image.LANCZOS), (20, 90))
quadro.save(destino / "porta-dos-fundos.webp", quality=88, method=6)
