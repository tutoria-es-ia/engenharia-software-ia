#!/usr/bin/env node
/* =====================================================================
   Confere o conteúdo das aulas antes de apresentar ou fazer commit.

   Uso (na raiz do repositório):
     node ferramentas/verificar.js            todas as aulas
     node ferramentas/verificar.js 01         só as pastas que começam com 01

   Erros (o comando falha):
     - slide sem roteiro, ou ainda no formato antigo (notas)
     - número de { mostrar } diferente do número de revelações (data-step)
     - pergunta sem resposta ideal
     - movimento (data-para) sem destino ou num passo além do último data-step
   Avisos:
     - bullet com mais de 6 palavras
   No fim, mostra os minutos de cada bloco e o total.
   ===================================================================== */
const fs = require("fs");
const path = require("path");

const raiz = path.resolve(__dirname, "..");
const LIMITE = 6;
const filtro = process.argv[2] || "";

global.window = global;
require(path.join(raiz, "core/componentes.js"));

const palavras = (t) => String(t).replace(/<[^>]+>/g, " ").split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;

let erros = 0, avisos = 0;
const pastas = fs.readdirSync(path.join(raiz, "aulas"), { withFileTypes: true })
  .filter(d => d.isDirectory() && d.name.startsWith(filtro))
  .map(d => d.name).sort();

for (const pasta of pastas) {
  const arq = path.join(raiz, "aulas", pasta, "conteudo.js");
  if (!fs.existsSync(arq)) continue;
  window.AULA = null;
  delete require.cache[arq];
  require(arq);
  const A = window.AULA;
  console.log(`\n${pasta} — ${A.slides.length} slides`);

  A.slides.forEach((s, i) => {
    const onde = `  slide ${i + 1} (${s.titulo})`;
    if (s.notas) { console.log(`${onde}: ERRO ainda usa "notas"; passe para "roteiro"`); erros++; }
    if (!Array.isArray(s.roteiro)) { console.log(`${onde}: ERRO sem roteiro`); erros++; return; }
    const html = s.html || "";
    const passos = [...html.matchAll(/data-step="(\d+)"/g)].map(m => +m[1]);
    const maxPasso = passos.length ? Math.max(...passos) : 0;
    const mostrar = s.roteiro.filter(it => it && typeof it === "object" && "mostrar" in it).length;
    if (mostrar !== maxPasso) { console.log(`${onde}: ERRO ${maxPasso} revelações no slide e ${mostrar} "mostrar" no roteiro`); erros++; }
    /* movimentos (data-para + data-no-passo): o destino existe e o passo vai de 1 ao maior data-step */
    [...html.matchAll(/<[^>]*\bdata-para="[^"]+"[^>]*>/g)].forEach(([tag]) => {
      const alvo = /data-para="([^"]+)"/.exec(tag)[1];
      const n = +((/data-no-passo="(\d+)"/.exec(tag) || [])[1] || 0);
      if (!new RegExp(`id="${alvo}"`).test(html)) { console.log(`${onde}: ERRO data-para="${alvo}" sem elemento com esse id`); erros++; }
      if (n < 1 || n > maxPasso) { console.log(`${onde}: ERRO data-para="${alvo}" no passo ${n}; o slide vai de 1 a ${maxPasso}`); erros++; }
    });
    s.roteiro.forEach(it => {
      if (typeof it === "string" && palavras(it) > LIMITE) { console.log(`${onde}: aviso, ${palavras(it)} palavras: “${it}”`); avisos++; }
      if (it && it.pergunta && !it.resposta) { console.log(`${onde}: ERRO pergunta sem resposta: “${it.pergunta}”`); erros++; }
      if (it && it.mostrar !== undefined && palavras(it.mostrar) > LIMITE) { console.log(`${onde}: aviso, "mostrar" longo: “${it.mostrar}”`); avisos++; }
    });
  });

  let total = 0;
  A.blocos.forEach((b, i) => {
    const sl = A.slides.filter(s => s.b === i);
    const min = sl.reduce((a, s) => a + s.min, 0);
    total += min;
    console.log(`  ${String(min).padStart(3)} min  ${b.nome} (${sl.length} slides)`);
  });
  console.log(`  ${String(total).padStart(3)} min  total`);
}

console.log(`\n${erros} erro(s), ${avisos} aviso(s).`);
process.exit(erros ? 1 : 0);
