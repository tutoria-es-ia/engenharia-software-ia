/* =====================================================================
   CAMADA DE CONTEÚDO — Aula 03: Como um sistema funciona

   RASCUNHO v2 (12/12/2026). Segunda aula orientada a problema, e a
   primeira técnica. Os problemas agora são objetivos: quatro relatos de
   bug que todo dev júnior recebe, cada um com uma causa que dá para achar.
   (A v1, só com os problemas 1 e 2, está na branch aula-03-rascunho-v1.)
     Problema 1, “Cliquei e não aconteceu nada.”
       → o caminho de um clique (tela, requisição, servidor, banco,
         resposta), HTTP e status, e a aba Rede como primeira pista.
     Problema 2, “Eu salvei. Sumiu.”
       → onde o dado está em cada etapa, memória × banco, persistir.
     Problema 3, “O total não bate.”
       → a forma do dado em cada caixa, o contrato da API, tipos no banco.
     Problema 4, “A mensagem de segunda não chegou.”
       → um caminho sem clique (agendador), SQL, o servidor como cliente
         da API de outra empresa, e o log como pista quando não há tela.
   Eles se dividem entre as duas metades da pergunta norteadora do plano:
     “Onde está a informação em cada etapa (2 e 4) e quem é responsável
      por processá-la (1 e 3)?”

   Um caso do começo ao fim: as padarias da Márcia, a mesma da Aula 02.
   A fatia 2 trocou a planilha por uma tela: cada gerente digita o
   fechamento do dia no celular. Dois recados chegam:
     - o Centro digitou “1.234,50”; o servidor recusou (400) e a tela
       não mostrou nada;
     - a Barra recebeu 201 e “Enviado”, mas o servidor guardou numa lista
       na memória; reiniciou no domingo, e na segunda o resumo mostrou
       “sem dados” (o C2 da Aula 02 pegou o erro);
     - a IA “aceitou vírgula” trocando vírgula por ponto, e “1.234,50”
       virou 1.234: o resumo mostrou R$ 1,23;
     - três meses depois, a chave da API de mensagens venceu (401), e o
       resumo de segunda falhou sem avisar ninguém.
   Nunca use um tema do cardápio do desafio como exemplo.

   Demo ao vivo: experimento/ (o app do gerente, com um servidor de
   verdade rodando num service worker). ?versao=ia tem os bugs dos
   problemas 1 e 2; ?versao=virgula, o do problema 3; ?versao=corrigida,
   nenhum. Precisa do site ou de um servidor local.

   Confira com: node ferramentas/verificar.js 03
   ===================================================================== */
(function () {
const C = Componentes;

const BLOCOS = [
  { nome: "Defesa do Desafio 02", pausa: false },
  { nome: "Abertura", pausa: false },
  { nome: "Problema 1: nada aconteceu" },
  { nome: "Problema 2: salvei e sumiu" },
  { nome: "Problema 3: não bate" },
  { nome: "Problema 4: não chegou" },
  { nome: "E a IA nisso?", pausa: false },
  { nome: "Palavras de hoje" },
  { nome: "Desafio 03" }
];

const REPO_TURMA = "github.com/tutoria-es-ia/turma-piloto";

/* As três caixas da Aula 01 (Tela, Regras, Dados), agora com endereço */
const POSTOS = [
  { id: "tela",     cor: 1, nome: "Tela",     tec: "front-end",      onde: "no celular do gerente",     faz: "Mostra o formulário e recebe o que ele digita." },
  { id: "servidor", cor: 2, nome: "Servidor", tec: "back-end",       onde: "longe, na empresa", faz: "Recebe o pedido e aplica as regras." },
  { id: "banco",    cor: 3, nome: "Banco",    tec: "banco de dados", onde: "junto do servidor",         faz: "Guarda o dado, mesmo com tudo desligado." }
];
const posto = (p, passo, curto) =>
  `<div class="posto L-${p.cor}" data-cell="${p.id}"${passo ? ` data-step="${passo}"` : ""}>
    ${curto ? "" : `<span class="onde">${p.onde}</span>`}
    <h4>${p.nome}</h4><span class="tec">${p.tec}</span>
    ${curto ? "" : `<p>${p.faz}</p>`}
  </div>`;

/* Problema 1: o que a aba Rede mostrou → em que caixa procurar */
const PROCURE = { hit: "procure aqui", novo: "e aqui" };
const PISTAS = [
  { t: "Nenhum pedido saiu", hit: ["tela"], rotulos: PROCURE,
    txt: "O clique nem virou pedido. Procure na Tela: o botão chama alguma coisa? Tem erro em vermelho na aba Console (onde a tela anota os erros dela)?" },
  { t: "Voltou 4xx", hit: ["servidor"], novo: ["tela"], rotulos: PROCURE,
    txt: "O servidor recusou e disse por quê: leia o corpo da resposta. Se a regra está certa, a Tela precisa mostrar o motivo. Foi o caso do Centro." },
  { t: "Voltou 5xx", hit: ["servidor"], novo: ["banco"], rotulos: PROCURE,
    txt: "O servidor quebrou no meio. A pista não está no navegador: está no log do servidor, o diário onde ele anota cada erro. Às vezes, quem falhou foi o banco." },
  { t: "Voltou 2xx, tela parada", hit: ["tela"], rotulos: PROCURE,
    txt: "O pedido foi e voltou certo. A Tela recebeu a resposta e não fez nada com ela." }
];

/* Problema 2: onde o dado pode estar, e o que apaga cada lugar */
const LUGARES = [
  { id: "tela",    cor: 1, nome: "Na tela",                d: "o formulário preenchido" },
  { id: "rede",    cor: 0, nome: "Na requisição",          d: "viajando pela rede" },
  { id: "memoria", cor: 2, nome: "Na memória do servidor", d: "uma lista no código" },
  { id: "banco",   cor: 3, nome: "No banco",               d: "uma linha numa tabela" }
];
const SOME = { hit: "some" };
const EVENTOS = [
  { t: "Recarregou a página", hit: ["tela"], rotulos: SOME,
    txt: "Some o que estava só na tela. O que já está no banco volta quando a página pede de novo." },
  { t: "A internet caiu no envio", hit: ["rede"], rotulos: SOME,
    txt: "O pedido não chegou. Sem resposta, a tela não pode dizer “Enviado”." },
  { t: "O servidor reiniciou", hit: ["memoria"], rotulos: SOME,
    txt: "Some tudo o que estava só na memória dele. Foi o que aconteceu com a Barra." },
  { t: "Desligaram tudo", hit: ["tela", "rede", "memoria"], rotulos: SOME,
    txt: "Só o banco continua. É isso que “persistir” quer dizer." }
];

/* Problema 3: o mesmo número em cada caixa, depois que a IA “aceitou vírgula”.
   passo 1 mostra o começo e o fim; o meio aparece depois da turma prever. */
const ESTEIRA = [
  { onde: "Tela",       cor: 1, passo: 1, dado: `1.234,50`,                         tipo: "texto que o gerente digitou" },
  { onde: "Requisição", cor: 0, passo: 2, dado: `"total": "1.234,50"`,              tipo: "texto, dentro do JSON" },
  { onde: "Servidor",   cor: 2, passo: 3, culpa: true,
    dado: `"1.234,50".replace(",", ".")  →  "1.234.50"<br>parseFloat("1.234.50")      →  1.234`,
    tipo: "a correção da IA" },
  { onde: "Banco",      cor: 3, passo: 4, dado: `total REAL  →  1.234`,             tipo: "número com casas decimais" },
  { onde: "Resumo",     cor: 1, passo: 1, dado: `R$&nbsp;1,23`,                     tipo: "o que a Márcia leu na segunda" }
];

/* Problema 4: o log do servidor na segunda de manhã */
const LOG = [
  { passo: 1, t: "08:00:00", quem: "agendador", txt: "resumo da semana: começou" },
  { passo: 1, t: "08:00:00", quem: "banco    ", txt: "5 lojas somadas" },
  { passo: 2, t: "08:00:01", quem: "mensagens", txt: `POST /v1/mensagens → 401 {"erro": "token expirado"}`, erro: true },
  { passo: 3, t: "08:00:01", quem: "agendador", txt: "resumo da semana: falhou" }
];

/* Palavras de hoje: viram o glossário da turma (sugestão da issue #3) */
const PALAVRAS = [
  ["Front-end",      "O que roda no aparelho de quem usa."],
  ["Back-end",       "O que roda no servidor: as regras."],
  ["Requisição",     "O pedido de um sistema a outro."],
  ["Resposta",       "O que volta, com status 2xx, 4xx, 5xx."],
  ["HTTP",           "O idioma dos pedidos na web."],
  ["JSON",           "Dados em texto: nome e valor."],
  ["API",            "Os pedidos que um sistema aceita."],
  ["Contrato",       "O combinado da API, por escrito."],
  ["Banco de dados", "Onde o dado fica, em tabelas."],
  ["SQL",            "A língua para pedir dados ao banco."],
  ["Persistir",      "Guardar de um jeito que sobrevive."],
  ["Agendador",      "Um relógio que dispara uma ação."],
  ["Log",            "O diário do servidor, com os erros."],
  ["Token",          "A chave para entrar em outro sistema."]
];

/* Desafio 03 (proposta): as cinco entregas e a pergunta de cada uma */
const ENTREGAS = [
  { nome: "A fatia 2",            q: "Alguém já usa?",         d: "Da tela ao banco, com todos os critérios passando." },
  { nome: "O mapa do caminho",    q: "Por onde o dado passa?", d: "Tela, requisição, servidor, banco e resposta: o arquivo de cada passo." },
  { nome: "Onde pode quebrar",    q: "Como eu saberia?",       d: "Em cada caixa, uma falha e o que apareceria na aba Rede ou no log." },
  { nome: "Palavras",             q: "Com as suas palavras?",  d: "Três palavras da aula, explicadas por você, para o glossário." },
  { nome: "Diário de construção", q: "Como você achou?",       d: "Continua. Com uma investigação: o que parou e como achou a caixa." }
];

const SLIDES = [
  /* ---------------- Bloco 1: Defesa do Desafio 02 ---------------- */
  { b: 0, min: 1, titulo: "Capa",
    capa: {
      titulo: "Como um sistema<br>funciona",
      lead: "Siga o dado: da tela ao banco, e de volta."
    },
    roteiro: [
      "Primeiro, a defesa",
      "Depois, dois relatos de bug",
      "Dúvida: no chat, a qualquer hora"
    ] },

  { b: 0, min: 29, titulo: "Defesa do Desafio 02",
    html: `
      <h2 class="s-title" style="max-width:none">Primeiro, a defesa do Desafio 02.</h2>
      <div class="s-body">
        <div class="defesa">
          <div data-step="1"><span class="n">1</span><span class="min">5 min</span><h4>Apresentação</h4><p>A dor, o escopo e a fatia 1 rodando. Eu escolho um critério; você mostra ele passando e onde está no código.</p></div>
          <div data-step="2"><span class="n">2</span><span class="min">5 min</span><h4>Stakeholders</h4><p>O colega e eu usamos a sua fatia 1 e dizemos o que achamos. É o termômetro da fatia 2.</p></div>
          <div data-step="3"><span class="n">3</span><span class="min">5 min</span><h4>“Só mais uma coisinha”</h4><p>O cliente pede algo novo. Agora ou depois? Por quê? Que story muda?</p></div>
        </div>
        <p class="s-foot">15 minutos por pessoa, com o cronômetro à vista. O feedback longo vai por escrito, no PR.</p>
      </div>`,
    roteiro: [
      "Semana passada: 1 hora. Hoje: 30",
      "Cronômetro à vista: 5, 5, 5",
      { mostrar: "Apresentação" },
      "Eu escolho um critério",
      "Passando, e onde no código",
      { pergunta: "Quando clica, por onde passa?", resposta: "Sem certa: guardar para a aula de hoje." },
      { mostrar: "Stakeholders" },
      "O colega usa a fatia",
      "Anotem: isso decide a fatia 2",
      { mostrar: "Só mais uma coisinha" },
      "Agora ou depois, com motivo",
      "Feedback longo: no PR, depois"
    ] },

  /* ---------------- Bloco 2: Abertura ---------------- */
  { b: 1, min: 3, titulo: "Quatro recados da Márcia",
    html: `
      <h2 class="s-title" style="max-width:none">A Márcia voltou. Com quatro recados.</h2>
      <p class="s-lead" style="max-width:none">A fatia 2 trocou a planilha por uma tela no celular do gerente. Toda segunda, às 8h, o resumo chega sozinho.</p>
      <div class="s-body">
        <div class="recados quatro">
          <div class="recado" data-step="1"><span class="de">Gerente do Centro · sábado, 21h40</span><p>Cliquei em Enviar e não aconteceu nada. Tentei cinco vezes.</p></div>
          <div class="recado" data-step="2"><span class="de">Márcia · segunda, 8h02</span><p>A Barra apareceu “sem dados”. O gerente jura que a tela disse “Enviado”.</p></div>
          <div class="recado" data-step="3"><span class="de">Márcia · na segunda seguinte, 8h10</span><p>O Centro vendeu R$&nbsp;1,23 no sábado? Foi o melhor dia do mês.</p></div>
          <div class="recado" data-step="4"><span class="de">Márcia · numa segunda de março, 8h30</span><p>Hoje o resumo não chegou. Ninguém mexeu em nada.</p></div>
        </div>
      </div>`,
    roteiro: [
      "A Márcia da semana passada",
      "Fatia 2: tela do fechamento",
      "Resumo de segunda: automático",
      { mostrar: "Recado do Centro" },
      "Relato de bug real: vago",
      { mostrar: "Barra sem dados" },
      "“Sem dados”: o C2 funcionou",
      { mostrar: "R$ 1,23" },
      "Número errado, sem erro nenhum",
      { mostrar: "O resumo não chegou" },
      "Ninguém clicou em nada",
      { pergunta: "O que vocês fazem primeiro?", resposta: "Sem certa. O comum: abrir o código ou pedir à IA." },
      "Hoje: descobrir onde parou"
    ] },

  { b: 1, min: 2, titulo: "Pergunta norteadora",
    html: `
      <div class="s-mark"><span>Pergunta norteadora de hoje</span></div>
      <div class="s-body">
        <p class="norte"><span class="sub p2" data-step="2">Onde está a informação em cada etapa</span> e <span class="sub p1" data-step="1">quem é responsável por processá-la</span>?</p>
        <div class="probs">
          <div class="prob p1" data-step="1"><span class="n">Problema 1 de 4</span><h4>“Cliquei e não aconteceu nada.”</h4></div>
          <div class="prob p2" data-step="2"><span class="n">Problema 2 de 4</span><h4>“Eu salvei. Sumiu.”</h4></div>
          <div class="prob p1" data-step="3"><span class="n">Problema 3 de 4</span><h4>“O total não bate.”</h4></div>
          <div class="prob p2" data-step="4"><span class="n">Problema 4 de 4</span><h4>“A mensagem de segunda não chegou.”</h4></div>
        </div>
      </div>`,
    roteiro: [
      "Ler a pergunta inteira",
      "Duas metades, quatro problemas",
      { mostrar: "“Quem é responsável”" },
      "Problema 1: achar a caixa",
      { mostrar: "“Onde está a informação”" },
      "Problema 2: onde o dado estava",
      { mostrar: "Problema 3" },
      "Quem converte o dado",
      { mostrar: "Problema 4" },
      "Onde parou, sem tela",
      "Todo júnior recebe os quatro",
      { pergunta: "Alguém já viveu um desses?", resposta: "Sem certa: o chamado duplicado conta." }
    ] },

  /* ---------------- Bloco 3: Problema 1, nada aconteceu ---------------- */
  { b: 2, min: 4, titulo: "Um clique faz uma viagem",
    html: `
      <h2 class="s-title" style="max-width:none">Um clique faz uma viagem.</h2>
      <div class="s-body">
        <div class="trilho">
          ${posto(POSTOS[0], 1)}
          <div class="rede">
            <div class="via ida" data-step="2"><span class="rot">requisição</span><i class="seta"></i><code>POST /fechamentos</code><small>o pedido viaja em HTTP, o idioma da web</small></div>
            <div class="via volta" data-step="5"><span class="rot">resposta</span><i class="seta"></i><code>201 Criado</code><small>sempre volta, com um status</small></div>
          </div>
          ${posto(POSTOS[1], 3)}
          <div class="liga" data-step="4" aria-hidden="true"><span>grava</span><i></i><span>lê</span></div>
          ${posto(POSTOS[2], 4)}
        </div>
        <div class="callout info" data-step="6"><b>As camadas da Aula 01 ganharam endereço.</b> Tela, Regras e Dados moram em lugares diferentes e conversam pela rede.</div>
      </div>`,
    roteiro: [
      "Volta ao clique do Centro",
      { pergunta: "Onde o clique acontece?", resposta: "No celular do gerente: na tela." },
      { mostrar: "Tela" },
      "Front-end: roda no aparelho",
      { mostrar: "Requisição" },
      "O clique vira um pedido",
      "HTTP: o idioma do pedido",
      { pergunta: "Para onde vai o pedido?", resposta: "Para o servidor, longe dali." },
      { mostrar: "Servidor" },
      "Back-end: aplica as regras",
      { mostrar: "Banco" },
      "Guarda mesmo desligado",
      { mostrar: "Resposta" },
      "Sempre volta uma resposta",
      { mostrar: "Camadas ganharam endereço" },
      "Tela, Regras, Dados: Aula 01",
      "Cada passo: entra, decide, sai",
      "As macrochains da semana passada"
    ] },

  { b: 2, min: 3, titulo: "O que o servidor respondeu?",
    html: `
      <h2 class="s-title" style="max-width:none;margin-bottom:12px">O que o servidor respondeu?</h2>
      <div class="s-body">
        <div class="ao-vivo">
          <div class="fone"><iframe src="experimento/index.html?versao=ia&amp;embutido=1" title="App do fechamento do dia, na versão que a IA fez" loading="lazy"></iframe><span class="fone-cap"><b>F12</b>, aba <b>Rede</b></span></div>
          <div class="raio-x">
            <div class="msg" data-step="1">
              <span class="k in sm">requisição</span>
              <dl>
                <dt>método</dt><dd><code>POST</code> criar &nbsp;·&nbsp; <code>GET</code> buscar</dd>
                <dt>endereço</dt><dd><code>/fechamentos</code></dd>
                <dt>corpo</dt><dd><pre>{ "loja": "Centro", "data": "2026-12-12",
  "total": "1.234,50" }</pre></dd>
              </dl>
              <small><b>API</b>: os pedidos que o servidor aceita. <b>JSON</b>: o formato do corpo, nome e valor.</small>
            </div>
            <div class="msg" data-step="2">
              <span class="k out sm">resposta</span>
              <dl>
                <dt>status</dt><dd><code>400</code> pedido inválido</dd>
                <dt>corpo</dt><dd><pre>{ "erro": "total inválido (exemplo: 1234.50)" }</pre></dd>
              </dl>
            </div>
            <div class="codigos" data-step="3"><span><b>2xx</b> deu certo</span><span><b>4xx</b> o pedido veio errado</span><span><b>5xx</b> o servidor quebrou</span></div>
          </div>
        </div>
        <div class="callout" data-step="4"><b>O servidor disse não, e disse por quê.</b> A tela recebeu a resposta e não mostrou nada.</div>
      </div>`,
    roteiro: [
      "Ao vivo: o app do gerente",
      "Total “1.234,50”, Enviar",
      "Nada acontece. Bug reproduzido",
      "F12, aba Rede, clicar de novo",
      { mostrar: "A requisição" },
      "Método, endereço, corpo",
      "API: pedidos que o servidor aceita",
      "Olhem o total: vírgula",
      { pergunta: "O que o servidor respondeu?", resposta: "Sem certa: deixar a turma prever." },
      { mostrar: "A resposta" },
      "400: o pedido veio errado",
      "E ele explicou o motivo",
      { mostrar: "As famílias de status" },
      "O primeiro dígito já diz muito",
      { mostrar: "A tela engoliu" },
      { pergunta: "Quem errou: tela ou servidor?", resposta: "A tela: recebeu o “não” e calou. O servidor fez o trabalho dele." },
      { pergunta: "Quem deveria aceitar “1.234,50”?", resposta: "É decisão. O servidor sempre confere; a tela pode ajudar." }
    ] },

  { b: 2, min: 3, titulo: "Onde parou?", mudancas: PISTAS,
    html: `
      <h2 class="s-title" style="max-width:none">Onde a informação parou?</h2>
      <p class="s-lead" style="max-width:none">A aba Rede é a primeira pista. Antes de abrir o código, ela diz em que caixa procurar.</p>
      <div class="s-body">
        <div class="trilho curto">
          ${posto(POSTOS[0], 0, true)}
          <div class="rede"><div class="via ida"><span class="rot">requisição</span><i class="seta"></i></div><div class="via volta"><span class="rot">resposta</span><i class="seta"></i></div></div>
          ${posto(POSTOS[1], 0, true)}
          <div class="liga" aria-hidden="true"><span>grava</span><i></i><span>lê</span></div>
          ${posto(POSTOS[2], 0, true)}
        </div>
        <div data-step="1">${C.mudancas(PISTAS, "O que a aba Rede mostrou? Antes de clicar, a turma diz onde procurar.")}</div>
      </div>`,
    roteiro: [
      "Quatro pistas, quatro suspeitos",
      "Aba Rede antes do código",
      { mostrar: "As pistas" },
      "Turma prevê antes do clique",
      { pergunta: "O caso do Centro: qual pista?", resposta: "Voltou 400. O servidor recusou; a tela calou." },
      { pergunta: "Voltou 500. Onde vocês olham?", resposta: "No log do servidor, não no navegador." },
      { pergunta: "Um chamado saiu duplicado. Por quê?", resposta: "Dois cliques, dois pedidos. O servidor gravou os dois." },
      "Primeiro onde, depois por quê"
    ] },

  /* ---------------- Bloco 4: Problema 2, salvei e sumiu ---------------- */
  { b: 3, min: 3, titulo: "Disse “Enviado”. E sumiu.",
    html: `
      <h2 class="s-title" style="max-width:none">Disse “Enviado”. Onde estava o dado?</h2>
      <div class="s-body">
        <div class="sumiu">
          <ol class="tempo">
            <li data-step="1"><span class="qd">sábado, 21h</span><p>A Barra envia R$&nbsp;980,00. Volta <code>201</code>, e a tela diz “Enviado”.</p></li>
            <li data-step="3"><span class="qd">domingo, 3h</span><p>O servidor reinicia, por causa de uma atualização.</p></li>
            <li data-step="4"><span class="qd">segunda, 8h</span><p>O resumo lê o banco: Barra, “sem dados”.</p></li>
          </ol>
          <div class="onde-esta">
            <div class="cxs">
              <div class="cx L-2" data-step="2"><b>Servidor</b><div class="mem"><span class="rot-mem">memória</span><span class="vaga"><span class="chip">Barra · R$&nbsp;980,00</span><span class="apagou" data-step="3">apagada: reiniciou</span></span></div></div>
              <div class="cx L-3" data-step="4"><b>Banco</b><div class="mem"><span class="rot-mem">tabela fechamentos</span><span class="nada">nenhuma linha da Barra</span></div></div>
            </div>
            <pre class="cod" data-step="5"><span class="cm">// o que a IA escreveu no servidor</span>
const fechamentos = [];  <span class="cm">// uma lista, na memória</span>

app.post("/fechamentos", (req, res) =&gt; {
  fechamentos.push(req.body);
  res.status(201).json(req.body);
});</pre>
          </div>
        </div>
        <div class="callout" data-step="6"><b>Ninguém disse à IA onde guardar.</b> Ela escolheu a memória. Quem pegou o erro foi o C2 da Aula 02: “sem dados”, nunca R$&nbsp;0.</div>
      </div>`,
    roteiro: [
      "Problema 2: a Barra sumiu",
      { mostrar: "Sábado: enviou, voltou 201" },
      "A tela disse “Enviado”",
      { pergunta: "Onde está o dado agora?", resposta: "Sem certa: deixar a turma prever." },
      { mostrar: "Na memória do servidor" },
      "Memória: rápida, mas apaga",
      { mostrar: "Domingo: servidor reiniciou" },
      "Atualização, queda, hospedagem que dorme",
      { mostrar: "Segunda: sem dados" },
      "O C2 da Aula 02",
      { pergunta: "Em que caixa o dado morreu?", resposta: "Na memória do servidor. Nunca chegou ao banco." },
      { mostrar: "O que a IA escreveu" },
      "Uma lista, na memória",
      { mostrar: "Ninguém disse onde guardar" },
      "Você não decide, a IA infere"
    ] },

  { b: 3, min: 3, titulo: "Onde o dado sobrevive?", mudancas: EVENTOS,
    html: `
      <h2 class="s-title" style="max-width:none;margin-bottom:14px">Onde o dado sobrevive?</h2>
      <div class="s-body">
        <div class="lugares">${LUGARES.map(l =>
          `<div class="lugar${l.cor ? ` L-${l.cor}` : ""}" data-cell="${l.id}"><b>${l.nome}</b><span>${l.d}</span></div>`).join("")}
        </div>
        <div data-step="1">${C.mudancas(EVENTOS, "O que aconteceu? Antes de clicar, a turma diz o que some.")}</div>
        <div class="callout info" data-step="2"><b>Persistir:</b> guardar de um jeito que sobrevive quando o programa para. Um arquivo já persiste; um banco também organiza, busca rápido e aguenta dois gerentes gravando ao mesmo tempo.</div>
        <p class="teste" data-step="3"><b>Teste do reinício.</b> Envie, reinicie o servidor, recarregue a página. O dado continua lá?</p>
      </div>`,
    roteiro: [
      "Quatro lugares, um dado",
      { mostrar: "Os eventos" },
      "Turma prevê antes do clique",
      { pergunta: "Servidor reiniciou. O que some?", resposta: "Tudo o que estava só na memória dele." },
      "Desligaram tudo: só o banco",
      { mostrar: "Persistir" },
      "A palavra solta da Aula 01",
      "O arquivo da semana 2 persiste",
      { pergunta: "Por que banco, se arquivo persiste?", resposta: "Busca rápido e aguenta dois gravando juntos." },
      { mostrar: "Teste do reinício" },
      "Ao vivo: demo, versão corrigida",
      "Vira critério no desafio",
      "“Enviado” só depois do banco"
    ] },

  /* ---------------- Bloco 5: Problema 3, não bate ---------------- */
  { b: 4, min: 4, titulo: "O total não bate",
    html: `
      <h2 class="s-title" style="max-width:none;margin-bottom:10px">Em que caixa o número mudou?</h2>
      <p class="s-lead" style="max-width:none">A IA recebeu o pedido “aceita vírgula”. No sábado, o Centro enviou “1.234,50”.</p>
      <div class="s-body">
        <div class="esteira">${ESTEIRA.map(e =>
          `<div class="passo-e${e.cor ? ` L-${e.cor}` : ""}${e.culpa ? " culpa" : ""}" data-step="${e.passo}"><span class="onde-e">${e.onde}</span><span class="dado-e">${e.dado}</span><span class="tipo-e">${e.tipo}</span></div>`).join("")}
        </div>
        <div class="callout" data-step="5"><b>Cada caixa converte o dado, e cada conversão é uma decisão.</b> Esta ninguém tomou: a IA chutou, e o ponto de milhar virou ponto decimal.</div>
      </div>`,
    roteiro: [
      "Problema 3: o total não bate",
      "A IA “consertou” o problema 1",
      { mostrar: "Começo e fim" },
      "Entrou 1.234,50, saiu 1,23",
      { pergunta: "Em que caixa o número mudou?", resposta: "Sem certa: deixar a turma prever." },
      { mostrar: "Requisição" },
      "Ainda texto, ainda certo",
      { mostrar: "Servidor" },
      "Ponto de milhar virou decimal",
      "Ao vivo: demo, versão vírgula",
      { mostrar: "Banco" },
      "Guardou o errado, sem reclamar",
      { mostrar: "Cada conversão é decisão" },
      { pergunta: "Quem deveria converter “1.234,50”?", resposta: "Uma caixa só, combinada. Em geral a tela; o servidor confere." }
    ] },

  { b: 4, min: 3, titulo: "O contrato e a tabela",
    html: `
      <h2 class="s-title" style="max-width:none;margin-bottom:10px">Quem decide o formato?</h2>
      <p class="s-lead" style="max-width:none">O <b>contrato</b> da API: o combinado de que pedidos existem, que campos vão e em que formato.</p>
      <div class="s-body">
        <div class="combinado">
          <div class="ficha-api contrato" data-step="1">
            <h4>O contrato do pedido</h4>
            <code class="cab">POST /fechamentos</code>
            <dl>
              <dt>loja</dt><dd>texto, uma das cinco lojas</dd>
              <dt>data</dt><dd><code>AAAA-MM-DD</code></dd>
              <dt>total_centavos</dt><dd>número inteiro, sem vírgula: <code>123450</code></dd>
              <dt>respostas</dt><dd><code>201</code> gravou &nbsp;·&nbsp; <code>400</code> e o motivo</dd>
            </dl>
          </div>
          <div class="ficha-api tabela L-3" data-step="2">
            <h4>A tabela no banco</h4>
            <code class="cab">fechamentos</code>
            <dl>
              <dt>id</dt><dd>inteiro, o banco gera</dd>
              <dt>loja</dt><dd>texto</dd>
              <dt>data</dt><dd>data</dd>
              <dt>total_centavos</dt><dd>inteiro</dd>
            </dl>
            <small>Cada linha é um fechamento; cada coluna tem um tipo. O banco recusa o que não cabe.</small>
          </div>
        </div>
        <div class="callout info" data-step="3"><b>Converta uma vez, na borda, e escreva o combinado.</b> A tela transforma “1.234,50” em 123450, o servidor confere e o banco guarda centavos inteiros, como o centavo da Aula 01.</div>
      </div>`,
    roteiro: [
      "Faltou um combinado",
      { mostrar: "O contrato do pedido" },
      "Campos e formatos, por escrito",
      "Tela e servidor leem igual",
      { pergunta: "Por que centavos inteiros?", resposta: "Número quebrado perde centavo na soma. Inteiro não perde." },
      "Ao vivo: Console, 0.1 + 0.2",
      { mostrar: "A tabela no banco" },
      "Tabela, linha, coluna, tipo",
      "Contrato e tabela batem",
      { mostrar: "Converta uma vez, na borda" },
      "O centavo da Aula 01",
      "Contrato escrito vira contexto à IA"
    ] },

  /* ---------------- Bloco 6: Problema 4, não chegou ---------------- */
  { b: 5, min: 4, titulo: "Ninguém clicou",
    html: `
      <h2 class="s-title" style="max-width:none;margin-bottom:10px">Ninguém clicou. Por onde o dado passa?</h2>
      <p class="s-lead" style="max-width:none">O resumo não tem tela: começa num <b>agendador</b>, um relógio que dispara uma ação.</p>
      <div class="s-body">
        <div class="sem-clique">
          <div class="no" data-step="1"><span class="onde">toda segunda, 8h</span><h4>Agendador</h4><p>Acorda e chama o resumo.</p></div>
          <i class="seta-h" data-step="2"></i>
          <div class="no L-2" data-step="2"><span class="onde">longe, na empresa</span><h4>Servidor</h4><p>Pede ao banco a soma da semana e monta a mensagem.</p></div>
          <i class="seta-h" data-step="3"></i>
          <div class="no fora" data-step="3"><span class="onde">fora do seu sistema</span><h4>API de mensagens</h4><p>De outra empresa, como o WhatsApp. Ela entrega.</p><code>POST /v1/mensagens</code></div>
          <i class="seta-h" data-step="4"></i>
          <div class="no L-1" data-step="4"><span class="onde">no bolso da Márcia</span><h4>Celular</h4><p>A mensagem com o total por loja.</p></div>
          <div class="banco-sql L-3" data-step="2">
            <span class="rot-sql">Banco · <b>SQL</b>, a língua para pedir dados ao banco</span>
<pre>SELECT loja, SUM(total_centavos) AS total
FROM fechamentos
WHERE data BETWEEN '2027-03-08' AND '2027-03-14'
GROUP BY loja;</pre>
          </div>
        </div>
        <div class="callout info" data-step="5"><b>Nem todo caminho começa num clique.</b> E aqui o seu servidor é cliente de outra empresa.</div>
      </div>`,
    roteiro: [
      "Problema 4: o resumo não chegou",
      "Ninguém clicou em nada",
      { pergunta: "Quem começa este caminho?", resposta: "Um relógio: o agendador, toda segunda às 8h." },
      { mostrar: "Agendador" },
      "Relógio que dispara uma ação",
      { mostrar: "Servidor e banco" },
      "O banco soma, não a tela",
      "SQL: pedir dados ao banco",
      { pergunta: "Por que somar no banco?", resposta: "Volta uma linha por loja, não todos os fechamentos." },
      { mostrar: "API de mensagens" },
      "Servidor não manda WhatsApp sozinho",
      { pergunta: "Quem entrega a mensagem?", resposta: "Um serviço de outra empresa, como o WhatsApp." },
      "Agora o servidor é cliente",
      "Leva a chave de acesso",
      { mostrar: "Celular da Márcia" },
      { mostrar: "Nem todo caminho tem clique" },
      "Bot, app, integração: mesmo caminho"
    ] },

  { b: 5, min: 4, titulo: "Sem tela, o log",
    html: `
      <h2 class="s-title" style="max-width:none;margin-bottom:10px">Sem tela. Onde está a pista?</h2>
      <p class="s-lead" style="max-width:none">O <b>log</b> é o diário do servidor: uma linha para cada coisa que ele fez, e para cada erro.</p>
      <div class="s-body">
        <div class="log">${LOG.map(l =>
          `<div class="${l.erro ? "erro" : ""}" data-step="${l.passo}"><span class="t">${l.t}</span>  <span class="quem">${l.quem}</span>  ${l.txt}</div>`).join("")}
        </div>
        <div class="achados" data-step="4">
          <p><b>401: não autorizado.</b> A chave de acesso, o <b>token</b>, tem validade. Venceu.</p>
          <p><b>O não veio de fora.</b> Ninguém mexeu no código; quem recusou foi a API de fora.</p>
          <p><b>Falhou em silêncio.</b> Como a tela que engoliu o <code>400</code>: ninguém foi avisado.</p>
        </div>
        <div class="callout" data-step="5"><b>Sem tela, o log é a sua aba Rede.</b> E toda falha avisa alguém: “dado que o envio falhou, às 8h05 quem cuida do sistema recebe um alerta”.</div>
      </div>`,
    roteiro: [
      "Sem tela, sem aba Rede",
      "Log: o diário do servidor",
      { mostrar: "Começou e somou" },
      { pergunta: "Até onde o dado chegou?", resposta: "Até o servidor: o banco somou certo." },
      { mostrar: "A chamada para fora" },
      "401: não autorizado",
      "Token: a chave, que vence",
      { mostrar: "Falhou" },
      "E ninguém ficou sabendo",
      { mostrar: "O que o log contou" },
      { pergunta: "O que esta falha lembra?", resposta: "A tela que engoliu o 400: falha em silêncio." },
      { mostrar: "Log e alerta" },
      "Vira critério: falha avisa",
      "Token: semana 6. Logs: 7."
    ] },

  /* ---------------- Bloco 7: E a IA nisso? ---------------- */
  { b: 6, min: 3, titulo: "A evidência é o pedido",
    html: `
      <h2 class="s-title" style="max-width:none">Para a IA, a evidência é o pedido.</h2>
      <div class="s-body">
        <div class="prompts">
          <div class="prompt vague" data-step="1"><h4>Sem olhar</h4><p>“O botão de enviar não funciona. Conserta.”</p><p class="res">Volta o formulário reescrito. Talvez com outro bug.</p></div>
          <div class="prompt good" data-step="2"><h4>Com a evidência</h4><p>“Ao enviar o total ‘1.234,50’, sai <code>POST /fechamentos</code> e volta <code>400</code>, ‘total inválido’. A tela não mostra nada. Mostre onde a tela trata a resposta e faça ela mostrar o erro.”</p><p class="res">Volta a caixa certa. Você confere na aba Rede.</p></div>
        </div>
        <div class="callout info" data-step="3"><b>Use a IA para ler, não só para escrever.</b> “Mostre o caminho do clique em Enviar até o banco: o arquivo e a função de cada passo.” E diga onde guardar: se você não disser, ela escolhe.</div>
      </div>`,
    roteiro: [
      "Aula 02: story é pedido",
      { mostrar: "O pedido sem olhar" },
      "A IA chuta onde está",
      "Reescreve o que funcionava",
      { mostrar: "O pedido com evidência" },
      "Requisição, status, o que faltou",
      "A IA vai direto na caixa",
      { pergunta: "O que vocês mandam junto?", resposta: "A requisição, a resposta e o log." },
      { mostrar: "IA para ler" },
      "Peça o mapa do caminho",
      "“Explique como para uma criança”",
      "E diga onde guardar",
      "Problema 3: “aceita vírgula”, vago",
      "Mande o contrato como contexto"
    ] },

  /* ---------------- Bloco 8: Palavras de hoje ---------------- */
  { b: 7, min: 2, titulo: "Palavras de hoje",
    html: `
      <h2 class="s-title" style="max-width:none;margin-bottom:10px">As palavras de hoje.</h2>
      <p class="s-lead" style="max-width:none">Vão para o glossário da turma. Faltou alguma? Pergunte agora.</p>
      <div class="s-body">
        <div class="glossario">${PALAVRAS.map(([t, d]) => `<div><b>${t}</b><span>${d}</span></div>`).join("")}</div>
      </div>`,
    roteiro: [
      "Glossário: pedido da issue #3",
      { pergunta: "Quem explica “requisição”?", resposta: "O pedido que a tela manda ao servidor." },
      { pergunta: "E “persistir”?", resposta: "Guardar de um jeito que sobrevive desligado." },
      "Um explica, o colega completa",
      "Palavra faltando: anotar"
    ] },

  /* ---------------- Bloco 9: Desafio 03 (proposta) ----------------
     PROPOSTA para discutir com o autor. Quando aprovada, o enunciado vai
     para o repositório da turma (desafio-03/) ANTES da aula, e este bloco
     segue o enunciado. Os exemplos usam as padarias, nunca um tema do
     cardápio. As quebras da defesa (“Onde parou?”) ficam nas notas
     privadas do projeto “Tutoria”. */
  { b: 8, min: 2, titulo: "Siga o dado",
    html: `
      <h2 class="s-title" style="max-width:none">Desafio 03: siga o dado.</h2>
      <div class="s-body">
        <div class="de-para">
          <div class="dp" data-step="1"><span class="sem">semana 2</span><h4>Fatia 1</h4><p>Tela simples e o dado num arquivo.</p></div>
          <div class="arrow-r" data-step="2" aria-hidden="true"></div>
          <div class="dp alvo" data-step="2"><span class="sem">semana 3</span><h4>Fatia 2</h4><p>Da tela ao banco, por um servidor.</p></div>
        </div>
        <ul class="regras-d">
          <li data-step="3"><b>A fatia que o feedback pediu.</b> A defesa de hoje decide qual é a fatia 2.</li>
          <li data-step="4"><b>Servidor e banco de verdade.</b> A fatia 1 vem junto. Linguagem e banco livres; SQLite, um banco num arquivo só, serve.</li>
          <li data-step="5"><b>Teste do reinício.</b> Envie, reinicie o servidor, recarregue. Continua lá?</li>
        </ul>
      </div>`,
    roteiro: [
      { mostrar: "Semana 2: fatia 1" },
      "O que defenderam hoje",
      { mostrar: "Semana 3: fatia 2" },
      "Agora com servidor e banco",
      { mostrar: "A fatia do feedback" },
      "Os stakeholders decidiram hoje",
      { mostrar: "Servidor e banco" },
      "Linguagem e banco livres",
      { mostrar: "Teste do reinício" },
      "O problema 2, virando critério"
    ] },

  { b: 8, min: 3, titulo: "O que entregar",
    html: `
      <h2 class="s-title" style="max-width:none">Cinco peças, cinco perguntas.</h2>
      <div class="s-body"><div class="entregas">
        ${ENTREGAS.map((e, i) => `<div data-step="${i + 1}"><span class="n">${i + 1}</span><h4>${e.nome}</h4><p class="q">${e.q}</p><p class="d">${e.d}</p></div>`).join("")}
      </div></div>
      <p class="s-foot">Enunciado completo: ${REPO_TURMA}, pasta desafio-03.</p>`,
    roteiro: [
      { mostrar: "A fatia 2" },
      "Critérios passando, de verdade",
      { mostrar: "O mapa do caminho" },
      "As macrochains, por escrito",
      "Fazer 40%, entender 60%",
      { mostrar: "Onde pode quebrar" },
      "Usem as quatro pistas",
      { mostrar: "Palavras" },
      "Vira o glossário da turma",
      { mostrar: "Diário de construção" },
      "Uma investigação, pelo menos",
      { pergunta: "Por que o mapa vale tanto?", resposta: "Quem sabe o caminho acha o erro." }
    ] },

  { b: 8, min: 3, titulo: "Entrega e defesa",
    html: `
      <h2 class="s-title">Mesma entrega. Defesa nova.</h2>
      <div class="s-body">
        <div class="entrega-curta" data-step="1">
          <p><b>Tag</b><code>semana-03</code> no repositório do produto</p>
          <p><b>Ficha</b>no seu fork, em <code>desafio-03/entregas/</code></p>
          <p><b>Pull request</b>até quinta, 23h59</p>
        </div>
        <div class="defesa">
          <div data-step="2"><span class="n">1</span><h4>Demo e mapa</h4><p>Eu escolho um passo do caminho. Você mostra na aba Rede e no código.</p></div>
          <div data-step="3"><span class="n">2</span><h4>Stakeholders</h4><p>O colega e eu usamos a fatia 2 e dizemos o que achamos.</p></div>
          <div data-step="4"><span class="n">3</span><h4>Onde parou?</h4><p>Eu quebro uma peça. Antes de abrir o código, você diz qual.</p></div>
        </div>
        <p class="s-foot" data-step="5"><b>Terça:</b> checkpoint, uma frase sobre onde você está. <b>Travou?</b> Primeiro o colega, na issue; depois eu.</p>
      </div>`,
    roteiro: [
      { mostrar: "Como entregar" },
      "Igual à semana 2",
      "Tag nova: semana-03",
      { mostrar: "Demo e mapa" },
      "Eu escolho um passo",
      { mostrar: "Stakeholders" },
      "Cada um usa a do outro",
      { mostrar: "Onde parou?" },
      "Quebras: notas no projeto Tutoria",
      "Prever antes de abrir",
      { mostrar: "Checkpoint e colega" },
      "Sugestões da issue #3",
      "Prazo: quinta, 23h59"
    ] }
];

Aula.definir({
  numero: 3,
  titulo: "Como um sistema funciona",
  subtitulo: "Rascunho v2: quatro relatos de bug e Desafio 03",
  fim: "Fim da aula. Siga o dado!",
  blocos: BLOCOS,
  slides: SLIDES
});
})();
