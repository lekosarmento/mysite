"""Recorta e trata na paleta os retratos da cena Palco.

Uso: python scripts/preparar-artistas.py <pasta com slug.img>
Os originais vêm do Wikimedia Commons (menos murilo-gun, enviado pelo Leko); autor, licença e link de cada um estão em
src/components/sections/palco-dados.ts. Foto nova: acrescente em CORTES e lá.
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

# esquerda, topo e largura do recorte, em pixels do original
CORTES = {
    "alok": (0, 640, 1920), "vintage-culture": (290, 30, 800), "luan-santana": (330, 40, 1200),
    "leo-santana": (560, 0, 850), "gabriel-diniz": (180, 0, 650), "dorgival-dantas": (600, 20, 780),
    "toni-garrido": (480, 60, 1400), "silva": (1250, 330, 1700), "latino": (5, 0, 417),
    "paulo-gustavo": (0, 0, 535), "whindersson-nunes": (302, 40, 1300),
    "mauricio-meirelles": (40, 0, 400), "lucia-helena-galvao": (330, 39, 1200),
    "murilo-gun": (50, 0, 720),
}
LARGA = {"alok"}  # ocupa duas colunas na grade
MAX = {False: 900, True: 1500}  # nunca amplia: foto pequena sai no tamanho dela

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
    cinza = ImageOps.autocontrast(ImageOps.grayscale(im), cutoff=1)
    tom = ImageOps.colorize(cinza, black="#13100C", mid="#8C7F72", white="#F4EEE3")
    tom.save(destino / f"{slug}.webp", quality=90, method=6)
    print(slug, tom.size)
