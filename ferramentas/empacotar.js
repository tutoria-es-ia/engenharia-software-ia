#!/usr/bin/env node
/* =====================================================================
   Empacota uma aula num único arquivo .html (CSS e JS embutidos).
   Útil para mandar por e-mail, abrir sem internet ou publicar em
   lugares que só aceitam um arquivo.

   Uso (na raiz do repositório, com Node instalado):
     node ferramentas/empacotar.js aulas/01-aprender-a-abstrair
     node ferramentas/empacotar.js --todas
   Saída: dist/<pasta-da-aula>.html
   ===================================================================== */
const fs = require("fs");
const path = require("path");

const raiz = path.resolve(__dirname, "..");
const dist = path.join(raiz, "dist");

function empacotar(pasta) {
  const dir = path.resolve(raiz, pasta);
  let html = fs.readFileSync(path.join(dir, "index.html"), "utf8");

  html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (m, href) => {
    if (/^https?:/.test(href)) return m;
    const arq = path.resolve(dir, href);
    if (!fs.existsSync(arq)) return "";
    return `<style>\n${fs.readFileSync(arq, "utf8")}\n</style>`;
  });

  html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, src) => {
    if (/^https?:/.test(src)) return m;
    const js = fs.readFileSync(path.resolve(dir, src), "utf8").replace(/<\/script/gi, "<\\/script");
    return `<script>\n${js}\n</script>`;
  });

  html = html.replace("<head>", "<head>\n<script>window.EMPACOTADO = true;</script>");

  fs.mkdirSync(dist, { recursive: true });
  const saida = path.join(dist, path.basename(dir) + ".html");
  fs.writeFileSync(saida, html);
  console.log("ok  " + path.relative(raiz, saida));
}

const args = process.argv.slice(2);
if (args[0] === "--todas") {
  fs.readdirSync(path.join(raiz, "aulas"), { withFileTypes: true })
    .filter(d => d.isDirectory() && d.name !== "00-modelo")
    .forEach(d => empacotar(path.join("aulas", d.name)));
} else if (args[0]) {
  empacotar(args[0]);
} else {
  console.log("Uso: node ferramentas/empacotar.js aulas/<pasta>  |  --todas");
  process.exit(1);
}
