/* =====================================================================
   CAMADA DE CONTEÚDO — Aula 01: Aprender a abstrair

   Versão enxuta (05/12/2026), depois da primeira aula dada: um conceito
   central (entradas, regras, saídas), um exemplo do começo ao fim (o
   racha da conta) e uma pausa para dúvidas no fim de cada bloco.
   O que saiu e por quê: docs/avaliacao-aula-01.md.

   Cada slide tem:
     b        índice do bloco (em BLOCOS)
     min      minutos sugeridos
     titulo   nome no mapa e no roteiro
     html     o slide (classes de core/slides.css e de estilos.css)
     roteiro  lista, na ordem da aula:
                "bullet de até 6 palavras"
                { mostrar: "o que o próximo clique revela" }
                { pergunta: "...", resposta: "resposta ideal" }
   Opcionais:
     capa      { titulo, lead, extra } gera a capa com a marca do tema
     mudancas  lista usada pelo componente C.mudancas (slide interativo)

   Cada { mostrar } corresponde a um data-step do slide, na mesma ordem.
   Confira com: node ferramentas/verificar.js 01
   ===================================================================== */
(function () {
const C = Componentes;

const BLOCOS = [
  { nome: "Abertura", pausa: false },
  { nome: "Abstrair" },
  { nome: "Abstração 1: a caixa" },
  { nome: "Abstração 2: o fluxo" },
  { nome: "Abstração 3: as camadas" },
  { nome: "E a IA nisso?" },
  { nome: "Desafio 01" }
];

/* ---------- Bloco do Desafio 01 ----------
   O enunciado completo fica no repositório da turma (tutoria-es-ia/turma-piloto).
   Nunca use um tema do cardápio como exemplo resolvido. As notas privadas do
   tutor (o que cada pedido não diz, pistas, mudanças surpresa) ficam fora daqui. */
const REPO_TURMA = "github.com/tutoria-es-ia/turma-piloto";

/* Cardápio: o mesmo texto do enunciado no repositório da turma */
const PEDIDOS = [
  { nome: "Bolão",      txt: "Todo campeonato a gente faz bolão na firma e eu conto os pontos na mão. Queria algo que calculasse os pontos de cada um e mostrasse o ranking." },
  { nome: "Agenda",     txt: "Sou barbeiro, trabalho sozinho e às vezes marco dois clientes no mesmo horário. Queria que o cliente visse os horários livres e marcasse." },
  { nome: "Pelada",     txt: "Toda quinta é a mesma briga: quem confirmou, quem ficou de fora e time desequilibrado. Queria algo que fechasse a lista e sorteasse os times." },
  { nome: "Fidelidade", txt: "Tenho uma cafeteria com cartão de carimbo e o pessoal vive perdendo. Queria trocar por pontos: comprou, acumula, troca por um café." },
  { nome: "Empréstimo", txt: "No meu prédio o pessoal empresta furadeira, escada, cadeira de praia… e ninguém sabe com quem está. Queria controlar quem pegou o quê e até quando." }
];

/* As cinco entregas e a pergunta que cada uma responde */
const ENTREGAS = [
  { nome: "Modelo do problema",   q: "O que o sistema faz?",               d: "Entradas, regras numeradas, saídas e as decisões." },
  { nome: "Mapa de camadas",      q: "Onde cada coisa vai morar?",         d: "Uma hipótese, da tela até o dado." },
  { nome: "Prova de conceito",    q: "O modelo se sustenta?",              d: "Só as regras, rodando no terminal." },
  { nome: "Cenários",             q: "Como você sabe?",                    d: "Pelo menos 5, dois de borda, rodados de verdade." },
  { nome: "Diário de construção", q: "Como foi do modelo ao código?",      d: "O que pediu, o que divergiu, o que fez." }
];

/* Regras do racha, numeradas como o desafio pede */
const REGRAS_RACHA = [
  ["R1", "Cada item é dividido entre quem consumiu"],
  ["R2", "A taxa incide sobre o consumo de cada um"],
  ["R3", "O centavo que sobra fica com quem pagou"],
  ["R4", "A soma de tudo bate com a conta"]
];

/* As três abstrações da aula. q = a pergunta que cada uma responde.
   d aparece no slide de apresentação; ex, no resumo antes de pedir à IA. */
const ABSTRACOES = [
  { tipo: "caixa",   nome: "A caixa",    q: "O que o sistema faz?",
    d: "O que entra, as regras e o que sai.",
    ex: "Itens, consumo e taxa entram. R1 a R4. Sai quem paga quem." },
  { tipo: "fluxo",   nome: "O fluxo",    q: "Quem faz cada passo, em que ordem?",
    d: "Abrindo a caixa: caixas menores, cada uma passando a saída para a próxima.",
    ex: "Comanda, Consumo, Cálculo, Acerto. E o Cálculo se abre em R1, R2 e R3." },
  { tipo: "camadas", nome: "As camadas", q: "De que tipo é cada coisa?",
    d: "Tela, regras e dados separados, para mudar um sem quebrar o outro.",
    ex: "A Tela mostra, as Regras calculam, os Dados guardam." }
];

/* Peças do fluxo: em que ordem as coisas acontecem */
const PECAS = [
  { id: "comanda", nome: "Comanda", faz: "Registra os itens pedidos",          entra: "a conta do bar",       sai: "itens com preço" },
  { id: "consumo", nome: "Consumo", faz: "Liga cada item a quem consumiu",     entra: "itens + pessoas",      sai: "quem consumiu o quê" },
  { id: "calculo", nome: "Cálculo", faz: "Aplica as regras de divisão e taxa", entra: "consumo + taxa",       sai: "quanto cada um deve" },
  { id: "acerto",  nome: "Acerto",  faz: "Resolve quem paga para quem",        entra: "valores + quem pagou", sai: "quem paga quem" }
];

/* Camadas: de que tipo é cada coisa. cor = 1, 2 ou 3 (--layer-N do tema) */
const CAMADAS = [
  { id: "tela",   cor: 1, nome: "Tela",   faz: "Mostra e recebe informação.", nao: "Não faz conta." },
  { id: "regras", cor: 2, nome: "Regras", faz: "Decide e calcula.",           nao: "Não sabe como é a tela." },
  { id: "dados",  cor: 3, nome: "Dados",  faz: "Guarda e devolve.",           nao: "Não decide nada." }
];

/* Mudanças do slide interativo: hit = camadas que mudam; novo = ganham algo novo */
const MUDANCAS = [
  { t: "Vira bot de WhatsApp", hit: ["tela"], novo: [],
    txt: "Só a Tela muda. As regras do racha continuam iguais, porque nunca souberam como era a tela." },
  { t: "Aniversariante não paga", hit: ["regras"], novo: ["tela", "dados"],
    txt: "A regra muda. A Tela ganha um jeito de marcar o aniversariante e os Dados guardam quem é." },
  { t: "Guardar o histórico dos rolês", hit: ["dados"], novo: [],
    txt: "Só os Dados: guardar por mais tempo. O cálculo nem fica sabendo." },
  { t: "Taxa passa a 13%", hit: [], novo: [],
    txt: "Nada muda: é só um valor de entrada. Se precisasse mexer no código, a taxa estava escondida no lugar errado." }
];

const METRO_SVG = `
<svg viewBox="0 0 500 260" role="img" aria-label="Linhas de metrô desenhadas com o traçado real, cheias de curvas">
  <path d="M20 210 C90 150 130 250 200 175 S330 70 480 110" fill="none" stroke="var(--primary)" stroke-width="7" stroke-linecap="round"/>
  <path d="M70 20 C120 80 170 70 200 175 S260 250 400 245" fill="none" stroke="var(--out)" stroke-width="7" stroke-linecap="round"/>
  <path d="M30 120 C120 110 240 150 330 95 S430 30 480 40" fill="none" stroke="var(--in)" stroke-width="7" stroke-linecap="round"/>
  <g fill="var(--surface)" stroke="var(--text)" stroke-width="3">
    <circle cx="200" cy="175" r="8"/><circle cx="173" cy="123" r="8"/><circle cx="314" cy="98" r="8"/>
    <circle cx="60" cy="185" r="5"/><circle cx="420" cy="100" r="5"/><circle cx="330" cy="246" r="5"/><circle cx="460" cy="42" r="5"/><circle cx="95" cy="48" r="5"/>
  </g>
</svg>`;
const METRO_SVG_ESQ = `
<svg viewBox="0 0 500 260" role="img" aria-label="As mesmas linhas desenhadas como mapa esquemático, só com retas">
  <path d="M30 170 H470" fill="none" stroke="var(--primary)" stroke-width="7" stroke-linecap="round"/>
  <path d="M170 25 V170 L250 245 H420" fill="none" stroke="var(--out)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M30 90 H320 L400 170" fill="none" stroke="var(--in)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="var(--surface)" stroke="var(--text)" stroke-width="3">
    <circle cx="170" cy="170" r="9"/><circle cx="170" cy="90" r="9"/><circle cx="400" cy="170" r="9"/>
    <circle cx="80" cy="170" r="5"/><circle cx="290" cy="170" r="5"/><circle cx="80" cy="90" r="5"/><circle cx="250" cy="90" r="5"/><circle cx="170" cy="40" r="5"/><circle cx="330" cy="245" r="5"/>
  </g>
</svg>`;

const SLIDES = [
  /* ---------------- Bloco 1: Abertura ---------------- */
  { b: 0, min: 1, titulo: "Capa",
    capa: {
      titulo: "Aprender<br>a abstrair",
      lead: "Antes do código, o problema.",
      extra: C.cadeia([["Entradas", "in"], ["Regras", "rule"], ["Saídas", "out"]])
    },
    roteiro: [
      "Hoje: um modelo mental só",
      "Quase nada de código",
      "Interrompam a qualquer hora"
    ] },

  { b: 0, min: 1, titulo: "Pergunta norteadora",
    html: `
      <div class="s-mark"><span>Pergunta norteadora de hoje</span></div>
      <div class="s-body">
        <p class="big-q">O que estamos tentando resolver?</p>
        <p class="big-q" data-step="1">Quais detalhes podemos ignorar agora?</p>
      </div>`,
    roteiro: [
      "Ler a primeira e parar",
      { mostrar: "Segunda pergunta" },
      "Essa é a aula inteira",
      "Ignorar é decisão, não preguiça"
    ] },

  /* ---------------- Bloco 2: Abstrair ---------------- */
  { b: 1, min: 3, titulo: "Um mapa não é o território",
    html: `
      <h2 class="s-title">Um mapa não é o território.</h2>
      <div class="s-body">
        <div class="metro">
          <figure>${METRO_SVG}<figcaption><b>Traçado real.</b> Curvas, distâncias, tudo verdade.</figcaption></figure>
          <figure data-step="1">${METRO_SVG_ESQ}<figcaption><b>Mapa esquemático.</b> Só estações e conexões.</figcaption></figure>
        </div>
        <div class="callout info" data-step="2"><b>Abstrair é escolher o que ignorar.</b> Fica o que serve ao propósito.</div>
      </div>`,
    roteiro: [
      "Traçado real: tudo verdade",
      { pergunta: "Como ir de uma estação a outra?", resposta: "Difícil de ver: as curvas escondem as conexões." },
      { mostrar: "Mapa esquemático" },
      "Mesmas linhas, curvas jogadas fora",
      { pergunta: "Que pergunta esse mapa responde bem?", resposta: "Onde trocar de linha e quantas estações faltam." },
      { mostrar: "A definição" },
      "Fica o que serve ao propósito",
      "Planta baixa ignora o rejunte"
    ] },

  { b: 1, min: 2, titulo: "Três abstrações",
    html: `
      <h2 class="s-title" style="margin-bottom:22px">Três abstrações que um engenheiro sempre usa.</h2>
      <div class="s-body">${C.abstracoes(ABSTRACOES, { passos: true })}</div>
      <p class="s-foot" data-step="4">Mesmo problema, três perguntas diferentes. Hoje vamos usar as três no racha.</p>`,
    roteiro: [
      "Servem para qualquer problema",
      { mostrar: "A caixa" },
      "O que o sistema faz",
      { mostrar: "O fluxo" },
      "Abre a caixa: peças em ordem",
      { mostrar: "As camadas" },
      "Separa por tipo de coisa",
      { mostrar: "Três perguntas" },
      "Hoje: as três no racha",
      "Cada uma vira um bloco"
    ] },

  /* ---------------- Bloco 3: Abstração 1, a caixa ---------------- */
  { b: 2, min: 2, titulo: "Todo sistema cabe nessa caixa",
    html: `
      <h2 class="s-title">O que o sistema faz?</h2>
      <div class="s-body"><div class="io">
        <div class="io-end in" data-step="1"><h4>Entradas</h4><p>O que chega. Dados, pedidos, eventos.</p></div>
        <div class="arrow-r" data-step="1" aria-hidden="true"></div>
        <div class="io-box" data-step="2" style="padding-top:26px"><h4>Regras</h4><p>O que transforma a entrada em saída.</p></div>
        <div class="arrow-r" data-step="3" aria-hidden="true"></div>
        <div class="io-end out" data-step="3"><h4>Saídas</h4><p>O que sai, e para quem.</p></div>
      </div></div>
      <p class="s-foot">Todo sistema cabe nessa caixa. Essas cores aparecem na aula inteira.</p>`,
    roteiro: [
      "Abstração 1: a caixa",
      "Todo sistema cabe nela",
      { mostrar: "Entradas" },
      "O que chega ao sistema",
      { mostrar: "Regras" },
      "O que transforma a entrada",
      { mostrar: "Saídas" },
      "O que sai, e para quem",
      { pergunta: "Numa cafeteira: entradas, regras, saídas?", resposta: "Água e pó entram. Aquecer e passar é a regra. Café sai." }
    ] },

  { b: 2, min: 1, titulo: "O problema",
    html: `
      <div class="s-mark"><span>Problema da vez</span></div>
      <div class="s-body">
        <p class="quote">Quero um app que divide a conta do bar entre os amigos.</p>
      </div>
      <p class="s-foot" data-step="1">Dá para construir isso agora?</p>`,
    roteiro: [
      "Ler no tom de cliente",
      "Vai ser o exemplo da aula",
      { mostrar: "Dá para construir agora?" },
      { pergunta: "O que a IA entregaria com isso?", resposta: "Algo que funciona, com regras que ela inventou." }
    ] },

  { b: 2, min: 4, titulo: "O que a frase ignorou",
    html: `
      <h2 class="s-title" style="margin-bottom:14px">A frase é uma abstração. O que ela ignorou?</h2>
      <div class="s-body">
        <div class="triage">
          <div class="tri ign" data-step="1"><h4>Pode ignorar agora</h4><ul>
            <li>Nome e cor do app</li><li>Pix ou dinheiro</li><li>iPhone ou Android</li><li>Como é a tela</li>
          </ul></div>
          <div class="tri dec" data-step="2"><h4>Precisa decidir agora</h4><ul>
            <li><span class="k rule sm">regra</span>Divide igual ou pelo que cada um consumiu?</li>
            <li><span class="k rule sm">regra</span>Quem não bebeu paga a cerveja?</li>
            <li><span class="k in sm">entrada</span>Os 10% de serviço entram para todos?</li>
            <li><span class="k out sm">saída</span>Quem pagou recebe de quem?</li>
          </ul></div>
        </div>
        <div class="callout info" data-step="3"><b>Critério:</b> se o detalhe muda as entradas, as regras ou as saídas, não dá para ignorar.</div>
      </div>`,
    roteiro: [
      "A frase também é abstração",
      "Mas ignorou sem querer",
      { pergunta: "O que essa frase não diz?", resposta: "Como divide, a taxa, quem pagou, quem usa, em que tela." },
      { mostrar: "Pode ignorar agora" },
      "Não muda nenhuma conta",
      { mostrar: "Precisa decidir agora" },
      "Cada uma muda o resultado",
      { mostrar: "O critério" },
      "Muda entrada, regra ou saída?",
      "Então decide agora"
    ] },

  { b: 2, min: 3, titulo: "Rachar a conta, por partes",
    html: `
      <h2 class="s-title">Rachar a conta, por partes.</h2>
      <div class="s-body"><div class="cols4" style="grid-template-columns:1fr 1fr 1.6fr">
        <div class="col" data-step="1"><span class="k in">Entradas</span><ul><li>Itens com preço</li><li>Quem consumiu cada item</li><li>Taxa de serviço</li><li>Quem pagou a conta</li></ul></div>
        <div class="col" data-step="2"><span class="k out">Saídas</span><ul><li>Quanto cada um deve</li><li>Quem paga quem</li></ul></div>
        <div class="col" data-step="3"><span class="k rule">Regras</span><ol class="rn">${REGRAS_RACHA.map(([n, t]) => `<li><b>${n}</b>${t}</li>`).join("")}</ol></div>
      </div></div>`,
    roteiro: [
      "Preencher com a turma antes",
      { mostrar: "Entradas" },
      "Tudo que o app recebe",
      { mostrar: "Saídas" },
      "Saída antes da regra: facilita",
      { mostrar: "Regras numeradas" },
      "Numerar: dá para apontar depois",
      "R3 resolve o centavo",
      { pergunta: "Para que serve a R4?", resposta: "Pegar erro: as partes somadas têm que dar a conta." },
      "Essa é a caixa do racha"
    ] },

  /* ---------------- Blocos 4 e 5: Abstrações 2 e 3, o fluxo e as camadas ---------------- */
  { b: 3, min: 4, titulo: "Abrindo a caixa",
    html: `
      <h2 class="s-title" style="max-width:none;margin-bottom:28px">Quem faz cada passo, em que ordem?</h2>
      <div class="s-body">
        <div class="nest" style="margin-top:12px">
          <div class="nest-name">Racha da conta</div>
          <div class="nest-io"><span class="k in sm">conta, consumo, taxa</span><span class="k out sm">quem paga quem</span></div>
          <div data-step="1">${C.fluxo(PECAS)}</div>
        </div>
        <p class="s-foot" data-step="2" style="margin-top:14px">A saída de uma peça é a entrada da próxima. Isso é um fluxo.</p>
        <div class="callout info" data-step="3" style="margin-top:10px"><b>Caixas dentro de caixas:</b> abrindo o Cálculo, aparecem R1, R2 e R3.</div>
      </div>`,
    roteiro: [
      "Abstração 2: muda a pergunta",
      "Agora: quem faz, em que ordem?",
      "Caixa fechada: só entra e sai",
      { mostrar: "Abrir a caixa" },
      "Dentro, quatro caixas menores",
      "Uma responsabilidade cada",
      { pergunta: "Onde mora a regra dos 10%?", resposta: "No Cálculo. Só ele aplica a taxa." },
      { mostrar: "Saída vira entrada" },
      "Isso é um fluxo",
      { mostrar: "Abrir o Cálculo" },
      "Caixas dentro de caixas",
      "Lá dentro: R1, R2, R3",
      "Abre só a que interessa"
    ] },

  { b: 4, min: 4, titulo: "Tela, Regras, Dados", mudancas: MUDANCAS,
    html: `
      <h2 class="s-title" style="margin-bottom:18px">De que tipo é cada coisa?</h2>
      <div class="s-body">
        ${C.camadas(CAMADAS, { passos: true })}
        <div data-step="4">${C.mudancas(MUDANCAS, "Escolha uma mudança. Antes de clicar, a turma prevê o que muda.")}</div>
      </div>`,
    roteiro: [
      "Abstração 3: muda a pergunta",
      "Fluxo: ordem. Camadas: tipo.",
      { mostrar: "Tela" },
      "Mostra e recebe. Não calcula.",
      { mostrar: "Regras" },
      "Decide e calcula. Não vê tela.",
      { mostrar: "Dados" },
      "Guarda e devolve. Não decide.",
      { mostrar: "Botões de mudança" },
      "Sempre prever antes de clicar",
      { pergunta: "Vira bot de WhatsApp. O que muda?", resposta: "Só a Tela. As regras continuam iguais." },
      { pergunta: "Aniversariante não paga. O que muda?", resposta: "A regra. A Tela ganha um campo e os Dados guardam quem é." },
      { pergunta: "E se a taxa virar 13%?", resposta: "Nada. É só um valor de entrada." },
      { pergunta: "Fluxo e camadas: qual a diferença?", resposta: "Fluxo é a ordem dos passos. Camadas é o tipo de cada coisa." },
      "Nomes técnicos: semana 3"
    ] },

  /* ---------------- Bloco 6: E a IA nisso? ---------------- */
  { b: 5, min: 4, titulo: "Mesmo app, dois pedidos",
    html: `
      <h2 class="s-title" style="max-width:none;margin-bottom:12px">Mesmo app, dois pedidos.</h2>
      <div class="s-body"><div class="ao-vivo">
        <figure data-step="1"><figcaption><span class="k borda sm">Pedido vago</span>“Faz um app para rachar a conta do bar.”</figcaption><iframe src="experimento/sem-modelo/index.html" title="App gerado a partir do pedido vago" loading="lazy"></iframe></figure>
        <figure data-step="2"><figcaption><span class="k out sm">Pedido decomposto</span>A caixa do racha, escrita: entradas, regras, saída e um teste.</figcaption><iframe src="experimento/com-modelo/index.html" title="App gerado a partir do pedido decomposto" loading="lazy"></iframe></figure>
      </div></div>`,
    roteiro: [
      "Dois agentes, uma tentativa cada",
      "Mesmo problema, pedidos diferentes",
      { mostrar: "App do pedido vago" },
      "Teste: 3 pessoas, R$ 100, 10%",
      { pergunta: "Quanto cada um paga aqui?", resposta: "Ana R$ 36,68. Bruno e Caio R$ 36,66." },
      { mostrar: "App do pedido decomposto" },
      "Mesmo teste",
      { pergunta: "E aqui?", resposta: "Quem pagou R$ 36,66. Os outros R$ 36,67." },
      { pergunta: "Qual dos dois está certo?", resposta: "Só o segundo tem regra para comparar." },
      "Clicar fora do app para navegar"
    ] },

  { b: 5, min: 2, titulo: "Quebrar em partes",
    html: `
      <h2 class="s-title">Quebrar em partes mais que dobra o acerto.</h2>
      <div class="s-body">
        <div class="ganho">
          <div class="g vago" data-step="1"><span class="num">38%</span><p>A tarefa inteira, de uma vez</p></div>
          <div class="g parte" data-step="2"><span class="num">83%</span><p>Quebrada em partes, junto com o agente</p></div>
        </div>
        <div class="callout info" data-step="3"><b>Quebrar exige abstrair:</b> saber o que ignorar agora para cuidar de uma parte só.</div>
      </div>
      <p class="s-foot">Issues reais resolvidas com o agente do Cursor. Kumar et al., Microsoft, ASE 2025: 19 desenvolvedores, 33 issues.</p>`,
    roteiro: [
      "Estudo da Microsoft, 2025",
      { mostrar: "Tarefa inteira: 38%" },
      "Mesma ferramenta, mesmos problemas",
      { mostrar: "Em partes: 83%" },
      "Só mudou o jeito de pedir",
      { mostrar: "Ligação com abstrair" },
      "Quebrar exige saber ignorar",
      "Ressalva: estudo pequeno, 19 pessoas"
    ] },

  { b: 5, min: 2, titulo: "Antes de pedir à IA",
    html: `
      <h2 class="s-title" style="margin-bottom:22px">Antes de pedir à IA, responda as três.</h2>
      <div class="s-body">
        ${C.abstracoes(ABSTRACOES, { texto: "ex" })}
        <div class="callout info" data-step="1" style="margin-top:20px"><b>E sempre:</b> o que podemos ignorar agora? E se…?</div>
      </div>`,
    roteiro: [
      "As três, aplicadas ao racha",
      "Pode pedir ajuda à IA",
      "Mas você lê e decide",
      { mostrar: "E sempre" },
      "Ignorar agora; prever o caso novo",
      { pergunta: "Qual dessas vocês pulariam?", resposta: "Quase sempre fluxo e camadas: a IA decide sozinha." }
    ] },

  /* ---------------- Bloco 7: Desafio 01 ---------------- */
  { b: 6, min: 2, titulo: "O cardápio",
    html: `
      <h2 class="s-title" style="margin-bottom:18px">Escolham um pedido.</h2>
      <div class="s-body"><div class="pedidos">
        ${PEDIDOS.map(p => `<div class="pedido"><h4>${p.nome}</h4><p>“${p.txt}”</p></div>`).join("")}
        <div class="pedido proprio"><h4>Seja o seu próprio cliente</h4><p>Escreva o seu pedido em até três frases e abra uma issue no repositório da turma. Precisa ter regras que mudam, mais de um tipo de usuário e dados para guardar.</p></div>
      </div></div>`,
    roteiro: [
      "Ele vira o seu produto",
      "Tema evolui até a semana 8",
      "Ler um pedido em voz alta",
      "Incompletos de propósito",
      "Primeiro passo: a triagem",
      "Tema próprio: issue antes",
      "Não revelar o que falta"
    ] },

  { b: 6, min: 2, titulo: "O que entregar",
    html: `
      <h2 class="s-title">Cinco peças, cada uma responde uma pergunta.</h2>
      <div class="s-body"><div class="entregas">
        ${ENTREGAS.map((e, i) => `<div data-step="${i + 1}"><span class="n">${i + 1}</span><h4>${e.nome}</h4><p class="q">${e.q}</p><p class="d">${e.d}</p></div>`).join("")}
      </div></div>
      <p class="s-foot">Exemplos de cada peça, com o racha, no enunciado: ${REPO_TURMA}</p>`,
    roteiro: [
      { mostrar: "Modelo do problema" },
      "Caixa e fluxo, escritos",
      { mostrar: "Mapa de camadas" },
      "Camadas: uma hipótese",
      { mostrar: "Prova de conceito" },
      "Só as regras, no terminal",
      { mostrar: "Cenários" },
      "Cinco, dois de borda",
      { mostrar: "Diário de construção" },
      "Pedi, veio, divergiu, fiz",
      { pergunta: "Qual faz sentido sem as outras?", resposta: "Nenhuma: PoC sem modelo não tem o que provar." }
    ] },

  { b: 6, min: 3, titulo: "PoC: exatamente o modelo",
    html: `
      <h2 class="s-title" style="margin-bottom:14px">A PoC cobre exatamente o modelo.</h2>
      <div class="s-body">
        <div class="poc-ex">
          <div class="nm">
            <p data-step="1"><b>Nem menos.</b> Toda regra do modelo está no código.</p>
            <p data-step="2"><b>Nem mais.</b> Nada no código que o modelo não decidiu.</p>
            <p class="ia" data-step="3">A IA inventou uma regra? Ou ela vira decisão no modelo, ou sai do código.</p>
          </div>
          <table class="rastro" data-step="4">
            <thead><tr><th>Regra do modelo</th><th>Onde está no código</th><th>Cenários</th></tr></thead>
            <tbody>
              <tr><td><b>R1</b> Item dividido entre quem consumiu</td><td><code>dividir_itens()</code></td><td>C1, C3</td></tr>
              <tr><td><b>R2</b> Taxa sobre o consumo de cada um</td><td><code>aplicar_taxa()</code></td><td>C1, C2, C3</td></tr>
              <tr><td><b>R3</b> Centavo fica com quem pagou</td><td><code>ajustar_centavos()</code></td><td>C2</td></tr>
              <tr><td><b>R4</b> A soma bate com a conta</td><td><code>conferir_total()</code></td><td>todos</td></tr>
            </tbody>
          </table>
        </div>
      </div>`,
    roteiro: [
      "O coração do desafio",
      { mostrar: "Nem menos" },
      "Toda regra está no código",
      { mostrar: "Nem mais" },
      "Nada que o modelo não decidiu",
      { mostrar: "Regra inventada pela IA" },
      "Vira decisão ou sai",
      { mostrar: "Tabela regra → código" },
      "Na defesa: aponte a regra",
      { pergunta: "A IA pôs desconto para quem pagou. E aí?", resposta: "Ou vira decisão no modelo, ou sai do código." }
    ] },

  { b: 6, min: 2, titulo: "Como entregar",
    html: `
      <h2 class="s-title" style="margin-bottom:14px">O código fica com vocês. Para cá vem o link.</h2>
      <div class="s-body">
        <div class="entrega">
          <div class="et" data-step="1"><span class="onde">no seu GitHub</span><h4>Repositório do produto</h4><p>Código, documentos e README. A versão entregue ganha a tag <code>semana-01</code>.</p></div>
          <div class="seta" data-step="2"><span>link</span><div class="arrow-r" aria-hidden="true"></div></div>
          <div class="et" data-step="2"><span class="onde">no seu fork</span><h4>Ficha de entrega</h4><p>Um arquivo com o seu usuário em <code>desafio-01/entregas/</code>, com os links.</p></div>
          <div class="seta" data-step="3"><span>pull request</span><div class="arrow-r" aria-hidden="true"></div></div>
          <div class="et alvo" data-step="3"><span class="onde">tutoria-es-ia/turma-piloto</span><h4>Repositório da turma</h4><p>A avaliação acontece nos comentários do PR.</p></div>
        </div>
        <div class="faq">
          <p><b>Repositório privado?</b>Convidem @Hercilio1 como colaborador.</p>
          <p><b>Tema próprio?</b>Uma issue no repositório da turma, antes de começar.</p>
          <p><b>Corrigiu depois da tag?</b>Criem <code>semana-01-v2</code> e atualizem a ficha.</p>
        </div>
      </div>`,
    roteiro: [
      "Código não vai no PR",
      { mostrar: "Repositório do produto" },
      "Portfólio, evolui 8 semanas",
      "Tag congela a entrega",
      { mostrar: "Ficha no fork" },
      "Fork uma vez só",
      { mostrar: "Pull request na turma" },
      "Avaliação nos comentários",
      { pergunta: "Por que o código não vem pra cá?", resposta: "Porque o produto é de vocês e continua evoluindo." }
    ] },

  { b: 6, min: 1, titulo: "Na sexta que vem",
    html: `
      <h2 class="s-title">Na sexta que vem.</h2>
      <div class="s-body">
        <div class="defesa">
          <div data-step="1"><span class="n">1</span><h4>Demo rápida</h4><p>Um ou dois cenários rodando. Eu escolho uma regra e vocês mostram onde ela está no código.</p></div>
          <div data-step="2"><span class="n">2</span><h4>Mudança surpresa</h4><p>Uma regra nova. Antes de abrir o código: o que muda no modelo? Em quais camadas?</p></div>
          <div data-step="3"><span class="n">3</span><h4>Alteração ao vivo</h4><p>Pequena, às vezes sem IA.</p></div>
        </div>
        <div class="prazo"><p><b>Prazo</b>PR aberto até quinta, 23h59</p><p><b>Enunciado completo</b>${REPO_TURMA}</p></div>
      </div>`,
    roteiro: [
      { mostrar: "Demo rápida" },
      "Eu escolho uma regra",
      { mostrar: "Mudança surpresa" },
      "É o “e se” de hoje",
      { mostrar: "Alteração ao vivo" },
      "Às vezes sem IA",
      "Prazo: quinta, 23h59",
      "Criar grupo da turma"
    ] }
];

Aula.definir({
  numero: 1,
  titulo: "Aprender a abstrair",
  subtitulo: "Modelo mental e Desafio 01",
  fim: "Fim da aula. Bom desafio!",
  blocos: BLOCOS,
  slides: SLIDES
});
})();
