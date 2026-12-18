/* =====================================================================
   CAMADA DE FUNCIONALIDADES — motor da apresentação
   Monta a página, navega entre slides e revelações, mostra o roteiro
   (na lateral ou numa janela separada), mapa, cronômetro e modo
   apresentação. Lê o conteúdo de window.AULA e a marca de window.TEMA.
   Nada aqui é específico de uma aula.
   ===================================================================== */
(function () {
const AULA = window.AULA, TEMA = window.TEMA || {};
if (!AULA) { document.body.innerHTML = "<p style='font-family:sans-serif;padding:24px'>Nenhuma aula definida. Verifique se o conteudo.js chama Aula.definir({...}).</p>"; return; }
const BLOCOS = AULA.blocos, SLIDES = AULA.slides;
const NUM = String(AULA.numero).padStart(2, "0");
const CHAVE = "aula" + NUM;

/* ---------- montagem da página ---------- */
document.title = `Aula ${NUM} — ${AULA.titulo}`;
if (TEMA.logo && !document.querySelector('link[rel="icon"]')) {
  const ic = document.createElement("link");
  ic.rel = "icon";
  ic.href = "data:image/svg+xml," + encodeURIComponent(TEMA.logo);
  document.head.appendChild(ic);
}
/* link "Todas as aulas": some no arquivo empacotado (ferramentas/empacotar.js) */
const inicio = window.EMPACOTADO ? "" : (AULA.inicio === undefined ? "../../index.html" : AULA.inicio);
document.body.innerHTML = `
<div class="app">
  <header class="bar">
    <div class="bar-brand">
      ${TEMA.logo ? `<span class="logo">${TEMA.logo}</span>` : ""}
      <div>
        <div class="bar-title">Aula ${NUM} — ${AULA.titulo} ${AULA.subtitulo ? `<span>${AULA.subtitulo}</span>` : ""}</div>
        ${inicio ? `<a class="bar-back" href="${inicio}">‹ Todas as aulas</a>` : ""}
      </div>
    </div>
    <button class="btn timer" id="timerBtn" title="Iniciar ou pausar o cronômetro (T)"><span id="timerTxt">Iniciar aula</span> <span class="plan" id="timerPlan"></span></button>
    <button class="btn" id="mapBtn" aria-pressed="false">Mapa <kbd>M</kbd></button>
    <button class="btn" id="notesBtn" aria-pressed="true">Roteiro <kbd>N</kbd></button>
    <button class="btn" id="presentBtn">Apresentar <kbd>P</kbd></button>
  </header>
  <main class="layout" id="layout">
    <section class="stage-col">
      <div class="stage" id="stage"><div class="frame" id="frame"><div class="slide" id="slide"></div></div></div>
      <div class="navrow">
        <button class="btn" id="prevBtn" aria-label="Voltar">‹</button>
        <span class="count" id="count"></span>
        <button class="btn" id="nextBtn" aria-label="Avançar">›</button>
        <div class="timeline" id="timeline"></div>
      </div>
    </section>
    <aside class="notes" id="notes" aria-label="Roteiro do tutor"></aside>
  </main>
</div>
<div class="map" id="map" hidden>
  <div class="map-inner">
    <div class="map-head"><h2>Mapa do roteiro</h2><p id="mapTotal"></p><button class="btn" id="mapClose">Fechar <kbd>Esc</kbd></button></div>
    <div id="mapList"></div>
  </div>
</div>`;

const $ = (s) => document.querySelector(s);
const slideEl = $("#slide"), frame = $("#frame"), stage = $("#stage"), layout = $("#layout");
const state = { i: 0, step: 0, maxStep: 0, timerStart: null, timerAcc: 0, timerRunning: false };

function capa(c) {
  return `
    <div class="cover-side"></div>
    <div class="cover-main">
      <div class="cover-top">
        ${TEMA.logo ? `<span class="logo">${TEMA.logo}</span>` : ""}
        <p class="cover-kicker">${c.rotulo !== undefined ? c.rotulo : `${TEMA.curso || ""}${TEMA.totalAulas ? ` — aula ${AULA.numero} de ${TEMA.totalAulas}` : ""}`}</p>
      </div>
      <h1>${c.titulo || AULA.titulo}</h1>
      ${c.lead ? `<p class="s-lead">${c.lead}</p>` : ""}
      ${c.extra || ""}
      ${TEMA.organizacao ? `<p class="cover-org">${TEMA.organizacao}</p>` : ""}
    </div>`;
}

// minutos acumulados antes de cada slide
const startMin = [];
SLIDES.reduce((acc, s, i) => { startMin[i] = acc; return acc + s.min; }, 0);
const TOTAL = SLIDES.reduce((a, s) => a + s.min, 0);
const blocoMin = BLOCOS.map((_, b) => SLIDES.filter(s => s.b === b).reduce((a, s) => a + s.min, 0));

function marca(s) {
  const pips = BLOCOS.map((_, b) => `<i class="${b <= s.b ? "on" : ""}"></i>`).join("");
  return `<div class="s-mark"><span class="pips">${pips}</span><span>${BLOCOS[s.b].nome}</span></div>`;
}

function render(i, toEnd) {
  state.i = Math.max(0, Math.min(SLIDES.length - 1, i));
  const s = SLIDES[state.i];
  slideEl.className = "slide" + (s.capa ? " cover" : "");
  if (s.capa) slideEl.innerHTML = capa(s.capa);
  else slideEl.innerHTML = (s.html.includes('class="s-mark"') ? "" : marca(s)) + s.html;
  const steps = [...slideEl.querySelectorAll("[data-step]")].map(e => +e.dataset.step);
  state.maxStep = steps.length ? Math.max(...steps) : 0;
  state.step = toEnd ? state.maxStep : 0;
  prepararMovimentos();
  applySteps(false);
  renderNotes();
  renderTimeline();
  $("#count").textContent = `${state.i + 1} / ${SLIDES.length}`;
  const h = "#slide-" + (state.i + 1);
  if (location.hash !== h) history.replaceState(null, "", h);
  updateTimer();
}

function applySteps(animar = true) {
  slideEl.querySelectorAll("[data-step]").forEach(e => e.classList.toggle("on", +e.dataset.step <= state.step));
  aplicarMovimentos(animar);
  marcarRoteiro();
}

/* ---------- movimento ----------
   Um elemento com data-para="id" e data-no-passo="N" muda de lugar no passo N:
   sai de onde está no HTML e vai para dentro do elemento com aquele id,
   deslizando até a posição nova. Voltando o passo (←), ele volta.
   No destino, os elementos ficam na ordem em que aparecem no HTML.
   N vai de 1 ao maior data-step do slide, e conta como um clique do
   roteiro (um { mostrar } como qualquer outro). */
function prepararMovimentos() {
  state.movers = [...slideEl.querySelectorAll("[data-para]")].map((el, i) => {
    const origem = document.createComment("origem");
    el.before(origem);
    return { el, i, origem, passo: +el.dataset.noPasso, destino: slideEl.querySelector("#" + el.dataset.para) };
  }).filter(m => m.destino);
}
function aplicarMovimentos(animar) {
  const ms = state.movers || [];
  if (!ms.length) return;
  const antes = ms.map(m => m.el.getBoundingClientRect());
  ms.forEach(m => {
    if (state.step >= m.passo) m.destino.appendChild(m.el);
    else m.origem.after(m.el);
  });
  ms.filter(m => m.el.parentNode === m.destino).sort((a, b) => a.i - b.i).forEach(m => m.destino.appendChild(m.el));
  if (!animar || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const escala = slideEl.getBoundingClientRect().width / 1280 || 1;
  let ordem = 0;
  ms.forEach((m, k) => {
    const d = m.el.getBoundingClientRect();
    const dx = (antes[k].left - d.left) / escala, dy = (antes[k].top - d.top) / escala;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    m.el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }],
      { duration: 600, easing: "cubic-bezier(.2, .7, .2, 1)", delay: 70 * ordem++, fill: "backwards" });
  });
}

function next() {
  if (state.step < state.maxStep) { state.step++; applySteps(); }
  else if (state.i < SLIDES.length - 1) render(state.i + 1);
}
function prev() {
  if (state.step > 0) { state.step--; applySteps(); }
  else if (state.i > 0) render(state.i - 1, true);
}

/* ---------- roteiro ----------
   s.roteiro é uma lista na ordem em que a aula acontece:
     "texto"                        bullet curto (até 6 palavras)
     { mostrar: "Saídas" }          próximo clique (→) revela esta parte do slide
     { pergunta: "...", resposta: "..." }   pergunta à turma, com a resposta ideal
   Cada { mostrar } abre um grupo novo, ligado ao data-step de mesmo número.
   No fim do último slide de cada bloco entra uma pausa para dúvidas
   (desligue com pausa: false no bloco). */
function gruposDoRoteiro(roteiro) {
  const gs = [{ passo: 0, mostrar: null, itens: [] }];
  (roteiro || []).forEach(it => {
    if (it && typeof it === "object" && "mostrar" in it) gs.push({ passo: gs.length, mostrar: it.mostrar, itens: [] });
    else gs[gs.length - 1].itens.push(it);
  });
  return gs;
}
function htmlItens(itens) {
  let out = "", lista = [];
  const fecha = () => { if (lista.length) { out += `<ul class="r-lista">${lista.join("")}</ul>`; lista = []; } };
  itens.forEach(it => {
    if (typeof it === "string") lista.push(`<li>${it}</li>`);
    else if (it && it.pergunta) {
      fecha();
      out += `<div class="r-perg"><span class="l">Pergunte</span><p class="q">${it.pergunta}</p>${it.resposta ? `<p class="r"><span>Resposta ideal</span>${it.resposta}</p>` : ""}</div>`;
    }
  });
  fecha();
  return out;
}
function renderNotes() {
  const s = SLIDES[state.i];
  const nxt = SLIDES[state.i + 1];
  const fimDoBloco = !nxt || nxt.b !== s.b;
  const pausa = fimDoBloco && BLOCOS[s.b].pausa !== false;
  const gs = gruposDoRoteiro(s.roteiro);
  const popBtn = popOpen() ? "" : `<button class="btn n-pop" id="popBtn" type="button" title="Fecha a lateral e abre o roteiro numa janela separada">Abrir em outra janela ↗</button>`;
  const fim = startMin[state.i] + s.min;
  const html = `
    ${popBtn}<p class="n-block">Bloco ${s.b + 1} de ${BLOCOS.length}: ${BLOCOS[s.b].nome}</p>
    <h3 class="n-title">${s.titulo}</h3>
    <p class="n-meta">${s.min} min · até ${fim} de ${TOTAL} min</p>
    ${gs.map(g => (g.mostrar === null && !g.itens.length) ? "" : `
      <section class="r-grupo" data-passo="${g.passo}">
        ${g.mostrar !== null ? `<p class="r-mostrar"><kbd>→</kbd>Mostrar: <b>${g.mostrar}</b></p>` : ""}
        ${htmlItens(g.itens)}
      </section>`).join("")}
    ${pausa ? `<p class="r-pausa"><b>Pausa</b>Dúvidas sobre “${BLOCOS[s.b].nome}”?</p>` : ""}
    ${nxt ? `<p class="n-next">Próximo: <strong>${nxt.titulo}</strong></p>` : `<p class="n-next">${AULA.fim || "Fim."}</p>`}`;
  const t = notesTarget();
  if (t) t.innerHTML = html;
  marcarRoteiro();
  if (popOpen()) updatePopBar();
}
/* destaca no roteiro o grupo do passo atual e o próximo clique */
function marcarRoteiro() {
  const t = notesTarget();
  if (!t) return;
  let atual = null;
  t.querySelectorAll(".r-grupo").forEach(g => {
    const p = +g.dataset.passo;
    g.classList.toggle("feito", p < state.step);
    g.classList.toggle("atual", p === state.step);
    g.classList.toggle("prox", p === state.step + 1);
    if (p === state.step) atual = g;
  });
  rolarPara(atual);
}
function rolarPara(el) {
  if (!el) return;
  const doc = el.ownerDocument, w = doc.defaultView, box = el.closest(".notes");
  const r = el.getBoundingClientRect();
  if (box && getComputedStyle(box).overflowY !== "visible" && box.scrollHeight > box.clientHeight + 4) {
    const b = box.getBoundingClientRect();
    if (r.top < b.top + 8 || r.bottom > b.bottom - 8) box.scrollTop += r.top - b.top - 96;
  } else if (doc !== document && (r.top < 70 || r.bottom > w.innerHeight)) {
    w.scrollBy(0, r.top - 110);
  }
}

function renderTimeline() {
  const cur = SLIDES[state.i].b;
  $("#timeline").innerHTML = BLOCOS.map((bl, b) => {
    const cls = b < cur ? "done" : b === cur ? "current" : "";
    let fillPct = 0;
    if (b === cur) {
      const first = SLIDES.findIndex(s => s.b === b);
      fillPct = ((startMin[state.i] - startMin[first]) / blocoMin[b]) * 100;
    }
    return `<button class="seg ${cls}" style="flex:${blocoMin[b]}" data-bloco="${b}" title="${bl.nome} (${blocoMin[b]} min)">
      <span class="fill" style="width:${fillPct}%"></span><span class="seg-label">${bl.nome}</span></button>`;
  }).join("");
}

/* escala do slide */
function fit() {
  const w = stage.clientWidth, h = stage.clientHeight || w * 9 / 16;
  const sc = Math.min(w / 1280, h / 720);
  const fw = 1280 * sc, fh = 720 * sc;
  frame.style.width = fw + "px"; frame.style.height = fh + "px";
  frame.style.left = (w - fw) / 2 + "px"; frame.style.top = (h - fh) / 2 + "px";
  slideEl.style.transform = `scale(${sc})`;
}
new ResizeObserver(fit).observe(stage);

/* interativo: mudanças. Funciona com qualquer elemento que tenha data-cell
   (células da matriz, camadas, peças do fluxo) e com cabeçalhos .mx-head. */
slideEl.addEventListener("click", (e) => {
  const b = e.target.closest("[data-mud]");
  if (!b) return;
  const lista = SLIDES[state.i].mudancas;
  if (!lista) return;
  const m = lista[+b.dataset.mud];
  const gone = m.gone || [];
  /* rótulos das etiquetas; uma aula pode trocar (ex.: { hit: "procure aqui" }) */
  const rot = Object.assign({ hit: "muda", novo: "novo", sai: "sai" }, m.rotulos);
  slideEl.querySelectorAll("[data-mud]").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
  slideEl.querySelectorAll(".mx-head, [data-cell]").forEach(c => {
    c.classList.remove("hit", "newin", "gone");
    c.querySelector(".tag")?.remove();
    const id = c.dataset.cell, col = c.dataset.col;
    let tag = "";
    if (gone.includes(col)) { c.classList.add("gone"); if (c.classList.contains("mx-head")) tag = rot.sai; }
    else if (id && (m.hit || []).includes(id)) { c.classList.add("hit"); tag = rot.hit; }
    else if (id && (m.novo || []).includes(id)) { c.classList.add("newin"); tag = rot.novo; }
    if (tag) c.insertAdjacentHTML("beforeend", `<span class="tag">${tag}</span>`);
  });
  const v = slideEl.querySelector("#verdict");
  v.textContent = m.txt; v.classList.remove("empty");
});

/* cronômetro */
function elapsedMs() { return state.timerAcc + (state.timerRunning ? Date.now() - state.timerStart : 0); }
function fmt(ms) { const t = Math.floor(ms / 1000); return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); }
function updateTimer() {
  if (popOpen()) updatePopBar();
  const btn = $("#timerBtn");
  if (!state.timerRunning && !state.timerAcc) { $("#timerTxt").textContent = "Iniciar aula"; $("#timerPlan").textContent = ""; btn.classList.remove("late"); return; }
  const ms = elapsedMs();
  $("#timerTxt").textContent = (state.timerRunning ? "" : "Pausado ") + fmt(ms);
  const planEnd = (startMin[state.i] + SLIDES[state.i].min) * 60000;
  $("#timerPlan").textContent = `de ${startMin[state.i] + SLIDES[state.i].min} min planejados`;
  btn.classList.toggle("late", ms > planEnd);
}
function toggleTimer() {
  if (state.timerRunning) { state.timerAcc += Date.now() - state.timerStart; state.timerRunning = false; }
  else { state.timerStart = Date.now(); state.timerRunning = true; }
  updateTimer();
}
setInterval(() => { if (state.timerRunning) updateTimer(); }, 1000);

/* painéis */
function setNotes(show, persist = true) {
  layout.classList.toggle("no-notes", !show);
  $("#notesBtn").setAttribute("aria-pressed", String(show || popOpen()));
  if (persist) { try { localStorage.setItem(CHAVE + "-notes", show ? "1" : "0"); } catch (e) {} }
  requestAnimationFrame(fit);
}
function renderMap() {
  $("#mapTotal").textContent = `${TOTAL} min no total, em ${BLOCOS.length} blocos`;
  $("#mapList").innerHTML = BLOCOS.map((bl, b) => `
    <section class="map-block"><h3><span class="n">${b + 1}</span>${bl.nome}<span class="t">${blocoMin[b]} min</span></h3><ol>
    ${SLIDES.map((s, i) => s.b === b ? `<li><button data-go="${i}" class="${i === state.i ? "here" : ""}"><span class="i">${i + 1}</span>${s.titulo}<span class="m">${s.min} min</span></button></li>` : "").join("")}
    </ol></section>`).join("");
}
function setMap(show) {
  const m = $("#map");
  if (show) { renderMap(); m.hidden = false; m.querySelector("[data-go].here, [data-go]")?.focus(); }
  else m.hidden = true;
  $("#mapBtn").setAttribute("aria-pressed", String(show));
}
function setPresent(on) {
  document.body.classList.toggle("present", on);
  if (on) { try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch (e) {} }
  else if (document.fullscreenElement) { try { document.exitFullscreen(); } catch (e) {} }
  requestAnimationFrame(fit);
}
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && document.body.classList.contains("present")) setPresent(false); });

/* roteiro em janela separada */
function popOpen() { return !!(state.pop && !state.pop.closed); }
function notesTarget() { return popOpen() ? state.pop.document.getElementById("popNotes") : $("#notes"); }
function updatePopBar() {
  const d = state.pop.document;
  const c = d.getElementById("popCount");
  if (c) c.textContent = `${state.i + 1} / ${SLIDES.length}`;
  const tt = d.getElementById("popTimer");
  if (!tt) return;
  if (!state.timerRunning && !state.timerAcc) { tt.textContent = "Iniciar aula"; tt.classList.remove("late"); return; }
  const ms = elapsedMs(), planMin = startMin[state.i] + SLIDES[state.i].min;
  tt.textContent = (state.timerRunning ? "" : "Pausado ") + fmt(ms) + " de " + planMin + " min";
  tt.classList.toggle("late", ms > planMin * 60000);
}
function popWarn() {
  $("#notes").querySelector(".n-warn")?.remove();
  $("#notes").insertAdjacentHTML("afterbegin", '<p class="n-warn">O navegador bloqueou a janela nova. Libere pop-ups para esta página e tente de novo.</p>');
}
function openPop() {
  let w = null;
  try { w = window.open("", CHAVE + "-roteiro", "popup,width=520,height=860"); } catch (e) {}
  if (!w) { popWarn(); return; }
  try {
    const head = [...document.querySelectorAll('link[rel="stylesheet"]')].map(l => `<link rel="stylesheet" href="${l.href}">`).join("")
      + [...document.querySelectorAll("style")].map(st => st.outerHTML).join("");
    const d = w.document;
    d.open();
    d.write(`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Roteiro — Aula ${NUM}</title>${head}</head><body class="popwin">`
      + `<div class="pop-bar"><button class="btn" id="popPrev" aria-label="Voltar">‹</button><span class="count" id="popCount"></span><button class="btn" id="popNext" aria-label="Avançar">›</button>`
      + `<button class="btn timer" id="popTimer" title="Iniciar ou pausar o cronômetro (T)"></button>`
      + `<button class="btn" id="popBack" title="Fecha esta janela e volta o roteiro para a lateral">Voltar para a lateral</button></div>`
      + `<aside class="notes pop" id="popNotes" aria-label="Roteiro do tutor"></aside></body></html>`);
    d.close();
    if (document.documentElement.dataset.theme) d.documentElement.dataset.theme = document.documentElement.dataset.theme;
    d.getElementById("popPrev").onclick = prev;
    d.getElementById("popNext").onclick = next;
    d.getElementById("popTimer").onclick = toggleTimer;
    d.getElementById("popBack").onclick = () => w.close();
    d.addEventListener("keydown", onKey);
    w.addEventListener("pagehide", onPopClosed);
  } catch (e) { try { w.close(); } catch (_) {} popWarn(); return; }
  state.pop = w;
  clearInterval(state.popPoll);
  state.popPoll = setInterval(() => { if (state.pop && state.pop.closed) onPopClosed(); }, 700);
  setNotes(false, false);
  renderNotes();
  updatePopBar();
  w.focus();
}
function onPopClosed() {
  if (!state.pop) return;
  state.pop = null;
  clearInterval(state.popPoll);
  setNotes(true, false);
  renderNotes();
}
window.addEventListener("pagehide", () => { if (popOpen()) state.pop.close(); });

/* eventos */
$("#nextBtn").onclick = next;
$("#prevBtn").onclick = prev;
$("#timerBtn").onclick = toggleTimer;
$("#notesBtn").onclick = () => { if (popOpen()) state.pop.focus(); else setNotes(layout.classList.contains("no-notes")); };
$("#notes").addEventListener("click", (e) => { if (e.target.closest("#popBtn")) openPop(); });
$("#mapBtn").onclick = () => setMap($("#map").hidden);
$("#mapClose").onclick = () => setMap(false);
$("#presentBtn").onclick = () => setPresent(true);
$("#timeline").addEventListener("click", (e) => {
  const b = e.target.closest("[data-bloco]"); if (!b) return;
  render(SLIDES.findIndex(s => s.b === +b.dataset.bloco));
});
$("#mapList").addEventListener("click", (e) => {
  const b = e.target.closest("[data-go]"); if (!b) return;
  render(+b.dataset.go); setMap(false);
});
slideEl.addEventListener("dblclick", (e) => { if (!e.target.closest("button")) next(); });

function onKey(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (!$("#map").hidden) { if (k === "Escape" || k === "m" || k === "M") setMap(false); return; }
  if (["ArrowRight", "PageDown", " "].includes(k)) { e.preventDefault(); next(); }
  else if (["ArrowLeft", "PageUp"].includes(k)) { e.preventDefault(); prev(); }
  else if (k === "n" || k === "N") { if (popOpen()) state.pop.focus(); else setNotes(layout.classList.contains("no-notes")); }
  else if (k === "m" || k === "M") setMap(true);
  else if (k === "p" || k === "P") setPresent(!document.body.classList.contains("present"));
  else if (k === "t" || k === "T") toggleTimer();
  else if (k === "Escape") setPresent(false);
  else if (k === "Home") render(0);
  else if (k === "End") render(SLIDES.length - 1);
}
document.addEventListener("keydown", onKey);

function fromHash() {
  const m = /^#slide-(\d+)$/.exec(location.hash);
  return m ? Math.max(0, Math.min(SLIDES.length - 1, +m[1] - 1)) : 0;
}
window.addEventListener("hashchange", () => { const i = fromHash(); if (i !== state.i) render(i); });

let notesPref = true;
try { notesPref = localStorage.getItem(CHAVE + "-notes") !== "0"; } catch (e) {}
setNotes(notesPref && window.innerWidth > 640);
render(fromHash());
fit();

/* acesso para depuração e testes */
window.Apresentacao = { state, next, prev, render, applySteps, SLIDES, TOTAL };
})();
