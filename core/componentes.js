/* =====================================================================
   CAMADA DE FUNCIONALIDADES — componentes de slide
   Funções que devolvem HTML pronto, para o conteúdo não repetir markup.
   No conteudo.js de cada aula: const C = Componentes;
   ===================================================================== */
(function () {
  const C = {};

  /* Cadeia de etiquetas ligadas por setas.
     itens: [["Entradas", "in"], ["Regras", "rule"], ["Saídas", "out"]]
     tipos: in, rule, out, resp */
  C.cadeia = (itens) =>
    `<div class="cadeia" aria-hidden="true">${itens.map(([t, tipo], i) =>
      `${i ? '<span class="arrow-r"></span>' : ""}<span class="k ${tipo || "rule"}">${t}</span>`).join("")}</div>`;

  /* Camadas empilhadas, cada uma com o que faz e o que não faz.
     lista: [{ id, nome, cor, faz, nao }]   cor: 1, 2 ou 3 (--layer-N do tema)
     opcoes.passos: revela uma camada por vez (data-step)
     Cada camada tem data-cell="id", então funciona com C.mudancas. */
  C.camadas = (lista, opcoes = {}) =>
    `<div class="layers">${lista.map((c, i) =>
      `<div class="layer L-${c.cor || i + 1}" data-cell="${c.id}"${opcoes.passos ? ` data-step="${i + 1}"` : ""}>
        <h4>${c.nome}</h4><p class="faz">${c.faz}</p><p class="nao">${c.nao || ""}</p>
      </div>`).join("")}</div>`;

  /* Fluxo de peças: cada uma com responsabilidade, entrada e saída.
     pecas: [{ id, nome, faz, entra, sai }]
     Cada peça tem data-cell="id", então funciona com C.mudancas. */
  C.fluxo = (pecas) =>
    `<div class="flow">${pecas.map((p, i) => `${i ? '<div class="arrow-r" aria-hidden="true"></div>' : ""}
      <div class="piece" data-piece="${p.id}" data-cell="${p.id}">
        <div class="piece-name">${p.nome}</div>
        <div class="piece-does">${p.faz}</div>
        <div class="piece-io"><span class="lbl">entra</span><span class="k in sm">${p.entra}</span><span class="lbl">sai</span><span class="k out sm">${p.sai}</span></div>
      </div>`).join("")}</div>`;

  /* Matriz colunas × linhas (ex.: peças do fluxo × camadas).
     cfg: { colunas: [{id, nome}], linhas: [{id, nome, cor}], celulas: { linha: { coluna: "texto" } }, vazio: "texto" }
     opcoes.passos: revela uma linha por vez (data-step).
     Cada célula recebe data-cell="linha-coluna", usado por C.mudancas. */
  C.matriz = (cfg, opcoes = {}) => {
    const cols = cfg.colunas.length;
    const head = `<div></div>` + cfg.colunas.map(c => `<div class="mx-head" data-col="${c.id}">${c.nome}</div>`).join("");
    const rows = cfg.linhas.map((l, r) => {
      const st = opcoes.passos ? ` data-step="${r + 1}"` : "";
      return `<div class="mx-label L-${l.cor || r + 1}"${st}>${l.nome}</div>` + cfg.colunas.map(c => {
        const t = (cfg.celulas[l.id] || {})[c.id];
        return `<div class="mx-cell${t ? "" : " empty"}" data-cell="${l.id}-${c.id}" data-col="${c.id}"${st}>${t || cfg.vazio || "—"}</div>`;
      }).join("");
    }).join("");
    return `<div class="mx" style="grid-template-columns:130px repeat(${cols}, 1fr)">${head}${rows}</div>`;
  };

  /* Botões de "e se mudar?" que destacam células da matriz.
     lista: [{ t, hit: [células], novo: [células], gone: [colunas], txt, rotulos }]
     rotulos (opcional) troca o texto das etiquetas, que por padrão é
     { hit: "muda", novo: "novo", sai: "sai" }. Ex.: num diagnóstico,
     { hit: "procure aqui" }.
     O slide precisa ter mudancas: lista (o motor lê de lá). */
  C.mudancas = (lista, dica = "Escolha uma mudança.") =>
    `<div class="rules" role="group" aria-label="Mudanças">
      ${lista.map((m, i) => `<button type="button" data-mud="${i}" aria-pressed="false">${m.t}</button>`).join("")}
    </div>
    <p class="verdict empty" id="verdict" aria-live="polite">${dica}</p>`;

  /* As três abstrações do curso, lado a lado: a caixa, o fluxo e as camadas.
     itens: [{ tipo: "caixa" | "fluxo" | "camadas", nome, q, d, ex }]
       q = a pergunta que a abstração responde; d = descrição; ex = exemplo
     opcoes.passos: revela um cartão por vez (data-step)
     opcoes.texto: "d" (padrão) ou "ex", qual linha mostrar abaixo da pergunta
     opcoes.destaque: tipo do cartão a destacar
     O desenho pequeno de cada cartão vem do tipo; as palavras vêm do conteúdo. */
  const MINI = {
    caixa: `<span class="k in sm">entra</span><span class="arrow-r"></span><span class="k rule sm">regras</span><span class="arrow-r"></span><span class="k out sm">sai</span>`,
    fluxo: `<i></i><span class="arrow-r"></span><i></i><span class="arrow-r"></span><i></i><span class="arrow-r"></span><i></i>`,
    camadas: `<b class="L-1"></b><b class="L-2"></b><b class="L-3"></b>`
  };
  C.abstracoes = (itens, opcoes = {}) =>
    `<div class="abs">${itens.map((it, i) =>
      `<div class="abs-card${it.tipo === opcoes.destaque ? " on" : ""}"${opcoes.passos ? ` data-step="${i + 1}"` : ""}>
        <span class="abs-n">${i + 1} de ${itens.length}</span>
        <div class="abs-mini ${it.tipo}" aria-hidden="true">${MINI[it.tipo] || ""}</div>
        <h4>${it.nome}</h4>
        <p class="q">${it.q}</p>
        <p class="d">${opcoes.texto === "ex" ? it.ex : it.d}</p>
      </div>`).join("")}</div>`;

  /* Trilha do curso: cartões numerados em sequência (ex.: as 8 semanas).
     itens: [{ n, titulo, sub }]
     opcoes.passos: revela um cartão por vez (data-step)
     opcoes.destaque: n do cartão a destacar
     opcoes.colunas: quantos por linha (padrão 4) */
  C.trilha = (itens, opcoes = {}) =>
    `<ol class="trilha" style="grid-template-columns:repeat(${opcoes.colunas || 4}, 1fr)">${itens.map((it, i) =>
      `<li class="${it.n === opcoes.destaque ? "on" : ""}"${opcoes.passos ? ` data-step="${i + 1}"` : ""}>
        <span class="tn">${String(it.n).padStart(2, "0")}</span>
        <b>${it.titulo}</b>${it.sub ? `<small>${it.sub}</small>` : ""}
      </li>`).join("")}</ol>`;

  window.Componentes = C;

  /* Registro da aula: o conteudo.js chama Aula.definir({...}) */
  window.Aula = {
    definir(dados) { window.AULA = dados; }
  };
})();
