/* =====================================================================
   O servidor da demo da Aula 03.

   É um servidor de verdade, só que roda dentro do navegador, como um
   service worker: ele recebe os pedidos HTTP que a tela faz para
   api/<versao>/fechamentos e responde com status e corpo em JSON.
   Por isso cada pedido aparece na aba Rede (F12), como num sistema real.

   Três versões, para os problemas da aula:
     ia         o que a IA fez quando ninguém disse onde guardar:
                uma lista, na memória. Reiniciou, sumiu. (problemas 1 e 2)
     virgula    a IA depois do pedido “aceita vírgula no total”: troca a
                vírgula por ponto e lê o número. “1.234,50” vira 1.234,
                e o resumo mostra R$ 1,23. (problema 3)
     corrigida  grava no banco (IndexedDB, o banco que vem no navegador)
                e só responde 201 depois que o banco confirmou.
   A diferença da tela está no index.html.
   ===================================================================== */
const LOJAS = ["Centro", "Barra", "Jardim", "Vila Nova", "Porto"];
const LATENCIA = 400; // ms: a rede de verdade não é instantânea

let memoria = { ia: [], virgula: [] }; // versões da IA: uma lista, na memória

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

/* bastidores da aula: reiniciar o servidor (apaga a memória) e limpar o banco */
self.addEventListener("message", (e) => {
  const responder = (txt) => e.source && e.source.postMessage(txt);
  if (e.data === "reiniciar") { memoria = { ia: [], virgula: [] }; responder("reiniciado"); }
  if (e.data === "limpar-banco") e.waitUntil(noBanco.limpar().then(() => responder("banco-limpo")));
});

self.addEventListener("fetch", (e) => {
  const rota = new URL(e.request.url).pathname.match(/\/api\/(ia|virgula|corrigida)\/fechamentos$/);
  if (rota) e.respondWith(atender(rota[1], e.request));
});

const json = (status, corpo) => new Response(JSON.stringify(corpo), {
  status, headers: { "Content-Type": "application/json; charset=utf-8" }
});
const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function atender(versao, req) {
  await espera(LATENCIA);
  const guardar = versao === "corrigida" ? noBanco : naMemoria(versao);
  try {
    if (req.method === "GET") return json(200, await guardar.listar());
    if (req.method !== "POST") return json(405, { erro: "método não aceito" });

    let f;
    try { f = await req.json(); } catch { return json(400, { erro: "corpo inválido: mande JSON" }); }

    /* regras */
    if (!LOJAS.includes(f.loja)) return json(400, { erro: "loja desconhecida" });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f.data || "")) return json(400, { erro: "data inválida (exemplo: 2026-12-12)" });
    let total;
    if (versao === "virgula") {
      /* a correção da IA para “aceita vírgula”: “1.234,50” → “1.234.50” → 1.234 */
      total = parseFloat(String(f.total ?? "").replace(",", "."));
      if (isNaN(total) || total < 0) return json(400, { erro: "total inválido" });
    } else {
      if (!/^\d+(\.\d{1,2})?$/.test(String(f.total ?? "").trim())) return json(400, { erro: "total inválido (exemplo: 1234.50)" });
      total = Number(f.total);
    }

    const novo = { loja: f.loja, data: f.data, total };
    await guardar.gravar(novo);
    return json(201, novo);
  } catch (erro) {
    return json(500, { erro: "o servidor falhou: " + (erro && erro.message || erro) });
  }
}

/* versões da IA: cada uma com a sua lista, na memória */
const naMemoria = (versao) => ({
  listar: async () => memoria[versao],
  gravar: async (f) => { memoria[versao].push(f); }
});

/* versão corrigida */
function abrirBanco() {
  return new Promise((ok, falha) => {
    const r = indexedDB.open("padarias-da-marcia", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("fechamentos", { autoIncrement: true });
    r.onsuccess = () => ok(r.result);
    r.onerror = () => falha(r.error);
  });
}
function noStore(modo, fazer) {
  return abrirBanco().then((db) => new Promise((ok, falha) => {
    const t = db.transaction("fechamentos", modo);
    const q = fazer(t.objectStore("fechamentos"));
    t.oncomplete = () => ok(q && q.result);
    t.onerror = () => falha(t.error);
  }));
}
const noBanco = {
  listar: () => noStore("readonly", (s) => s.getAll()),
  gravar: (f) => noStore("readwrite", (s) => s.add(f)),
  limpar: () => noStore("readwrite", (s) => s.clear())
};
