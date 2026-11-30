"""Adatta la copia del sito Humus Basket per il portfolio.

Il club esiste davvero e il sito non è ufficiale, quindi nella demo pubblica:
- un banner visibile dichiara che è un concept non ufficiale;
- noindex, così i motori di ricerca non lo confondono con il sito del club;
- le sezioni ancora "da completare" vengono tolte invece di mostrarle vuote;
- il modulo contatti non invia nulla.
Il progetto originale in humus-basket-sito/ non viene toccato.
"""
import pathlib
import re
import sys

root = pathlib.Path(sys.argv[1])

BANNER = (
    '<div role="note" style="background:#1f1c1a;color:#fff;font:600 14px/1.4 system-ui,sans-serif;'
    'padding:10px 16px;text-align:center">'
    'Concept di redesign non ufficiale, realizzato da Monica Lazzaro a scopo dimostrativo. '
    'Non è il sito del club. <a href="../../" style="color:#ffb27a">← Torna al portfolio</a></div>'
)

# Una <section> che contiene un riquadro "da completare" viene rimossa per intero.
SECTION = re.compile(r"\s*<section\b[^>]*>(?:(?!</section>).)*?class=\"todo-box[^\"]*\"(?:(?!</section>).)*?</section>", re.S)
TODO_BOX = re.compile(r"\s*<div class=\"todo-box[^\"]*\"[^>]*>.*?</div>", re.S)

for page in root.glob("*.html"):
    html = page.read_text(encoding="utf-8")
    html = re.sub(r'<meta name="robots"[^>]*>\s*', "", html)
    html = html.replace("<head>", '<head>\n<meta name="robots" content="noindex, nofollow">', 1)
    html = re.sub(r"(<body[^>]*>)", r"\1\n" + BANNER, html, count=1)
    if page.name == "contatti.html":
        # Il riquadro del modulo diventa un avviso; il modulo non invia.
        html = TODO_BOX.sub(
            '\n<p class="mt-2" style="margin-bottom:1.25rem"><strong>Modulo dimostrativo:</strong> in questo concept non invia messaggi.</p>',
            html, count=1)
        html = html.replace('<form class="contact-form" action="#" method="post">',
                            '<form class="contact-form" action="#" onsubmit="event.preventDefault();alert(\'Modulo dimostrativo: nessun messaggio inviato.\')">')
    else:
        html = SECTION.sub("", html)
        html = TODO_BOX.sub("", html)
    page.write_text(html, encoding="utf-8")

(root / "robots.txt").write_text("User-agent: *\nDisallow: /\n", encoding="utf-8")
print(f"  concept applicato a {len(list(root.glob('*.html')))} pagine")
