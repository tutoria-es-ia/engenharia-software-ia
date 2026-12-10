/* =====================================================================
   CAMADA DE CONTEÚDO — Aula 02: Do problema ao produto

   RASCUNHO (05/12/2026). Primeira aula orientada a problema: em vez de
   abrir com o conceito, abre com dois problemas que todo dev júnior vive
   e demora a resolver. Os conceitos da semana (requisitos, PoC, MVP,
   escopo, stories, critérios de aceitação) entram como as ferramentas
   que resolvem cada um:
     Problema 1, “Fiz o que pediram. Não era isso.”
       → pedido não é problema (pra quê?) e critério verificável.
     Problema 2, “Três semanas e nada para mostrar.”
       → fatia vertical, escopo do MVP e a fatia que vira story.
   Os dois são as duas metades da pergunta norteadora:
     “Qual é a menor entrega (2) que já resolve uma parte real do problema (1)?”

   Um caso do começo ao fim: as padarias da Márcia. Ela pede um painel;
   o dev caprichou na Tela, mas a dor estava nos Dados: as lojas só mandam
   a planilha quando ela liga, e segunda às 8h o painel está vazio.
   É um caso composto, para ser trocado por um caso vivido pelo tutor.
   Nunca use um tema do cardápio do desafio como exemplo.

   Da semana 2 em diante, a primeira meia hora é a defesa do desafio
   anterior: ela abre a aula, num slide só.

   Animações: revelações com estilo próprio para .on (sublinhar, virar
   o cartão, encher a grade) estão em estilos.css; o movimento entre
   colunas usa data-para + data-no-passo (veja o README).

   Confira com: node ferramentas/verificar.js 02
   ===================================================================== */
(function () {
const C = Componentes;

const BLOCOS = [
  { nome: "Defesa do Desafio 01", pausa: false },
  { nome: "Abertura", pausa: false },
  { nome: "Problema 1: não era isso" },
  { nome: "Problema 2: nada para mostrar" },
  { nome: "E a IA nisso?" },
  { nome: "Desafio 02" }
];

const REPO_TURMA = "github.com/tutoria-es-ia/turma-piloto";

/* Problema 1: o critério vago e o verificável, frente e verso do cartão */
const VIRAS = [
  { vago: "Mostrar as vendas.", ok: "Mostra o total de cada loja, de segunda a domingo da semana passada." },
  { vago: "Ser prático.",       ok: "Segunda às 8h, ela já tem os números no celular, sem pedir a ninguém." },
  { vago: "Não errar.",         ok: "Loja que não mandou a planilha aparece “sem dados”, nunca R$&nbsp;0.", borda: true }
];

/* Problema 2: o mesmo produto construído em duas ordens.
   Linhas = camadas da Aula 01; colunas = as três fatias do painel. */
const CAMADAS = [
  { nome: "Tela",   cor: 1 },
  { nome: "Regras", cor: 2 },
  { nome: "Dados",  cor: 3 }
];
const FATIAS = ["Total por loja", "Comparação", "Gráficos"];
const PLANOS = {
  camada: {
    nome: "Por camada", sub: "o que ele fez",
    /* semana em que cada célula fica pronta: Dados, depois Regras, depois Tela */
    semana: (linha, col) => 3 - linha,
    atraso: (linha, col) => col,
    status: [
      ["Semana 1", "O banco pronto.", "nada para usar", "borda"],
      ["Semana 2", "As contas prontas.", "nada para usar", "borda"],
      ["Semana 3", "Tudo junto. Só agora ela vê.", "era isso?", "borda"]
    ]
  },
  fatia: {
    nome: "Por fatia", sub: "uma fatia por semana",
    semana: (linha, col) => col + 1,
    atraso: (linha, col) => 2 - linha,
    status: [
      ["Semana 1", "Total por loja, segunda 8h.", "já decide", "out"],
      ["Semana 2", "Compara com a anterior.", "usa mais", "out"],
      ["Semana 3", "Gráficos, se faltarem.", "talvez nem precise", "out"]
    ]
  }
};
const plano = (id) => {
  const p = PLANOS[id];
  const cab = `<div></div>` + FATIAS.map(f => `<div class="g-col">${f}</div>`).join("");
  const linhas = CAMADAS.map((c, l) =>
    `<div class="g-lin L-${c.cor}">${c.nome}</div>` + FATIAS.map((_, k) =>
      `<div class="cel L-${c.cor}"><i data-step="${p.semana(l, k)}" style="--d:${p.atraso(l, k)}"></i></div>`).join("")
  ).join("");
  const status = p.status.map(([s, t, uso, tipo], i) =>
    `<li data-step="${i + 1}"><b>${s}</b><span>${t}</span><span class="k ${tipo} sm">${uso}</span></li>`).join("");
  return `<div class="plano ${id}"><h4>${p.nome} <small>${p.sub}</small></h4>
    <div class="grade">${cab}${linhas}</div><ol class="status">${status}</ol></div>`;
};

/* Problema 2: os pedidos da Márcia, na ordem em que aparecem; vai = destino */
const DESEJOS = [
  { t: "Gráficos de vendas",           vai: "depois", motivo: "O total já responde a segunda." },
  { t: "Total de cada loja na semana", vai: "agora",  motivo: "É o número da decisão." },
  { t: "Filtro por período",           vai: "depois", motivo: "Ela só olha a semana passada." },
  { t: "Abrir no celular",             vai: "agora",  motivo: "Às 8h ela está na padaria. Uma mensagem basta." },
  { t: "Filtro por produto",           vai: "depois", motivo: "Útil, mas não decide a produção." },
  { t: "Login para os gerentes",       vai: "depois", motivo: "Só ela recebe. Ninguém mais entra." }
];

/* Desafio 02: as cinco entregas e a pergunta que cada uma responde */
const ENTREGAS = [
  { nome: "O problema",           q: "Que dor, de quem?",            d: "Os “pra quê?” até a dor, numa frase." },
  { nome: "O escopo",             q: "O que entra agora?",           d: "A lista de desejos do cliente: agora ou depois, com motivo." },
  { nome: "As fatias",            q: "Em que ordem?",                d: "De 3 a 5 stories, com critérios. Pelo menos um de borda." },
  { nome: "A fatia 1",            q: "Alguém já usa?",               d: "Funcionando da tela ao dado, passando em todos os critérios." },
  { nome: "Diário de construção", q: "Como foi da story ao código?", d: "Continua: o que pediu, o que divergiu, o que fez." }
];

const SLIDES = [
  /* ---------------- Bloco 1: Defesa do Desafio 01 ---------------- */
  { b: 0, min: 1, titulo: "Capa",
    capa: {
      titulo: "Do problema<br>ao produto",
      lead: "Da prova de conceito ao primeiro uso de verdade."
    },
    roteiro: [
      "Primeiro, a defesa",
      "Depois, dois problemas reais",
      "Interrompam a qualquer hora"
    ] },

  { b: 0, min: 29, titulo: "Defesa do Desafio 01",
    html: `
      <h2 class="s-title" style="max-width:none">Primeiro, a defesa do Desafio 01.</h2>
      <div class="s-body">
        <div class="defesa">
          <div data-step="1"><span class="n">1</span><h4>Demo rápida</h4><p>Um ou dois cenários rodando. Eu escolho uma regra; você mostra onde ela está no código.</p></div>
          <div data-step="2"><span class="n">2</span><h4>Mudança surpresa</h4><p>Uma regra nova. Antes de abrir o código: o que muda no modelo? Em quais camadas?</p></div>
          <div data-step="3"><span class="n">3</span><h4>Alteração ao vivo</h4><p>Pequena, às vezes sem IA.</p></div>
        </div>
        <p class="s-foot">Uns 12 minutos por pessoa.</p>
      </div>`,
    roteiro: [
      "Uns 12 min por pessoa",
      "Cronômetro: tecla T",
      { mostrar: "Demo rápida" },
      "Escolher uma regra do modelo",
      "Pedir a linha no código",
      { mostrar: "Mudança surpresa" },
      "Mudanças: notas no projeto Tutoria",
      "Prever antes de abrir código",
      { mostrar: "Alteração ao vivo" },
      "Às vezes sem IA",
      { pergunta: "O que a construção mudou no modelo?", resposta: "Sem certa: buscar um buraco que a PoC revelou." },
      "Ponte: e agora, com a PoC?"
    ] },

  /* ---------------- Bloco 2: Abertura ---------------- */
  { b: 1, min: 2, titulo: "Vocês têm uma PoC. E agora?",
    html: `
      <h2 class="s-title">Vocês têm uma PoC. E agora?</h2>
      <div class="s-body">
        <div class="estagios">
          <div class="est" data-step="1"><h4>Ideia</h4><p>Uma frase: “Quero um app que…”</p><span class="quem">quem usa: ninguém</span></div>
          <div class="arrow-r" data-step="2" aria-hidden="true"></div>
          <div class="est" data-step="2"><h4>PoC <small>prova de conceito</small></h4><p>Prova que o núcleo funciona. As regras rodando no terminal.</p><span class="quem">quem usa: você</span></div>
          <div class="arrow-r" data-step="3" aria-hidden="true"></div>
          <div class="est mvp" data-step="3"><h4>MVP <small>produto mínimo viável</small></h4><p>A menor versão que alguém usa de verdade e que já resolve uma parte do problema.</p><span class="quem">quem usa: o cliente</span></div>
          <div class="lugar" style="grid-column:3"><span class="pino" data-step="2" data-para="lugar-mvp" data-no-passo="3">vocês</span></div>
          <div class="lugar" id="lugar-mvp" style="grid-column:5"></div>
        </div>
        <div class="callout info" data-step="4"><b>A PoC responde “dá para fazer?”.</b> O MVP responde “resolve para alguém?”.</div>
      </div>`,
    roteiro: [
      "Semana 1: da ideia à PoC",
      { mostrar: "Ideia" },
      "Uma frase, ninguém usa",
      { mostrar: "PoC e “vocês”" },
      "Vocês estão aqui",
      { mostrar: "MVP; “vocês” anda" },
      "Hoje: andar até aqui",
      { pergunta: "Qual a diferença entre PoC e MVP?", resposta: "Quem usa. PoC: você. MVP: alguém de verdade." },
      { mostrar: "As duas perguntas" },
      "Lembram da PoC bonitinha?"
    ] },

  { b: 1, min: 2, titulo: "Pergunta norteadora",
    html: `
      <div class="s-mark"><span>Pergunta norteadora de hoje</span></div>
      <div class="s-body">
        <p class="norte">Qual é a <span class="sub p2" data-step="2">menor entrega</span> que já resolve uma <span class="sub p1" data-step="1">parte real do problema</span>?</p>
        <div class="probs">
          <div class="prob p1" data-step="1"><span class="n">Problema 1 de 2</span><h4>“Fiz o que pediram. Não era isso.”</h4></div>
          <div class="prob p2" data-step="2"><span class="n">Problema 2 de 2</span><h4>“Três semanas e nada para mostrar.”</h4></div>
        </div>
      </div>`,
    roteiro: [
      "Ler a pergunta inteira",
      "Ela tem duas metades",
      { mostrar: "“Parte real do problema”" },
      "Problema 1: entregar o errado",
      { mostrar: "“Menor entrega”" },
      "Problema 2: nunca terminar",
      "Todo júnior vive os dois",
      "Costuma aprender apanhando",
      { pergunta: "Alguém já viveu um desses?", resposta: "Sem certa: anotar e usar nos exemplos." }
    ] },

  /* ---------------- Bloco 3: Problema 1, não era isso ---------------- */
  { b: 2, min: 2, titulo: "O pedido da Márcia",
    html: `
      <div class="s-body">
        <p class="quote pedido-q">Quero um painel com as vendas das minhas cinco padarias: gráficos, filtros e que abra no celular.</p>
        <p class="quem-diz">Márcia, dona de uma rede de padarias</p>
        <div class="demo">
          <p data-step="1"><b>O dev fez exatamente isso.</b> Com IA, em três semanas: gráficos, filtros, login, tudo.</p>
          <p class="fala" data-step="2">Na apresentação: “Ficou lindo. Mas segunda às 8h ele está vazio: as lojas só mandam a planilha quando eu ligo.”</p>
        </div>
      </div>`,
    roteiro: [
      "Ler no tom da cliente",
      "Painel: uma tela com gráficos",
      { pergunta: "Dá para construir isso?", resposta: "Dá. Com IA, em uma tarde." },
      { mostrar: "O dev fez exatamente isso" },
      "Três semanas, tudo pronto",
      { pergunta: "Como foi a apresentação?", resposta: "Sem certa: deixar a turma prever." },
      { mostrar: "A reação da Márcia" },
      "Painel vazio: dado não chegou",
      { pergunta: "Ele fez o pedido. O que deu errado?", resposta: "Construiu a solução pedida sem entender o problema." },
      "Problema 1: não era isso"
    ] },

  { b: 2, min: 4, titulo: "Pra quê?",
    html: `
      <h2 class="s-title">Que problema isso resolve?</h2>
      <div class="s-body">
        <ol class="escada">
          <li class="pedido"><span class="k borda sm">pedido</span>Um painel com gráficos e filtros</li>
          <li data-step="1"><span class="pq">pra quê?</span>Para ver quanto cada loja vendeu</li>
          <li data-step="2"><span class="pq">pra quê?</span>Para decidir, na segunda, quanto cada loja produz na semana</li>
          <li data-step="3"><span class="pq">e hoje?</span>Liga cobrando a planilha de cada loja; a última chega no almoço</li>
          <li class="problema" data-step="4"><span class="k out sm">problema</span>Segunda às 8h, os números das cinco lojas ainda não chegaram.</li>
        </ol>
        <div class="callout info" data-step="5"><b>O pedido é a solução que o cliente imaginou.</b> O problema é o que dói.</div>
      </div>`,
    roteiro: [
      "Volta ao pedido",
      "Parece claro, né?",
      { pergunta: "Pra que ela quer o painel?", resposta: "Para ver quanto cada loja vendeu." },
      { mostrar: "Primeiro “pra quê?”" },
      { pergunta: "E pra que ela quer saber isso?", resposta: "Para decidir a produção da semana." },
      { mostrar: "Segundo “pra quê?”" },
      { pergunta: "Como ela faz isso hoje?", resposta: "Liga cobrando a planilha de cada loja." },
      { mostrar: "Como é hoje" },
      "Aqui está a dor",
      { mostrar: "O problema" },
      "Dá para conferir: segunda, 8h",
      { pergunta: "Em que camada estava a dor?", resposta: "Nos Dados. Ele caprichou na Tela." },
      "Painel bonito, sem dado, não serve",
      { mostrar: "Pedido × problema" },
      "Perguntar “pra quê?” até a dor",
      "Técnica: os cinco porquês",
      "Não precisa ser cinco"
    ] },

  { b: 2, min: 4, titulo: "Vago × verificável",
    html: `
      <h2 class="s-title">Como saber que resolveu?</h2>
      <p class="s-lead"><b>Critério de aceitação:</b> uma frase que você e o cliente conferem com sim ou não.</p>
      <div class="s-body">
        <div class="viras">
          ${VIRAS.map((v, i) => `<div class="vira"><div class="vira-in" data-step="${i + 1}">
            <div class="face frente"><span class="k vago sm">vago</span><p>${v.vago}</p></div>
            <div class="face verso"><span class="k out sm">verificável</span>${v.borda ? ` <span class="k borda sm">borda</span>` : ""}<p>${v.ok}</p></div>
          </div></div>`).join("")}
        </div>
        <div class="callout info" data-step="4"><b>Combinado antes do código.</b> Aí “não era isso” vira “falta o critério 3”.</div>
      </div>`,
    roteiro: [
      "Ele entregou. Estava pronto?",
      "Pronto para quem?",
      "Critério: sim ou não",
      { pergunta: "“Mostrar as vendas.” Como conferir?", resposta: "Total por loja, de segunda a domingo da semana passada." },
      { mostrar: "Vira o primeiro" },
      { pergunta: "“Ser prático.” Como conferir?", resposta: "Segunda 8h, os números no celular, sem pedir a ninguém." },
      { mostrar: "Vira o segundo" },
      { pergunta: "Uma loja não mandou a planilha. O que aparece?", resposta: "“Sem dados.” Zero diria que ela não vendeu nada." },
      { mostrar: "Vira o terceiro" },
      "Caso de borda, como o centavo",
      { pergunta: "Por que R$ 0 seria grave?", resposta: "Ela corta a produção de uma loja que vendeu." },
      { mostrar: "Combinado antes do código" },
      "Discussão vira checklist"
    ] },

  /* ---------------- Bloco 4: Problema 2, nada para mostrar ---------------- */
  { b: 3, min: 5, titulo: "Por camada ou por fatia",
    html: `
      <h2 class="s-title" style="max-width:none">O que dá para mostrar na primeira sexta?</h2>
      <div class="s-body">
        <div class="corrida">${plano("camada")}${plano("fatia")}</div>
        <div class="callout info" data-step="4"><b>Fatia vertical:</b> um pedaço fino que atravessa tela, regras e dados, e já funciona sozinho. Camadas organizam o código; fatias organizam a entrega.</div>
      </div>`,
    roteiro: [
      "Mesmo produto, duas ordens",
      "Esquerda: o que ele fez",
      "Banco, depois contas, depois tela",
      { pergunta: "Na sexta da semana 1, o que cada um mostra?", resposta: "Por camada: um banco vazio. Por fatia: o total chegando." },
      { mostrar: "Semana 1" },
      "Fatia: a Márcia já usa",
      { mostrar: "Semana 2" },
      "Camada: ainda nada para usar",
      { mostrar: "Semana 3" },
      "No fim, o mesmo trabalho",
      "Mas um descobriu tarde",
      { pergunta: "E se ela não precisar de gráfico?", resposta: "Por fatia, você para antes e economiza a semana 3." },
      { mostrar: "Fatia vertical" },
      "Camadas organizam o código",
      "Fatias organizam a entrega"
    ] },

  { b: 3, min: 4, titulo: "A primeira fatia",
    html: `
      <h2 class="s-title">O que entra na primeira fatia?</h2>
      <div class="s-body">
        <div class="triagem">
          <div class="coluna"><h4>Pedidos da Márcia</h4><div class="pilha">${DESEJOS.map(d =>
            `<div class="desejo ${d.vai}" data-para="tri-${d.vai}" data-no-passo="${d.vai === "agora" ? 1 : 2}"><b>${d.t}</b><span class="motivo" data-step="3">${d.motivo}</span></div>`).join("")}</div></div>
          <div class="coluna agora" id="tri-agora"><h4>Agora: a fatia 1</h4></div>
          <div class="coluna depois" id="tri-depois"><h4>Depois</h4></div>
        </div>
        <div class="callout info" data-step="4"><b>Escopo do MVP:</b> entra o que resolve a parte real do problema. O resto espera, com motivo.</div>
      </div>`,
    roteiro: [
      "Os pedidos dela, um por um",
      { pergunta: "O que resolve a segunda dela?", resposta: "O total de cada loja, no celular." },
      { mostrar: "Vai para agora" },
      "Celular: uma mensagem basta",
      "Não precisa de app",
      "Ela nunca pediu: o dado chegar",
      { mostrar: "O resto, para depois" },
      { pergunta: "Por que login fica para depois?", resposta: "Só a Márcia recebe. Não há tela para proteger." },
      { mostrar: "Os motivos" },
      "Todo “depois” tem motivo",
      "Depois não é nunca",
      { mostrar: "Escopo do MVP" },
      "Escopo: o que entra agora"
    ] },

  { b: 3, min: 3, titulo: "A fatia vira story",
    html: `
      <h2 class="s-title">A fatia vira uma story.</h2>
      <p class="s-lead"><b>Story</b> (história de usuário): uma fatia contada do ponto de vista de quem usa.</p>
      <div class="s-body"><div class="story-wrap">
        <div class="story">
          <div class="linha" data-step="1"><span class="rot">quem</span><p>Como <b>Márcia, dona das padarias</b>,</p></div>
          <div class="linha" data-step="1"><span class="rot">a fatia</span><p>quero <b>receber toda segunda às 8h o total vendido por loja na semana</b>,</p></div>
          <div class="linha" data-step="1"><span class="rot p1">o problema</span><p>para <b>decidir a produção sem ligar para ninguém</b>.</p></div>
          <div class="linha crits" data-step="2"><span class="rot">pronta quando</span><ol>
            <li><b>C1</b><span><i>Dado</i> que as cinco lojas mandaram a planilha, <i>quando</i> der segunda 8h, <i>então</i> chega o total por loja e o geral.</span></li>
            <li><b>C2</b><span><i>Dado</i> que uma loja não mandou, <i>quando</i> der segunda 8h, <i>então</i> ela aparece “sem dados”, nunca R$&nbsp;0.</span></li>
          </ol></div>
        </div>
        <div class="fatia-v" data-step="3">
          <div class="L-1"><b>Tela</b>uma mensagem no celular</div>
          <div class="L-2"><b>Regras</b>somar por loja, de segunda a domingo</div>
          <div class="L-3"><b>Dados</b>a planilha do caixa, que cada gerente envia no fechamento de domingo</div>
        </div>
      </div></div>`,
    roteiro: [
      "Junta os dois problemas",
      { mostrar: "Como, quero, para" },
      "“Para”: o problema 1",
      "“Quero”: a fatia",
      { mostrar: "Critérios" },
      "Os da virada, noutro formato",
      "Dado, quando, então",
      { mostrar: "A fatia, por camada" },
      "Fina, mas atravessa tudo",
      "Inclui fazer o dado chegar",
      { pergunta: "Onde mora a regra do “sem dados”?", resposta: "Nas Regras. A Tela só mostra o que recebe." },
      "Story boa cabe numa semana"
    ] },

  /* ---------------- Bloco 5: E a IA nisso? ---------------- */
  { b: 4, min: 3, titulo: "A story é o pedido",
    html: `
      <h2 class="s-title">Para a IA, a story é o pedido.</h2>
      <div class="s-body">
        <div class="pedidos-ia">
          <div class="pia vago" data-step="1"><span class="k borda sm">o pedido dele</span><p class="txt">“Faz um painel de vendas para cinco padarias, com gráficos, filtros e login.”</p><p class="res">Volta o painel inteiro. Revisar no olho.</p></div>
          <div class="pia bom" data-step="2"><span class="k out sm">a story</span><p class="txt">A fatia 1, com C1 e C2.</p><p class="res">Volta uma fatia. Conferir pelos critérios.</p></div>
        </div>
        <div class="callout info" data-step="3"><b>Os critérios viram os cenários:</b> rode C1 e C2 de verdade. Se a IA fez um gráfico que ninguém pediu, ele vira story no “depois”, ou sai.</div>
      </div>`,
    roteiro: [
      "O que ele pediu à IA",
      { mostrar: "O pedido dele" },
      "Vago: volta o painel inteiro",
      "Muito para revisar",
      { mostrar: "A story" },
      "Uma fatia por vez",
      "Lembram: 38% → 83%",
      { pergunta: "Com o que vocês conferem a resposta?", resposta: "Com os critérios: rodando C1 e C2." },
      { mostrar: "Critérios viram cenários" },
      "Mesma regra da PoC",
      "Nem menos, nem mais"
    ] },

  /* ---------------- Bloco 6: Desafio 02 (proposta) ----------------
     PROPOSTA para discutir com o autor. Quando aprovada, o enunciado vai
     para o repositório da turma (desafio-02/) e este bloco segue o enunciado.
     Os exemplos usam as padarias, nunca um tema do cardápio. As mudanças
     surpresa da defesa ficam nas notas privadas do projeto “Tutoria”. */
  { b: 5, min: 2, titulo: "Seu cliente quer usar",
    html: `
      <h2 class="s-title" style="max-width:none">Desafio 02: seu cliente quer usar.</h2>
      <div class="s-body">
        <div class="de-para">
          <div class="dp" data-step="1"><span class="sem">semana 1</span><h4>PoC</h4><p>As regras provadas no terminal. Quem usa: você.</p></div>
          <div class="arrow-r" data-step="2" aria-hidden="true"></div>
          <div class="dp alvo" data-step="2"><span class="sem">semana 2</span><h4>MVP</h4><p>A fatia 1, usada por alguém que não é você.</p></div>
        </div>
        <ul class="regras-d">
          <li data-step="3"><b>Mesmo tema, mesmo repositório.</b> O produto continua.</li>
          <li data-step="4"><b>Um usuário e uma dor.</b> Os outros usuários esperam.</li>
          <li data-step="5"><b>Tela simples, dado num arquivo.</b> A semana 3 aprofunda.</li>
        </ul>
      </div>`,
    roteiro: [
      { mostrar: "Semana 1: PoC" },
      "O que defenderam hoje",
      { mostrar: "Semana 2: MVP" },
      "Alguém que não é você",
      { mostrar: "Mesmo tema" },
      "O portfólio continua",
      { mostrar: "Um usuário, uma dor" },
      "Temas têm vários usuários",
      "Escolher um e justificar",
      { mostrar: "Tela simples" },
      "Semana 3: tela, API, banco"
    ] },

  { b: 5, min: 3, titulo: "O que entregar",
    html: `
      <h2 class="s-title">Cinco peças, cada uma responde uma pergunta.</h2>
      <div class="s-body"><div class="entregas">
        ${ENTREGAS.map((e, i) => `<div data-step="${i + 1}"><span class="n">${i + 1}</span><h4>${e.nome}</h4><p class="q">${e.q}</p><p class="d">${e.d}</p></div>`).join("")}
      </div></div>
      <p class="s-foot">Enunciado completo: ${REPO_TURMA}, pasta desafio-02.</p>`,
    roteiro: [
      { mostrar: "O problema" },
      "A escada do “pra quê?”",
      { mostrar: "O escopo" },
      "Como os pedidos da Márcia",
      { mostrar: "As fatias" },
      "Verticais, em ordem",
      { mostrar: "A fatia 1" },
      "Só a primeira, funcionando",
      { mostrar: "Diário de construção" },
      "Story como pedido à IA",
      { pergunta: "Por que construir só a fatia 1?", resposta: "Para alguém usar logo e decidir o resto com isso." }
    ] },

  { b: 5, min: 3, titulo: "Exatamente os critérios",
    html: `
      <h2 class="s-title" style="max-width:none;margin-bottom:14px">Fatia 1: exatamente os critérios.</h2>
      <div class="s-body">
        <div class="poc-ex largo">
          <div class="nm">
            <p data-step="1"><b>Nem menos.</b> Todo critério da fatia 1 passa, rodado de verdade.</p>
            <p data-step="2"><b>Nem mais.</b> Nada que nenhuma story pediu.</p>
            <p class="ia" data-step="3">A IA fez um gráfico? Ou vira story no “depois”, ou sai.</p>
          </div>
          <table class="rastro" data-step="4">
            <thead><tr><th>Critério</th><th>Onde está no código</th><th>Como conferi</th></tr></thead>
            <tbody>
              <tr><td><b>C1</b> Total por loja e o geral</td><td><code>resumo_da_semana()</code></td><td>5 planilhas de teste</td></tr>
              <tr><td><b>C2</b> Loja sem planilha: “sem dados”</td><td><code>total_da_loja()</code></td><td>sem a do Centro</td></tr>
            </tbody>
          </table>
        </div>
      </div>`,
    roteiro: [
      "O ouro do desafio",
      { mostrar: "Nem menos" },
      "Todo critério, rodado",
      { mostrar: "Nem mais" },
      "Nada fora das stories",
      { mostrar: "Gráfico que ninguém pediu" },
      "Vira story ou sai",
      { mostrar: "Tabela critério → código" },
      "Na defesa: aponte o critério",
      { pergunta: "O cliente gostou do gráfico extra. E aí?", resposta: "Vira uma story no “depois”, com motivo." }
    ] },

  { b: 5, min: 2, titulo: "Entrega e defesa",
    html: `
      <h2 class="s-title">Mesma entrega. Defesa nova.</h2>
      <div class="s-body">
        <div class="entrega-curta" data-step="1">
          <p><b>Tag</b><code>semana-02</code> no repositório do produto</p>
          <p><b>Ficha</b>no seu fork, em <code>desafio-02/entregas/</code></p>
          <p><b>Pull request</b>até quinta, 23h59</p>
        </div>
        <div class="defesa">
          <div data-step="2"><span class="n">1</span><h4>Demo da fatia 1</h4><p>Eu escolho um critério; você mostra ele passando.</p></div>
          <div data-step="3"><span class="n">2</span><h4>“Só mais uma coisinha”</h4><p>O cliente pede algo novo. Agora ou depois? Por quê?</p></div>
          <div data-step="4"><span class="n">3</span><h4>Alteração ao vivo</h4><p>Pequena, às vezes sem IA.</p></div>
        </div>
      </div>`,
    roteiro: [
      { mostrar: "Como entregar" },
      "Igual à semana 1",
      "Tag nova: semana-02",
      { mostrar: "Demo da fatia 1" },
      "Eu escolho um critério",
      { mostrar: "Só mais uma coisinha" },
      "Outro clássico de júnior",
      "Dizer “depois” com motivo",
      { mostrar: "Alteração ao vivo" },
      "Prazo: quinta, 23h59"
    ] }
];

Aula.definir({
  numero: 2,
  titulo: "Do problema ao produto",
  subtitulo: "Rascunho: problemas reais e Desafio 02",
  fim: "Fim da aula. Bom desafio!",
  blocos: BLOCOS,
  slides: SLIDES
});
})();
