"""Alleggerisce la build di Pip per il web: gli sfondi dei livelli (PNG da 1-2 MB
l'uno, caricati tutti all'avvio) diventano WebP e i riferimenti nel JS compilato
vengono aggiornati. Il progetto pip-il-pinguino non viene toccato.
Uso: python3 ottimizza_pip.py <cartella build di pip>
"""
import pathlib
import sys

from PIL import Image

assets = pathlib.Path(sys.argv[1]) / "assets"
bundles = list(assets.glob("*.js"))
prima = dopo = 0
for png in sorted(assets.glob("level-*.png")):
    webp = png.with_suffix(".webp")
    Image.open(png).save(webp, "WEBP", quality=82, method=6)
    prima += png.stat().st_size
    dopo += webp.stat().st_size
    for js in bundles:
        testo = js.read_text(encoding="utf-8")
        if png.name in testo:
            js.write_text(testo.replace(png.name, webp.name), encoding="utf-8")
    png.unlink()
print(f"  sfondi: {prima / 1e6:.1f} MB -> {dopo / 1e6:.1f} MB")
