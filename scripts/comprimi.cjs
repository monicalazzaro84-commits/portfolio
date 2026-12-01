// Comprime una demo statica prima di pubblicarla: JavaScript e CSS (anche
// quelli scritti dentro l'HTML) diventano un blocco compatto, senza commenti
// né rientri. La demo funziona uguale, ma non si pubblica il sorgente leggibile.
// Uso: node scripts/comprimi.cjs <cartella>
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const cartella = process.argv[2];
// I nomi al primo livello degli script restano com'erano: l'HTML può
// chiamarli (onclick="...") e rinominarli romperebbe la pagina.
const js = (code) => esbuild.transformSync(code, { loader: 'js', minify: true, legalComments: 'none' }).code.trim();
const css = (code) => esbuild.transformSync(code, { loader: 'css', minify: true, legalComments: 'none' }).code.trim();

let n = 0;
function visita(dir) {
  for (const nome of fs.readdirSync(dir)) {
    const f = path.join(dir, nome);
    if (fs.statSync(f).isDirectory()) { visita(f); continue; }
    const ext = path.extname(nome).toLowerCase();
    if (!['.js', '.css', '.html'].includes(ext)) continue;
    let t = fs.readFileSync(f, 'utf8');
    if (ext === '.js') t = js(t);
    else if (ext === '.css') t = css(t);
    else {
      t = t.replace(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g, (m, attr, code) =>
        (/type=["'](?!text\/javascript|module)/.test(attr) || !code.trim()) ? m : `<script${attr}>${js(code)}</script>`);
      t = t.replace(/<style([^>]*)>([\s\S]*?)<\/style>/g, (m, attr, code) => `<style${attr}>${css(code)}</style>`);
      t = t.replace(/<!--(?!\[if)[\s\S]*?-->/g, '').replace(/\n[ \t]+/g, '\n').replace(/\n{2,}/g, '\n');
    }
    fs.writeFileSync(f, t);
    n++;
  }
}
visita(cartella);
console.log(`  compressi ${n} file`);
