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
 "dorgival-dantas": (600, 20, 780),
    "toni-garrido": (480, 60, 1400),
    "carlinhos-maia": (157, 0, 360),
    "fernanda-souza": (24, 24, 444),
    "felipe-neto": (28, 0, 779),
    "tirullipa": (306, 11, 490),
    "oscar-filho": (178, 25, 790),
    "klebber-toledo": (145, 0, 1016),
    "sidney-sampaio": (31, 13, 352),
    "adriana-calcanhotto": (0, 92, 1411),
    "maria-bethania": (167, 42, 959),
    "padre-fabio-de-melo": (59, 0, 352),
    "lucia-helena-galvao": (0, 60, 1878),
    # enviadas pelo Leko
    "eduardo-sterblitch": (0, 0, 400),
    "gui-boratto": (75, 0, 512),
    "kvsh": (100, 0, 720),
    "liu": (110, 60, 860),
    "paulo-gustavo": (60, 0, 540),
    "bhaskar": (170, 60, 900),
    "gabriel-diniz": (780, 120, 1000),
    "jesus-luz": (10, 0, 560),
    "latino": (20, 0, 900),
    "leo-santana": (33, 0, 400),
    "malvino-salvador": (77, 40, 560),
    "marilia-mendonca": (70, 0, 544),
    "matheus-e-kauan": (0, 130, 900),
    "mauricio-meirelles": (0, 0, 515),
    "fabio-porchat": (40, 20, 800),
    "rafinha-bastos": (50, 0, 480),
    "rooftime": (95, 0, 720),
    "silva": (10, 20, 600),
    "tiririca": (38, 0, 357),
    "whindersson-nunes": (116, 0, 394),
    "4-amigos": (0, 20, 984),
    "murilo-gun": (0, 60, 900),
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
LARGA = {"adriana-calcanhotto", "matheus-e-kauan", "4-amigos", "lucia-helena-galvao", "murilo-gun"}  # ocupa duas colunas na grade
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
