"""Regrava a prévia (poster + loop) dos cards de site no portfólio.

    python scripts/gravar-sites.py ideaflow
    python scripts/gravar-sites.py este-site

Abre o site publicado, para em cada ponto de PARADAS e grava quadro a quadro
(nítido, sem engasgo). A cor é a de grade-previews.py, só que menos apagada.
Rodar de novo sempre que um dos dois sites mudar.
Requer: playwright (Edge), pillow, numpy e ffmpeg no PATH.
"""

import importlib.util
import io
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

AQUI = Path(__file__).resolve().parent
PUBLIC = AQUI.parent / "public"
spec = importlib.util.spec_from_file_location("grade", AQUI / "grade-previews.py")
grade = importlib.util.module_from_spec(spec)
spec.loader.exec_module(grade)
# os dois sites já são da família do terracota: não precisam apagar tanto a cor
grade.SAT = 0.85

FPS = 24
PARADO = 26  # quadros em cada parada
ANDANDO = 16  # quadros de rolagem entre paradas

# (seletor, deslocamento em px, seletor pra passar o mouse)
PARADAS = {
    "ideaflow": ("https://ideaflow.ia.br", [
        (None, 0, None), ("#indice", 0, None), ("#metodo", 40, None),
        ("#realizadas", 330, None), ("#lab", 170, None), ("#clientes", 60, None), ("#contato", 0, None),
    ]),
    "este-site": ("https://leko.ia.br", [
        (None, 0, None), ("#palco", 0, None), ("#palco", 420, None),
        ("#casas", 0, ".casas article:nth-of-type(2) .casa-foto"), ("#sobre", 0, None), ("#resultados", 0, None),
    ]),
}

# no deck as cenas são sticky: a posição real é a soma das alturas anteriores
TOPO = """s => { const e = document.querySelector(s), d = document.querySelector('.deck');
  if (!d || !d.contains(e)) return Math.round(e.getBoundingClientRect().top + scrollY);
  let t = d.offsetTop;
  for (const x of d.children) { if (x === e) break; if (x.matches('.scene,.scene-gap')) t += x.offsetHeight }
  return t }"""


def main(slug):
    url, paradas = PARADAS[slug]
    quadros = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel="msedge")
        g = b.new_page(viewport={"width": 1440, "height": 900}, locale="pt-BR")
        g.goto(url)
        g.wait_for_timeout(5000)
        g.add_style_tag(content=".ag-root{display:none!important}html{scroll-behavior:auto!important}")

        def ir(y):
            g.evaluate("y => window.scrollTo({top: y, behavior: 'instant'})", y)

        def foto():
            return Image.open(io.BytesIO(g.screenshot(type="jpeg", quality=95))).convert("RGB")

        # passa uma vez pela página pra carregar imagem e disparar as entradas
        alvo = [0 if s is None else g.evaluate(TOPO, s) + d for s, d, _ in paradas]
        for y in range(0, max(alvo) + 900, 600):
            ir(y)
            g.wait_for_timeout(180)
        ir(0)
        g.wait_for_timeout(1200)

        for i, y in enumerate(alvo):
            if i:
                g.mouse.move(2, 450)
                for n in range(1, ANDANDO + 1):
                    k = n / ANDANDO
                    ir(alvo[i - 1] + (y - alvo[i - 1]) * k * k * (3 - 2 * k))
                    quadros.append(foto())
                g.wait_for_timeout(700)
            quadros += [foto()] * (PARADO // 2 if paradas[i][2] else PARADO)
            if paradas[i][2]:
                g.hover(paradas[i][2])
                g.wait_for_timeout(600)
                antes, depois = quadros[-1], foto()
                quadros += [Image.blend(antes, depois, n / 8) for n in range(1, 9)] + [depois] * PARADO
        b.close()

    # dissolve do último quadro pro primeiro, pra o loop não dar tranco
    quadros += [Image.blend(quadros[-1], quadros[0], n / 10) for n in range(1, 10)]
    capa = grade.grade(quadros[0]).resize((1200, 750), Image.LANCZOS)
    capa.save(PUBLIC / "images/previews" / f"{slug}.jpg", quality=88, optimize=True)

    with tempfile.TemporaryDirectory() as t:
        prontos = {}
        for n, q in enumerate(quadros):
            if id(q) not in prontos:
                prontos[id(q)] = grade.grade(q.resize((720, 450), Image.LANCZOS))
            prontos[id(q)].save(f"{t}/{n:04}.png", compress_level=1)
        entrada = ["ffmpeg", "-y", "-v", "error", "-framerate", str(FPS), "-i", f"{t}/%04d.png",
                   "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
                   "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-an"]
        saida = PUBLIC / "videos/produtos" / slug
        subprocess.run([*entrada, "-c:v", "libx264", "-profile:v", "main", "-crf", "28", "-preset", "slow",
                        "-movflags", "+faststart", f"{saida}.mp4"], check=True)
        subprocess.run([*entrada, "-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0", "-row-mt", "1",
                        "-deadline", "good", "-cpu-used", "3", f"{saida}.webm"], check=True)
    print(slug, len(quadros) / FPS, "s", *[f"{f.suffix} {f.stat().st_size // 1024}kb" for f in saida.parent.glob(f"{slug}.*")])


if __name__ == "__main__":
    main(sys.argv[1])
