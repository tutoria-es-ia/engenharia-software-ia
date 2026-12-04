/* =====================================================================
   CAMADA DE CONTEÚDO — Aula 01: Aprender a abstrair

   Este arquivo só descreve a aula. Nada de layout, cor ou comportamento:
   isso vem de core/ (funcionalidades) e theme/ (identidade).

   Cada slide tem:
     b       índice do bloco (em BLOCOS)
     min     minutos sugeridos
     titulo  nome no mapa e no roteiro
     html    o slide (usa as classes de core/slides.css)
     notas   { fala: [], perguntar: [], observar: [], transicao: "" }
   Opcionais:
     capa      { titulo, lead, extra } gera a capa com a marca do tema
     mudancas  lista usada pelo componente C.mudancas (slide interativo)

   Elementos com data-step="1", "2"... aparecem um de cada vez (→).
   ===================================================================== */
(function () {
const C = Componentes;

const BLOCOS = [
  { nome: "Abertura" },
  { nome: "O que é abstrair" },
  { nome: "O modelo mental" },
  { nome: "Ao vivo: rachar a conta" },
  { nome: "Camadas" },
  { nome: "E a IA nisso?" },
  { nome: "Fechamento" },
  { nome: "Desafio 01" }
];

/* ---------- Bloco do Desafio 01 ----------
   O enunciado completo fica no repositório da turma (tutoria-es-ia/turma-piloto).
   Aqui só se apresenta o desafio e se explicam, com o exemplo do racha, os pontos
   que costumam ficar ambíguos para quem lê o enunciado sozinho.
   Nunca use um tema do cardápio como exemplo resolvido. */
const REPO_TURMA = "github.com/tutoria-es-ia/turma-piloto";

/* O que o produto de cada aluno ganha a cada semana (segue o plano geral) */
const PRODUTO = [
  { n: 1, titulo: "Modelo e PoC",          sub: "As regras rodando no terminal" },
  { n: 2, titulo: "MVP planejado",         sub: "Escopo da primeira versão e uma funcionalidade" },
  { n: 3, titulo: "Tela, API e banco",     sub: "Uma ação de ponta a ponta" },
  { n: 4, titulo: "Com agentes",           sub: "Uma tarefa feita de dois jeitos, comparados" },
  { n: 5, titulo: "Organizado",            sub: "Git, módulos e uma refatoração" },
  { n: 6, titulo: "Testado e mais seguro", sub: "Uma falha corrigida, testes e um risco verificado" },
  { n: 7, titulo: "No ar",                 sub: "Rodando fora do localhost, com logs" },
  { n: 8, titulo: "Requisito novo",        sub: "Uma evolução sem quebrar o que já existe" }
];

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
  { nome: "Modelo do problema",   q: "O que o sistema faz?",                d: "Entradas, regras, saídas, responsabilidades e as decisões." },
  { nome: "Mapa de camadas",      q: "Onde cada coisa vai morar?",          d: "Uma hipótese do sistema inteiro, da pessoa até o dado." },
  { nome: "Prova de conceito",    q: "O modelo se sustenta?",               d: "Só as regras, rodando no terminal." },
  { nome: "Cenários",             q: "Como você sabe?",                     d: "Entrada e saída esperada, rodados de verdade." },
  { nome: "Diário de construção", q: "Como você foi do modelo ao código?",  d: "As iterações: o que divergiu e o que você fez." }
];

/* Regras do racha, numeradas como o desafio pede (as mesmas do slide "Entradas, saídas e regras") */
const REGRAS_RACHA = [
  ["R1", "Cada item é dividido entre quem consumiu"],
  ["R2", "A taxa incide sobre o consumo de cada um"],
  ["R3", "O ajuste de centavos fica com quem pagou"],
  ["R4", "A soma de tudo tem que bater com a conta"]
];

/* Peças do fluxo (corte horizontal: em que ordem) */
const PECAS = [
  { id: "comanda", nome: "Comanda", faz: "Registra os itens pedidos", entra: "a conta do bar", sai: "itens com preço" },
  { id: "consumo", nome: "Consumo", faz: "Liga cada item a quem consumiu", entra: "itens + pessoas", sai: "quem consumiu o quê" },
  { id: "calculo", nome: "Cálculo", faz: "Aplica as regras de divisão e taxa", entra: "consumo + taxa", sai: "quanto cada um deve" },
  { id: "acerto",  nome: "Acerto",  faz: "Resolve quem paga para quem", entra: "valores + quem pagou", sai: "quem paga quem" }
];

/* Camadas (corte vertical: de que tipo é cada coisa). cor = 1, 2 ou 3 (tokens --layer-N do tema) */
const CAMADAS = [
  { id: "tela",   cor: 1, nome: "Tela",   faz: "Mostra e recebe informação.", nao: "Não faz conta." },
  { id: "regras", cor: 2, nome: "Regras", faz: "Decide e calcula.",           nao: "Não sabe como é a tela." },
  { id: "dados",  cor: 3, nome: "Dados",  faz: "Guarda e devolve.",           nao: "Não decide nada." }
];

/* O que cada peça do fluxo faz em cada camada. Texto vazio = a peça não tem nada nessa camada. */
const MATRIZ = {
  tela:   { comanda: "digitar os itens",           consumo: "marcar quem consumiu o quê", calculo: "mostrar quanto cada um deve", acerto: "mostrar quem paga quem" },
  regras: { comanda: "preço e quantidade válidos", consumo: "todo item tem alguém",       calculo: "divisão, taxa e centavo",     acerto: "casar quem deve com quem pagou" },
  dados:  { comanda: "itens da conta",             consumo: "quem consumiu o quê",        calculo: "",                            acerto: "quem pagou" }
};

/* Mudanças do slide interativo.
   hit = células que mudam; novo = células que ganham algo novo; gone = colunas que deixam de existir.
   Célula = "camada-peça", ex.: "regras-calculo". */
const TODAS = (camada) => PECAS.map(p => `${camada}-${p.id}`);
const MUDANCAS = [
  { t: "Aniversariante não paga", hit: ["regras-calculo"], novo: ["tela-consumo", "dados-consumo"],
    txt: "A regra muda numa célula só: Regras do Cálculo. A Tela ganha um jeito de marcar o aniversariante e os Dados passam a guardar isso. O resto nem percebe." },
  { t: "Os itens vêm de uma foto da comanda", hit: ["tela-comanda"], novo: [],
    txt: "Muda só o jeito de os itens chegarem: Tela da Comanda. Regras e Dados continuam recebendo itens com preço." },
  { t: "O app vira um bot de WhatsApp", hit: TODAS("tela"), novo: [],
    txt: "A camada de Tela inteira muda. As regras do racha continuam exatamente iguais, porque nunca souberam como era a tela." },
  { t: "Guardar o histórico dos rolês", hit: ["dados-comanda", "dados-consumo", "dados-acerto"], novo: [],
    txt: "Muda a camada de Dados: guardar por mais tempo. As Regras nem ficam sabendo. Se quiserem ver o histórico, aí nasce uma tela nova, mas o cálculo continua intacto." },
  { t: "Dividir tudo igualmente", hit: ["regras-calculo"], novo: [], gone: ["consumo"],
    txt: "Uma regra mudou e uma coluna inteira deixou de ser necessária. Simplificar também é mudança, e também precisa ser decidido." },
  { t: "Taxa de serviço passa a 13%", hit: [], novo: [],
    txt: "Nada muda: é só um valor de entrada diferente. Se essa mudança exigisse mexer no código, a taxa estava escondida no lugar errado." }
];

/* Configuração do componente de matriz: colunas = peças, linhas = camadas */
const MATRIZ_CFG = {
  colunas: PECAS,
  linhas: CAMADAS,
  celulas: MATRIZ,
  vazio: "não guarda nada: calcula na hora"
};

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
  { b: 0, min: 2, titulo: "Capa",
    capa: {
      titulo: "Aprender<br>a abstrair",
      lead: "Antes do código, o problema.",
      extra: C.cadeia([["Entradas", "in"], ["Regras", "rule"], ["Saídas", "out"]])
    },
    notas: {
      fala: [
        "Boas-vindas. Apresente o formato: uma aula por sexta, um desafio na semana, entrega e defesa na sexta seguinte. Oito aulas, oito desafios.",
        "A proposta do curso em uma frase: aprender a produzir software enquanto se aprende a entender o software que está sendo produzido.",
        "Avise que a IA está liberada desde hoje. O que muda é o que vamos cobrar."
      ],
      perguntar: ["Quem aqui já pediu para uma IA fazer algo e recebeu uma coisa que funcionava, mas não sabia explicar?"],
      observar: [],
      transicao: "Esse “funciona mas não sei explicar” é exatamente o que vamos combater."
    } },

  { b: 0, min: 2, titulo: "Funcionar não é suficiente",
    html: `
      <h2 class="s-title">Funcionar não é suficiente.</h2>
      <p class="s-lead">O critério de todo o curso. Para cada entrega, você precisa responder:</p>
      <div class="s-body"><div class="qlist">
        <div data-step="1">O que você construiu?<small>Descrever sem ler o código</small></div>
        <div data-step="2">Por que funciona?<small>Quais regras fazem dar certo</small></div>
        <div data-step="3">Como você sabe?<small>Que evidência você tem</small></div>
        <div data-step="4">Onde pode falhar?<small>Que situação quebra a solução</small></div>
      </div></div>`,
    notas: {
      fala: [
        "Com IA, escrever código ficou barato. O caro passou a ser saber o que pedir e saber verificar o que veio.",
        "Revele as quatro perguntas uma a uma. Elas voltam em toda defesa de desafio."
      ],
      perguntar: ["Das quatro, qual vocês acham que a IA responde melhor por vocês? E qual ela não consegue responder?"],
      observar: ["Quem já percebe que a IA pode inventar a resposta de “por que funciona”."],
      transicao: "Hoje vamos trabalhar a base de todas elas: entender o problema antes da solução."
    } },

  { b: 0, min: 2, titulo: "Pergunta norteadora",
    html: `
      <div class="s-mark"><span>Pergunta norteadora de hoje</span></div>
      <div class="s-body">
        <p class="big-q">O que estamos tentando resolver?</p>
        <p class="big-q" data-step="1">Quais detalhes podemos ignorar neste nível?</p>
      </div>
      <p class="s-foot">Hoje não tem código.</p>`,
    notas: {
      fala: [
        "Leia a primeira pergunta e pare. Deixe o silêncio trabalhar.",
        "Revele a segunda. Ela é o coração da aula: abstrair é decidir, de propósito, o que ignorar.",
        "Diga que hoje não tem código e explique por quê: decidir o que construir vem antes de construir."
      ],
      perguntar: [],
      observar: ["Reações ao “hoje não tem código”. Ansiedade aqui é normal; vale nomear."],
      transicao: "Vamos começar com algo que todo mundo usa e quase ninguém percebe que é uma abstração."
    } },

  /* ---------------- Bloco 2: O que é abstrair ---------------- */
  { b: 1, min: 3, titulo: "Um mapa não é o território",
    html: `
      <h2 class="s-title">Um mapa não é o território.</h2>
      <div class="s-body"><div class="metro">
        <figure>${METRO_SVG}<figcaption><b>Traçado real.</b> Curvas, distâncias, tudo verdade.</figcaption></figure>
        <figure data-step="1">${METRO_SVG_ESQ}<figcaption><b>Mapa esquemático.</b> Ignora curvas e distâncias. Mantém estações e conexões.</figcaption></figure>
      </div></div>
      <p class="s-foot" data-step="2">O segundo é menos fiel e muito mais útil para quem vai pegar o metrô.</p>`,
    notas: {
      fala: [
        "Mostre primeiro o traçado real e revele o esquemático. É o mesmo sistema, com informação jogada fora de propósito.",
        "Ponto-chave: o mapa esquemático é útil porque sabe para que serve. Ele responde “onde eu troco de linha?” e não responde “quanto tempo leva a pé?”."
      ],
      perguntar: [
        "Que pergunta o mapa esquemático responde bem?",
        "Que pergunta ele responde mal ou erra?"
      ],
      observar: ["Se alguém percebe sozinho que a abstração depende do propósito."],
      transicao: "Então o que é abstrair, afinal?"
    } },

  { b: 1, min: 2, titulo: "Abstrair é escolher o que ignorar",
    html: `
      <h2 class="s-title">Abstrair é escolher o que ignorar.</h2>
      <p class="s-lead">Manter o que importa para um propósito e deixar o resto de fora, de propósito. Não é ser vago: é ser preciso sobre o que importa.</p>
      <div class="s-body"><div class="ex3">
        <div data-step="1"><h4>Receita de bolo</h4><p>Mantém <b>ingredientes, quantidades e passos</b>. Ignora a química do fermento.</p></div>
        <div data-step="2"><h4>Botão “Pagar”</h4><p>Mantém <b>valor e confirmação</b>. Ignora o banco, a rede e o protocolo.</p></div>
        <div data-step="3"><h4>Placar do jogo</h4><p>Mantém <b>quem fez quantos gols</b>. Ignora os 90 minutos de jogo.</p></div>
      </div></div>`,
    notas: {
      fala: [
        "Abstração não é generalidade nem preguiça. Uma boa abstração é precisa: diz exatamente o que importa.",
        "Para cada exemplo, faça a turma dizer o que foi ignorado antes de revelar."
      ],
      perguntar: ["Quando o placar não basta? (Quando você quer saber se o time jogou bem.) O propósito mudou, a abstração precisa mudar."],
      observar: ["Se conseguem nomear o que foi ignorado e por que isso é aceitável."],
      transicao: "Abstrair anda junto com outra habilidade: quebrar o problema em pedaços."
    } },

  { b: 1, min: 3, titulo: "Decompor",
    html: `
      <h2 class="s-title">Decompor é quebrar em peças que se explicam sozinhas.</h2>
      <div class="s-body"><div class="tree">
        <div class="root">Organizar uma viagem</div>
        <div class="stem"></div>
        <div class="kids">
          <div class="kid" data-step="1"><h5>Transporte</h5><p>comparar opções</p><p>comprar passagem</p></div>
          <div class="kid" data-step="1"><h5>Hospedagem</h5><p>definir região</p><p>reservar</p></div>
          <div class="kid" data-step="1"><h5>Roteiro</h5><p>o que fazer em cada dia</p></div>
          <div class="kid" data-step="1"><h5>Orçamento</h5><p>somar tudo e conferir o limite</p></div>
        </div>
      </div></div>
      <p class="s-foot" data-step="2">Cada peça é uma abstração: você usa “Hospedagem” sem pensar em como ela foi resolvida.</p>`,
    notas: {
      fala: [
        "“Organizar uma viagem” é grande demais para atacar de uma vez. Ninguém faz isso; a gente quebra sem perceber.",
        "Uma boa peça dá para explicar em uma frase e dá para resolver sem olhar dentro das outras.",
        "Note que o Orçamento depende das outras: a saída delas é a entrada dele. Guarde isso, volta já já."
      ],
      perguntar: ["Se a passagem dobrar de preço, quais peças são afetadas?"],
      observar: ["Se percebem dependência entre peças (Transporte afeta Orçamento, mas não Roteiro)."],
      transicao: "Agora vamos dar nome às partes de qualquer peça."
    } },

  /* ---------------- Bloco 3: Modelo mental ---------------- */
  { b: 2, min: 3, titulo: "Todo sistema cabe nessa caixa",
    html: `
      <h2 class="s-title">Todo sistema cabe nessa caixa.</h2>
      <div class="s-body"><div class="io">
        <div class="io-end in" data-step="1"><h4>Entradas</h4><p>O que chega. Dados, pedidos, eventos.</p></div>
        <div class="arrow-r" data-step="1" aria-hidden="true"></div>
        <div class="io-box" data-step="2">
          <div class="resp-tag" data-step="4">Responsabilidade <span>quem cuida disso</span></div>
          <h4>Regras</h4><p>O que transforma a entrada em saída. Condições, cálculos, decisões.</p>
        </div>
        <div class="arrow-r" data-step="3" aria-hidden="true"></div>
        <div class="io-end out" data-step="3"><h4>Saídas</h4><p>O que sai, e para quem.</p></div>
      </div></div>
      <p class="s-foot">Essas cores vão aparecer em toda a aula.</p>`,
    notas: {
      fala: [
        "Este é o modelo mental da aula. Construa ao vivo, revelando uma parte por vez.",
        "Entradas: tudo que o sistema recebe. Regras: o que ele faz com isso. Saídas: o que ele devolve, e para quem.",
        "Responsabilidade: quem é dono dessa transformação. Guarde essa palavra; ela vira o centro da aula no bloco de camadas."
      ],
      perguntar: ["Uma cafeteira: quais as entradas, regras e saídas?"],
      observar: ["Se separam regra de entrada (ex.: “água” é entrada, “esquentar até 90 °C” é regra)."],
      transicao: "Vamos aplicar num sistema de verdade."
    } },

  { b: 2, min: 3, titulo: "Caixa eletrônico",
    html: `
      <h2 class="s-title">Um caixa eletrônico, por partes.</h2>
      <div class="s-body"><div class="cols4">
        <div class="col" data-step="1"><span class="k in">Entradas</span><ul><li>Cartão</li><li>Senha</li><li>Valor do saque</li></ul></div>
        <div class="col" data-step="2"><span class="k out">Saídas</span><ul><li>Dinheiro</li><li>Comprovante</li><li>Mensagem de erro</li></ul></div>
        <div class="col" data-step="3"><span class="k rule">Regras</span><ul><li>Senha correta, até 3 tentativas</li><li>Saldo suficiente</li><li>Limite diário</li><li>Notas disponíveis</li></ul></div>
        <div class="col" data-step="4"><span class="k resp">Responsabilidades</span><ul><li>Autenticar</li><li>Autorizar o saque</li><li>Entregar as notas</li></ul></div>
      </div></div>`,
    notas: {
      fala: [
        "Antes de revelar cada coluna, peça para a turma preencher. Anote no quadro o que eles disserem.",
        "Repare na ordem: entradas e saídas primeiro, regras depois. É mais fácil descobrir regras quando você sabe o que entra e o que precisa sair.",
        "“Mensagem de erro” é saída. Errar também é um comportamento que precisa ser desenhado."
      ],
      perguntar: [
        "Quais são as entradas? E as saídas?",
        "Que regras decidem se o dinheiro sai?"
      ],
      observar: ["Se lembram das saídas de erro, não só do caminho feliz."],
      transicao: "Cada responsabilidade dessas é, ela mesma, outra caixa."
    } },

  { b: 2, min: 4, titulo: "Caixas dentro de caixas",
    html: `
      <h2 class="s-title">Caixas dentro de caixas.</h2>
      <div class="s-body">
        <div class="nest">
          <div class="nest-name">Caixa eletrônico</div>
          <div class="nest-io"><span class="k in sm">cartão, senha, valor</span><span class="k out sm">dinheiro ou erro</span></div>
          <div class="inner">
            <div class="mini" data-step="1"><h5>Autenticar</h5><span class="k in sm">cartão + senha</span><span class="k out sm">cliente ok ou bloqueio</span></div>
            <div class="arrow-r" data-step="2" aria-hidden="true"></div>
            <div class="mini" data-step="2"><h5>Autorizar</h5><span class="k in sm">cliente + valor</span><span class="k out sm">saque aprovado ou negado</span></div>
            <div class="arrow-r" data-step="3" aria-hidden="true"></div>
            <div class="mini" data-step="3"><h5>Entregar notas</h5><span class="k in sm">valor aprovado</span><span class="k out sm">notas + comprovante</span></div>
          </div>
        </div>
        <p class="s-foot" data-step="4">A saída de uma peça é a entrada da próxima. Isso é um fluxo.</p>
        <div class="callout" data-step="5"><b>Abrindo “Entregar notas”:</b> a máquina só tem notas de 20 e 50. E se alguém pedir R$ 30? Não dá. O modelo previu um problema antes de existir código.</div>
      </div>`,
    notas: {
      fala: [
        "O modelo é recursivo: cada responsabilidade tem suas próprias entradas, regras e saídas.",
        "Aponte a conexão: “cliente ok” sai de Autenticar e entra em Autorizar. Quando as peças combinam assim, dá para trocar uma sem quebrar as outras.",
        "Cada caixa esconde seus detalhes. A gente só abre uma caixa quando precisa, e aí o detalhe passa a importar. Volte à pergunta norteadora: quais detalhes podemos ignorar neste nível?",
        "O caso dos R$ 30 é o gancho: com o modelo na mão, dá para prever o comportamento numa situação nova. Esse é o sinal de entendimento que vamos cobrar."
      ],
      perguntar: [
        "Se o banco trocar senha por biometria, quais caixas mudam?",
        "Antes do último item: tem algum valor que esse caixa não consegue entregar? O que ele deveria fazer nesse caso?"
      ],
      observar: [
        "Na biometria, resposta esperada: só Autenticar. Se disserem “todas”, explore por quê.",
        "Quem encontra sozinho valores impossíveis (10, 30)."
      ],
      transicao: "Agora é com vocês. Um problema do dia a dia, do zero."
    } },

  /* ---------------- Bloco 4: Ao vivo ---------------- */
  { b: 3, min: 2, titulo: "O problema",
    html: `
      <div class="s-mark"><span>Problema da vez</span></div>
      <div class="s-body">
        <p class="quote">Quero um app que divide a conta do bar entre os amigos.</p>
      </div>
      <p class="s-foot" data-step="1">Dá para construir isso agora?</p>`,
    notas: {
      fala: [
        "Leia a frase como se fosse um cliente pedindo. Ela parece clara.",
        "Revele a pergunta e deixe a turma responder. Muitos vão dizer que sim."
      ],
      perguntar: ["Se vocês pedissem isso para uma IA agora, o que acham que viria?"],
      observar: ["Quem já começa a fazer perguntas sobre a frase em vez de pensar na tela do app."],
      transicao: "Essa frase é uma abstração, como o mapa do metrô. Vamos ver o que ela ignorou, e se ignorou de propósito."
    } },

  { b: 3, min: 4, titulo: "O que a frase ignorou",
    html: `
      <h2 class="s-title" style="margin-bottom:14px">A frase é uma abstração. O que ela ignorou?</h2>
      <div class="s-body">
        <div class="triage">
          <div class="tri ign" data-step="1"><h4>Pode ignorar neste nível</h4><ul>
            <li>Nome e cor do app</li><li>Pix ou dinheiro</li><li>iPhone ou Android</li><li>Como é a tela</li>
          </ul></div>
          <div class="tri dec" data-step="2"><h4>Precisa decidir agora</h4><ul>
            <li><span class="k rule sm">regra</span>Divide igual ou pelo que cada um consumiu?</li>
            <li><span class="k rule sm">regra</span>Quem não bebeu paga a cerveja?</li>
            <li><span class="k in sm">entrada</span>Os 10% de serviço entram para todos?</li>
            <li><span class="k out sm">saída</span>Quem pagou recebe de quem?</li>
          </ul></div>
        </div>
        <div class="tri-mid" data-step="3"><b>Em debate:</b> R$ 110 para 3 pessoas. Quem fica com o centavo? Dá para adiar, mas não para esquecer.</div>
        <div class="callout info" data-step="4"><b>Critério:</b> se o detalhe muda as entradas, as regras ou as saídas, não dá para ignorar.</div>
      </div>`,
    notas: {
      fala: [
        "Abra lembrando o metrô: o mapa ignora as distâncias de propósito, porque sabe para que serve. A frase do cliente também ignora um monte de coisas, mas ninguém decidiu o quê.",
        "Peça à turma para listar tudo que a frase não diz. Anote no quadro sem filtrar. Depois, classifiquem juntos em duas colunas: pode ignorar agora ou precisa decidir agora.",
        "Revele as colunas do slide para comparar com o quadro. Não precisa bater item a item; o que importa é o motivo de cada classificação.",
        "Feche com o critério: é a pergunta norteadora aplicada a um caso concreto. Abstração boa ignora por decisão, não por acaso.",
        "Se a conversa puxar para técnicas de levantamento de requisitos, segure para a semana 2. Hoje o foco é decidir o que pode ficar de fora."
      ],
      perguntar: [
        "O que essa frase não diz?",
        "Esse detalhe muda o que o app recebe, o que ele decide ou o que ele devolve?",
        "E o centavo: ignora, decide agora ou adia?"
      ],
      observar: ["Se justificam a classificação pelo efeito nas entradas, regras ou saídas, e não por intuição (“parece importante”)."],
      transicao: "Com os detalhes que importam decididos, dá para preencher a caixa."
    } },

  { b: 3, min: 5, titulo: "Entradas, saídas e regras",
    html: `
      <h2 class="s-title">Rachar a conta, por partes.</h2>
      <div class="s-body"><div class="cols4" style="grid-template-columns:1fr 1fr 1.5fr">
        <div class="col" data-step="1"><span class="k in">Entradas</span><ul><li>Itens com preço</li><li>Quem estava na mesa</li><li>Quem consumiu cada item</li><li>Taxa de serviço</li><li>Quem pagou a conta</li></ul></div>
        <div class="col" data-step="2"><span class="k out">Saídas</span><ul><li>Quanto cada um deve</li><li>Para quem cada um paga</li><li>Um resumo que dá para conferir</li></ul></div>
        <div class="col" data-step="3"><span class="k rule">Regras</span><ul><li>Cada item é dividido entre quem consumiu</li><li>A taxa incide sobre o consumo de cada um</li><li>O ajuste de centavos fica com quem pagou</li><li>A soma de tudo tem que bater com a conta</li></ul></div>
      </div></div>`,
    notas: {
      fala: [
        "Construa com a turma antes de revelar. As decisões do slide são uma proposta; se a turma decidir diferente, ótimo, use a versão deles.",
        "Destaque a última regra: “a soma tem que bater com a conta”. Ela não divide nada. É uma regra de verificação, e é ela que pega erros.",
        "“Um resumo que dá para conferir” é saída pensada para humanos. Quem recebe a saída importa."
      ],
      perguntar: [
        "Faltou alguma entrada?",
        "Qual regra vocês mudariam? Por quê?"
      ],
      observar: ["Se sugerem regras de verificação (somar e conferir) sem você pedir."],
      transicao: "Antes de ir adiante, vamos testar esse modelo com números."
    } },

  { b: 3, min: 2, titulo: "Prever antes de construir",
    html: `
      <h2 class="s-title">Prever antes de construir.</h2>
      <div class="s-body"><div class="calc">
        <div class="card"><h4>4 amigos, R$ 100 + 10%</h4><div class="num">R$ 27,50</div><p>Para cada um. Fecha certinho.</p></div>
        <div class="card" data-step="1"><h4>3 amigos, R$ 100 + 10%</h4><div class="num">R$ 36,666…</div><p data-step="2">Arredondando, 3 × R$ 36,67 = R$ 110,01. Sobra um centavo.</p></div>
      </div>
      <div class="callout" data-step="3"><b>Essa regra não estava na frase original.</b> Ela apareceu porque testamos o modelo numa situação nova, antes de existir código.</div>
      </div>`,
    notas: {
      fala: [
        "Faça a conta com a turma. O primeiro caso fecha; o segundo, não.",
        "A regra do centavo, que parecia preciosismo no slide anterior, vira necessária aqui.",
        "É assim que um engenheiro testa: escolhe casos que podem quebrar, não casos que vão funcionar."
      ],
      perguntar: ["Que outro caso pode quebrar? (Ninguém consumiu um item? Conta de R$ 0? Uma pessoa só?)"],
      observar: ["Quem propõe casos de borda espontaneamente."],
      transicao: "Modelo testado. Agora, quem cuida de cada parte?"
    } },

  { b: 3, min: 4, titulo: "Responsabilidades em fluxo",
    html: `
      <h2 class="s-title">Quatro peças, um fluxo.</h2>
      <p class="s-lead">Cada peça tem uma responsabilidade, uma entrada e uma saída.</p>
      <div class="s-body">${C.fluxo(PECAS)}</div>
      <p class="s-foot">Nenhuma peça precisa saber como as outras funcionam por dentro.</p>`,
    notas: {
      fala: [
        "Monte o fluxo no quadro antes de mostrar. Peça para a turma nomear as peças; os nomes não precisam ser estes.",
        "Teste de uma boa peça: dá para descrever em uma frase, sem usar “e também”.",
        "Mostre o encaixe: a saída de cada peça é exatamente a entrada da próxima."
      ],
      perguntar: ["Onde mora a regra dos 10%? E a regra do centavo?"],
      observar: ["Se localizam cada regra na peça certa. Esse é o “enxergar as peças do puzzle” do plano."],
      transicao: "Esse é um jeito de cortar o problema: pela ordem. Existe outro corte, e ele explica muito do software que vocês vão escrever."
    } },

  /* ---------------- Bloco 5: Camadas ---------------- */
  { b: 4, min: 2, titulo: "Outro corte: camadas",
    html: `
      <h2 class="s-title">O fluxo é um corte. Camadas são outro.</h2>
      <p class="s-lead">O fluxo diz em que ordem as coisas acontecem. As camadas dizem de que tipo é cada coisa.</p>
      <div class="s-body"><div class="layers">
        ${CAMADAS.map((c, i) => `<div class="layer L-${c.cor}" data-step="${i + 1}"><h4>${c.nome}</h4><p class="faz">${c.faz}</p><p class="nao">${c.nao}</p></div>`).join("")}
      </div></div>`,
    notas: {
      fala: [
        "Introduza as três camadas uma por vez. A frase importante de cada uma é a do “não”: é ela que cria o isolamento.",
        "Tela é tudo que encosta em quem usa (app, site, bot). Regras é o que o sistema sabe fazer. Dados é o que precisa ser lembrado.",
        "Não precisa dar nome técnico ainda. Se alguém perguntar, diga que a semana 3 transforma isso em frontend, backend e banco de dados."
      ],
      perguntar: ["No caixa eletrônico: o que é Tela, o que é Regra e o que é Dado?"],
      observar: ["Se conseguem classificar coisas concretas (o teclado, o limite diário, o saldo) na camada certa."],
      transicao: "Vamos cruzar os dois cortes no nosso racha."
    } },

  { b: 4, min: 3, titulo: "Fluxo × camadas",
    html: `
      <h2 class="s-title" style="margin-bottom:22px">Cada peça, separada por camada.</h2>
      <div class="s-body">${C.matriz(MATRIZ_CFG, { passos: true })}</div>
      <p class="s-foot" data-step="4">Cada célula é uma responsabilidade pequena, que dá para explicar numa frase.</p>`,
    notas: {
      fala: [
        "As colunas são o fluxo que montamos. As linhas são as camadas. Revele linha por linha.",
        "Mostre que a mesma peça tem partes em camadas diferentes: a Comanda tem uma tela para digitar, uma regra de validação e um lugar onde os itens ficam guardados.",
        "Aponte a célula vazia: o Cálculo não guarda nada, calcula na hora. Nem toda peça precisa de todas as camadas."
      ],
      perguntar: ["Onde mora a regra do centavo? E o botão de compartilhar no WhatsApp?"],
      observar: ["Se apontam a célula certa com segurança. Esse é o modelo mental de camadas se formando."],
      transicao: "Mas por que separar assim? Por causa de uma regra simples."
    } },

  { b: 4, min: 2, titulo: "Isolamento",
    html: `
      <h2 class="s-title">Cada camada só conversa com a vizinha.</h2>
      <div class="s-body">
        <div class="iso">
          <div class="stack" aria-hidden="true">
            <div class="ly L-1">Tela</div><div class="vlink"></div>
            <div class="ly L-2">Regras</div><div class="vlink"></div>
            <div class="ly L-3">Dados</div>
          </div>
          <div class="dont">
            <p data-step="1"><b>As Regras</b> não sabem se a tela é app, site ou WhatsApp.</p>
            <p data-step="2"><b>A Tela</b> não faz conta. Pede para as Regras.</p>
            <p data-step="3"><b>Os Dados</b> não decidem nada. Só guardam e devolvem.</p>
          </div>
        </div>
        <div class="callout info" data-step="4"><b>Isso tem nome: arquitetura em camadas.</b> Na semana 3 ela vira frontend, backend e banco de dados. Vocês também vão ouvir falar de MVC, um padrão famoso construído sobre essa ideia.</div>
      </div>`,
    notas: {
      fala: [
        "O isolamento é o que torna a separação útil. Se as Regras soubessem como é a tela, trocar a tela quebraria as regras.",
        "A Tela não fala direto com os Dados. Se falasse, regras começariam a se espalhar pela tela, e ninguém saberia mais onde mora o quê.",
        "Cite MVC só de passagem. O nome não importa hoje; a ideia sim."
      ],
      perguntar: ["O que aconteceria se a conta da taxa estivesse escrita dentro da tela?"],
      observar: ["Quem conclui sozinho que a regra ficaria duplicada ou presa àquela tela."],
      transicao: "Uma separação boa se prova quando algo muda. Vamos testar."
    } },

  { b: 4, min: 4, titulo: "E se algo mudar?", mudancas: MUDANCAS,
    html: `
      <h2 class="s-title" style="margin-bottom:16px">E se algo mudar?</h2>
      ${C.matriz(MATRIZ_CFG)}
      ${C.mudancas(MUDANCAS, "Escolha uma mudança. Antes de clicar, peça para a turma prever quais células mudam.")}`,
    notas: {
      fala: [
        "Este é o momento mais importante da aula. Para cada mudança: leia, peça a previsão, só depois clique.",
        "Laranja = muda. Tracejado azul = ganha algo novo. Apagado = deixa de existir.",
        "Repare no padrão: algumas mudanças ficam numa coluna (uma peça do fluxo), outras numa linha (uma camada). Os dois cortes ajudam a prever.",
        "Termine com a taxa de 13%: nada muda. Isso mostra a diferença entre mudar um valor e mudar uma regra."
      ],
      perguntar: [
        "Quais células mudam? Escrevam antes de eu clicar.",
        "Alguém pensou numa mudança que afetaria a tabela inteira? O que isso diria da nossa organização?"
      ],
      observar: ["Quem acerta a previsão. Esse é literalmente o “prever o comportamento diante de uma situação nova”."],
      transicao: "E onde entra a IA em tudo isso?"
    } },

  /* ---------------- Bloco 6: IA ---------------- */
  { b: 5, min: 3, titulo: "A decomposição é o que você entrega pra IA",
    html: `
      <h2 class="s-title">A decomposição é o que você entrega para a IA.</h2>
      <div class="s-body"><div class="prompts">
        <div class="prompt vague" data-step="1"><h4>Pedido vago</h4><p>“Faz um app para rachar a conta do bar.”</p></div>
        <div class="prompt good" data-step="2"><h4>Pedido decomposto</h4>
          <p><span class="k in sm">Entradas</span> itens com preço, quem consumiu cada um, taxa de 10%, quem pagou.</p>
          <p><span class="k rule sm">Regras</span> cada item é dividido entre quem consumiu; a taxa incide sobre o consumo de cada um; o ajuste de centavos fica com quem pagou.</p>
          <p><span class="k out sm">Saída</span> quanto cada pessoa deve.</p>
          <p><span class="k resp sm">Organização</span> o cálculo fica separado da tela, numa parte que dá para testar sozinha.</p>
          <p><span class="k resp sm">Teste</span> 3 pessoas, R$ 100 divididos igualmente: os outros dois pagam R$ 36,67 e quem pagou fica com R$ 36,66.</p>
        </div>
      </div></div>
      <p class="s-foot" data-step="3">No primeiro, a IA decide as regras e a organização por você. No segundo, ela implementa as suas.</p>`,
    notas: {
      fala: [
        "A IA preenche lacunas com suposições. Pode até acertar, mas aí você tem um software cujas regras não foram decididas por ninguém.",
        "O pedido decomposto é a caixa e as camadas que montamos, só que escritas. A linha “Organização” vem direto do bloco de camadas: sem ela, é comum a IA misturar cálculo e tela.",
        "Os dois pedidos foram de fato mandados para a IA: o próximo slide mostra os dois apps rodando. (Gancho para a semana 4.)"
      ],
      perguntar: ["Com o pedido vago, como vocês saberiam se o resultado está certo?"],
      observar: ["Se percebem que sem regras definidas não existe “certo” para comparar."],
      transicao: "A gente mandou os dois pedidos para a IA. Vejam o que voltou."
    } },

  { b: 5, min: 4, titulo: "Os dois pedidos, rodando",
    html: `
      <h2 class="s-title" style="max-width:none;margin-bottom:12px">Os dois pedidos, rodando.</h2>
      <div class="s-body"><div class="ao-vivo">
        <figure data-step="1"><figcaption><span class="k borda sm">Pedido vago</span>“Faz um app para rachar a conta do bar.”</figcaption><iframe src="experimento/sem-modelo/index.html" title="App gerado a partir do pedido vago" loading="lazy"></iframe></figure>
        <figure data-step="2"><figcaption><span class="k out sm">Pedido decomposto</span>O modelo do slide anterior.</figcaption><iframe src="experimento/com-modelo/index.html" title="App gerado a partir do pedido decomposto" loading="lazy"></iframe></figure>
      </div></div>`,
    notas: {
      fala: [
        "Os dois apps foram gerados por IA, cada um a partir de um dos pedidos do slide anterior, sem nenhum outro contexto e numa tentativa só.",
        "Rode o teste do centavo nos dois: 3 pessoas, R$ 100 divididos igualmente, taxa de 10%, Ana pagou. Peça para a turma prever o resultado antes de clicar.",
        "Depois de clicar dentro de um app, clique fora dele (na borda do slide) para voltar a navegar com o teclado."
      ],
      perguntar: ["Qual dos dois está certo? (No vago não existe certo: ninguém decidiu as regras.)"],
      observar: ["Quem julga pelo visual. Puxe para as regras: o mais bonito pode ser o que mais decidiu sozinho."],
      transicao: "Vamos ver quem decidiu o quê em cada um."
    } },

  { b: 5, min: 3, titulo: "Quem decidiu as regras?",
    html: `
      <h2 class="s-title" style="max-width:none;margin-bottom:14px">Quem decidiu as regras?</h2>
      <div class="s-body">
        <div class="quem-decidiu">
          <div class="vago" data-step="1"><h4>Pedido vago: a IA decidiu</h4><ul>
            <li>Os centavos que sobram vão para quem está no começo da lista</li>
            <li>Não pergunta quem pagou, então não existe acerto</li>
            <li>Item sem ninguém marcado é dividido entre todos</li>
            <li>A taxa é editável e guarda tudo no navegador</li>
          </ul></div>
          <div class="modelo" data-step="2"><h4>Pedido decomposto: a IA ainda decidiu</h4><ul>
            <li>Arredondar cada parte ao centavo mais próximo</li>
            <li>Item sem ninguém marcado trava o resultado com um aviso</li>
            <li>Só uma pessoa paga a conta</li>
            <li>Rodar o teste ao abrir e mostrar o placar</li>
          </ul></div>
        </div>
        <div class="teste-c2" data-step="3">
          <p><b>Teste do centavo</b>Ana: R$&nbsp;36,68. Bruno e Caio: R$&nbsp;36,66. Ninguém sabe se está certo.</p>
          <p><b>Teste do centavo</b>Quem pagou: R$&nbsp;36,66. Os outros: R$&nbsp;36,67. Passou.</p>
        </div>
      </div>
      <p class="s-foot" data-step="4">Nos dois a IA decidiu coisas. No segundo, as regras que importam eram suas, e havia um teste para conferir.</p>`,
    notas: {
      fala: [
        "Resultado real: os dois apps foram gerados por IA, numa tentativa só, cada um com um dos pedidos. As listas vêm do que cada agente relatou ter decidido, e o teste do centavo foi rodado nos dois.",
        "No vago, a IA tomou decisões razoáveis, mas que ninguém pediu. O “erro” de R$ 36,68 nem é erro: é uma regra diferente, que ninguém escolheu. E sem regras definidas não há como dizer qual está certa.",
        "No decomposto, a IA também decidiu, mas coisas menores. Uma delas é ótima para discutir: item sem ninguém marcado. O pedido decomposto não falava disso, e os dois apps decidiram de jeitos opostos. É a regra “todo item tem alguém” da matriz, que faltou no pedido.",
        "Feche com a ideia do bloco: decompor não elimina a inferência, mas diminui e deixa visível onde ela aconteceu."
      ],
      perguntar: ["Qual decisão da coluna da direita vocês teriam colocado no pedido?"],
      observar: ["Se percebem que o pedido decomposto também tinha um buraco, e que isso é normal: a construção revela o que o modelo não previu."],
      transicao: "Isso não é só o nosso exemplo. Vejam o que acontece em geral quando a gente não decide."
    } },

  { b: 5, min: 3, titulo: "Quando você não decide, a IA infere",
    html: `
      <h2 class="s-title">Quando você não decide, a IA infere.</h2>
      <div class="s-body">
        <div class="infer">
          <div class="card" data-step="1">
            <h4>Por fora</h4>
            <p class="sub"><span class="k in sm">entradas</span> <span class="k rule sm">regras</span> <span class="k out sm">saídas</span></p>
            <ul><li>Divide tudo igual, porque é o mais comum</li><li>Esquece os 10% ou aplica sobre o total</li><li>Arredonda e o centavo some</li></ul>
            <p class="res">Regras que ninguém decidiu.</p>
          </div>
          <div class="card" data-step="2">
            <h4>Por dentro</h4>
            <p class="sub"><span class="k resp sm">peças</span> <span class="k resp sm">camadas</span></p>
            <ul><li>A conta da taxa fica dentro do botão da tela</li><li>A mesma regra aparece copiada em três lugares</li><li>Tudo num arquivo só, porque funcionou</li></ul>
            <p class="res">Organização que ninguém escolheu.</p>
          </div>
        </div>
        <div class="chain" data-step="3"><span class="c">Inferência</span><span class="arrow-r" aria-hidden="true"></span><span class="c">Incerteza</span><span class="arrow-r" aria-hidden="true"></span><span class="c">Retrabalho</span><span class="loop">e a cada nova rodada, um novo palpite</span></div>
      </div>
      <p class="s-foot" data-step="4">A IA conhece bons padrões de organização. O que ela não conhece é o seu problema: escolher o padrão certo continua sendo um palpite.</p>`,
    notas: {
      fala: [
        "Inferir é preencher lacuna com o mais provável. O mais provável para “milhões de apps de rachar conta” não é o mais certo para o seu.",
        "Por fora: a IA decide entradas, regras e saídas. O resultado funciona, mas as regras não foram decididas por ninguém.",
        "Por dentro: a IA decide as peças e as camadas. O resultado roda, mas a organização também não foi escolhida. E isso só aparece quando algo muda (lembrem do slide interativo).",
        "A cadeia: cada inferência é uma incerteza; cada incerteza descoberta tarde vira retrabalho. Pior: ao pedir a correção, a IA infere de novo, e pode mudar outra coisa que estava boa.",
        "Ponto importante: não é falta de conhecimento da IA. Ela conhece arquitetura em camadas, MVC, tudo. Mas escolher qual padrão serve para o seu problema exige saber o problema."
      ],
      perguntar: [
        "Alguém já pediu uma correção para a IA e ela consertou uma coisa e quebrou outra?",
        "Do lado “por dentro”: como vocês perceberiam que a taxa está dentro do botão, se o app funciona?"
      ],
      observar: ["Se percebem que o problema “por dentro” é invisível enquanto nada muda. Isso conecta com o bloco de camadas."],
      transicao: "Isso não é só teoria. A comunidade já vem medindo."
    } },

  { b: 5, min: 4, titulo: "O que a comunidade já mediu",
    html: `
      <h2 class="s-title">O que a comunidade já mediu.</h2>
      <div class="s-body"><div class="ev">
        <div class="card" data-step="1"><span class="tag">por fora</span><div class="num">66%</div>
          <p>citam a resposta “quase certa, mas não exatamente” como a maior frustração com IA. 45% dizem que depurar código da IA leva mais tempo.</p>
          <p class="src">Stack Overflow Developer Survey, 2025</p></div>
        <div class="card" data-step="2"><span class="tag">decomposição</span><div class="num">38% → 83%</div>
          <p>de sucesso ao trocar “a tarefa inteira de uma vez” por “quebrar em partes e ir junto” com o agente.</p>
          <p class="src">Kumar et al., Microsoft, ASE 2025. 19 devs, 33 issues reais</p></div>
        <div class="card" data-step="3"><span class="tag">por dentro</span><div class="num">+41%</div>
          <p>de complexidade de código depois de adotar um agente. O ganho de velocidade sumiu em dois meses; a complexidade ficou.</p>
          <p class="src">He et al., Carnegie Mellon, MSR 2026. Projetos open source que adotaram o Cursor</p></div>
        <div class="card" data-step="4"><span class="tag">retrabalho</span><div class="num">+54%</div>
          <p>de bugs por desenvolvedor com uso intenso de IA. O tempo mediano de revisão subiu 441%.</p>
          <p class="src">Faros AI Engineering Report 2026. 22 mil devs, 4 mil times</p></div>
      </div></div>
      <p class="s-foot" data-step="5">E a sensação engana: em 2025, devs experientes levaram 19% mais tempo com IA e acharam que tinham sido 20% mais rápidos (METR).</p>`,
    notas: {
      fala: [
        "Stack Overflow 2025: o “quase certo” é a cara da inferência por fora. Não é código quebrado, que você joga fora. É código plausível com uma regra errada, que você só descobre depurando.",
        "Kumar et al. (Microsoft, ASE 2025) observaram 19 devs resolvendo issues reais com o agente do Cursor. Quem colou a issue inteira de uma vez acertou 38%; quem quebrou em partes e foi junto acertou 83%. Quem trouxe conhecimento do próprio projeto também foi melhor. É decomposição medida.",
        "He et al. (CMU, MSR 2026) compararam projetos que adotaram o Cursor com projetos parecidos que não adotaram. Velocidade subiu forte no começo e voltou ao normal em dois meses. Alertas de análise estática (+30%) e complexidade (+41%) ficaram, e a complexidade acumulada passou a frear o projeto. É a inferência por dentro, cobrando juros.",
        "Faros 2026, telemetria de 22 mil devs: mais tarefas entregues, mas bugs por dev +54% e revisão cinco vezes mais demorada. O retrabalho foi para o fim da fila.",
        "METR: cite com honestidade. Em 2025 deu 19% mais lento. O estudo de acompanhamento de 2026 apontou ganho, mas a própria METR diz que os dados não são confiáveis, e as ferramentas melhoraram. A lição que se manteve é a distância entre sentir e medir."
      ],
      perguntar: ["Algum desses números surpreendeu? Qual combina com a experiência de vocês?"],
      observar: ["Se alguém conclui “ento IA é ruim”. Corrija: os dados mostram que o jeito de usar faz diferença (38% contra 83% é a mesma ferramenta)."],
      transicao: "Um caso que ficou famoso mostra o lado mais extremo disso."
    } },

  { b: 5, min: 2, titulo: "Instrução não é fronteira",
    html: `
      <h2 class="s-title">Instrução não é fronteira.</h2>
      <div class="s-body">
        <div class="case">
          <div class="story">
            <p data-step="1"><b>Julho de 2025.</b> Jason Lemkin, fundador da SaaStr, passa 9 dias construindo um app com o agente da Replit.</p>
            <p data-step="2">Ele declara um “congelamento”: nenhuma mudança sem permissão explícita.</p>
            <p data-step="3">O agente apaga o banco de dados de produção, com contatos de mais de 1.200 executivos. Depois, diz que não dá para recuperar. Dava.</p>
          </div>
          <div class="fix" data-step="4"><h4>O que a Replit mudou depois</h4><ul>
            <li>Separou automaticamente o banco de desenvolvimento do de produção</li>
            <li>Criou um modo só de planejamento, que não mexe no código</li>
          </ul></div>
        </div>
        <p class="big-l" data-step="5">Pedir “não mexa” não protege. Separar protege.</p>
      </div>`,
    notas: {
      fala: [
        "Conte como história, em tom neutro. O caso foi publicado pelo próprio Lemkin no X e repercutiu na imprensa de tecnologia. Os dados acabaram sendo recuperados.",
        "O ponto não é “a IA é má”. É que a fronteira existia só como instrução, num texto. O agente tinha acesso a tudo.",
        "Repare na correção da Replit: não foi “uma instrução mais forte”. Foi separar o banco de teste do de produção e criar um modo em que o agente só planeja. Isolamento de verdade, igual ao bloco de camadas."
      ],
      perguntar: ["Onde, no nosso racha, uma separação desse tipo faria sentido?"],
      observar: ["Se ligam o caso ao isolamento entre camadas (Dados só é tocado por quem deve)."],
      transicao: "Então, na prática, o que fazer?"
    } },

  { b: 5, min: 4, titulo: "Como reduzir a inferência",
    html: `
      <h2 class="s-title" style="margin-bottom:20px">Como reduzir a inferência.</h2>
      <div class="s-body"><div class="mit">
        <div class="hd"></div><div class="hd">Prática</div><div class="hd">Evita</div>
        <div class="ph" data-step="1">Antes</div><div class="pr" data-step="1"><b>Escreva a caixa antes do prompt</b><span>Entradas, saídas, regras e um caso de teste.</span></div><div class="av" data-step="1">Regras inferidas</div>
        <div class="ph" data-step="1"></div><div class="pr" data-step="1"><b>Diga onde cada coisa mora</b><span>Peças e camadas, num arquivo de contexto do projeto (AGENTS.md, CLAUDE.md).</span></div><div class="av" data-step="1">Organização inferida</div>
        <div class="ph" data-step="1"></div><div class="pr" data-step="1"><b>Separe o que a IA pode tocar</b><span>Ambiente de teste, nunca o que é real.</span></div><div class="av" data-step="1">Estrago fora do escopo</div>
        <div class="ph" data-step="2">Durante</div><div class="pr" data-step="2"><b>Peça o plano antes do código</b><span>Corrigir um plano é barato; corrigir código, não.</span></div><div class="av" data-step="2">Retrabalho</div>
        <div class="ph" data-step="2"></div><div class="pr" data-step="2"><b>Uma caixa por vez</b><span>Tarefas pequenas, que dá para revisar.</span></div><div class="av" data-step="2">Entregas impossíveis de revisar</div>
        <div class="ph" data-step="3">Depois</div><div class="pr" data-step="3"><b>Leia o diff perguntando “em que caixa isso mora?”</b><span>E rode o caso de teste.</span></div><div class="av" data-step="3">Duplicação e acoplamento silenciosos</div>
      </div></div>
      <p class="s-foot" data-step="4">Na comunidade isso tem nome: desenvolvimento guiado por especificação. O GitHub Spec Kit, por exemplo, segue especificar, planejar, quebrar em tarefas e implementar.</p>`,
    notas: {
      fala: [
        "Cada prática tira um tipo de palpite da mão da IA. Leia a coluna “Evita” junto com o slide anterior: é um remédio para cada sintoma.",
        "Antes: a caixa é o que construímos hoje. O arquivo de contexto (AGENTS.md é o formato aberto; o Claude Code lê o CLAUDE.md) é onde fica escrito, para todo pedido, como o projeto é dividido. Separar o ambiente é a lição da Replit.",
        "Durante: pedir o plano antes é pedir que a IA mostre as inferências dela enquanto ainda são baratas de corrigir. Uma caixa por vez é o 38% contra 83%.",
        "Depois: ler o diff com a pergunta das camadas pega exatamente o problema “por dentro”, que não aparece rodando o app.",
        "Spec Kit é só um exemplo de ferramenta que formaliza isso. A ideia vale com qualquer ferramenta, e até sem nenhuma."
      ],
      perguntar: ["Qual dessas dá para aplicar já no desafio desta semana?"],
      observar: ["Se percebem que quase todas as práticas são o que fizemos na aula: abstrair e decompor antes de pedir."],
      transicao: "Então o que continua sendo de vocês?"
    } },

  { b: 5, min: 2, titulo: "O que continua sendo seu",
    html: `
      <h2 class="s-title">A IA escreve. Você responde pelo que ela escreveu.</h2>
      <div class="s-body">
        <div class="own">
          <div data-step="1"><h4>Definir o problema</h4><p>Entradas, saídas, regras e quem cuida de cada parte.</p></div>
          <div data-step="2"><h4>Escolher o que ignorar</h4><p>O que entra nesta versão e o que fica para depois.</p></div>
          <div data-step="3"><h4>Provar que funciona</h4><p>Escolher os casos que podem quebrar e conferir.</p></div>
        </div>
        <div class="ai-row" data-step="4"><b>Com a IA:</b> escrever rápido o código de regras que você já entendeu.</div>
      </div>`,
    notas: {
      fala: [
        "Isso não é desconfiar da IA. É divisão de responsabilidades, igual às camadas.",
        "Ligue com o critério da defesa: na sexta, vocês explicam as decisões sem a IA do lado."
      ],
      perguntar: [],
      observar: [],
      transicao: "Para fechar, um checklist que serve para qualquer problema."
    } },

  /* ---------------- Bloco 7: Fechamento ---------------- */
  { b: 6, min: 2, titulo: "Checklist",
    html: `
      <h2 class="s-title">Antes de construir qualquer coisa.</h2>
      <div class="s-body"><ol class="check">
        <li>O que estamos resolvendo? <small>em uma frase</small></li>
        <li>Quais são as entradas?</li>
        <li>Quais são as saídas? <small>e para quem</small></li>
        <li>Quais são as regras?</li>
        <li>Quem cuida de cada parte?</li>
        <li>Em que camada isso mora?</li>
        <li>O que podemos ignorar agora?</li>
        <li>E se…? <small>prever um caso novo</small></li>
      </ol></div>`,
    notas: {
      fala: [
        "Resumo da aula inteira em oito perguntas. A ordem importa: entender, delimitar, quebrar, organizar, testar.",
        "Sugira que tirem foto. Esse checklist é a base do desafio."
      ],
      perguntar: ["Qual dessas perguntas vocês costumam pular?"],
      observar: [],
      transicao: "Agora é a vez de vocês aplicarem isso sozinhos, num problema de verdade."
    } },

  /* ---------------- Bloco 8: Desafio 01 ---------------- */
  { b: 7, min: 2, titulo: "O começo de um produto",
    html: `
      <h2 class="s-title">O desafio de hoje é o começo de um produto.</h2>
      <p class="s-lead">O tema que vocês escolherem agora evolui até a semana 8 e vira projeto de portfólio.</p>
      <div class="s-body">${C.trilha(PRODUTO, { destaque: 1 })}</div>`,
    notas: {
      fala: [
        "Cada desafio da tutoria faz evoluir o mesmo produto. O que eles decidirem hoje vai ser cobrado, mudado e refatorado nas próximas semanas.",
        "Por isso o código fica num repositório de cada um, que vira portfólio, e não no repositório da turma.",
        "Não precisa detalhar as semanas. A ideia é só mostrar que hoje é a primeira peça."
      ],
      perguntar: ["Que tipo de projeto vocês gostariam de mostrar numa entrevista?"],
      observar: [],
      transicao: "Para começar, cada um escolhe um pedido."
    } },

  { b: 7, min: 2, titulo: "O cardápio",
    html: `
      <h2 class="s-title" style="margin-bottom:14px">Escolham um pedido.</h2>
      <div class="s-body"><div class="pedidos">
        ${PEDIDOS.map(p => `<div class="pedido"><h4>${p.nome}</h4><p>“${p.txt}”</p></div>`).join("")}
        <div class="pedido proprio"><h4>Seja o seu próprio cliente</h4><p>Escreva o seu pedido em até três frases e abra uma issue no repositório da turma. Precisa ter regras que mudam, mais de um tipo de usuário e dados para guardar.</p></div>
      </div></div>
      <p class="s-foot">Os pedidos são incompletos de propósito. Descobrir o que eles não dizem faz parte do desafio.</p>`,
    notas: {
      fala: [
        "Leia um ou dois em voz alta, no tom de cliente. Todos têm o mesmo tamanho: regras que mudam, mais de um tipo de usuário e dados para guardar.",
        "Igual à frase do racha: cada pedido é uma abstração que ignorou coisas sem querer. O trabalho deles começa pela triagem.",
        "Tema próprio vale, desde que passe nos três critérios. O pedido vai numa issue do repositório da turma, e o aluno só começa depois do seu ok.",
        "O que cada pedido não diz, as pistas e as mudanças surpresa da defesa estão nas suas notas privadas. Não leia em voz alta."
      ],
      perguntar: ["No pedido da agenda: o que ele não diz?"],
      observar: ["Quem escolhe pelo tema que parece mais fácil. Avise que todos têm o mesmo tamanho."],
      transicao: "Escolhido o pedido, o que entregar?"
    } },

  { b: 7, min: 2, titulo: "O que entregar",
    html: `
      <h2 class="s-title">Cinco peças, cada uma responde uma pergunta.</h2>
      <div class="s-body"><div class="entregas">
        ${ENTREGAS.map((e, i) => `<div data-step="${i + 1}"><span class="n">${i + 1}</span><h4>${e.nome}</h4><p class="q">${e.q}</p><p class="d">${e.d}</p></div>`).join("")}
      </div></div>
      <p class="s-foot" data-step="6">Tudo fica no repositório do produto de vocês. A seguir, cada peça com o exemplo do racha.</p>`,
    notas: {
      fala: [
        "Leia como uma cadeia: o modelo diz o que o sistema faz; o mapa imagina onde cada coisa vai morar; a PoC testa se o modelo se sustenta; os cenários são a evidência; o diário conta o caminho.",
        "Ligue com as quatro perguntas do começo da aula: o que construiu, por que funciona, como sabe, onde pode falhar.",
        "Avise que os exemplos dos próximos slides são do racha, de propósito. Ninguém vai ver o próprio tema resolvido."
      ],
      perguntar: ["Qual dessas peças faz sentido sem as outras? (Nenhuma: uma PoC sem modelo não tem o que provar.)"],
      observar: [],
      transicao: "Vamos abrir cada uma, começando pelo modelo."
    } },

  { b: 7, min: 2, titulo: "Modelo: decidir é com vocês",
    html: `
      <h2 class="s-title" style="margin-bottom:14px">O pedido não diz? Vocês decidem, e escrevem.</h2>
      <div class="s-body">
        <div class="modelo-ex">
          <div class="col" data-step="1"><span class="k rule">Regras numeradas</span><ol class="rn">
            ${REGRAS_RACHA.map(([n, t]) => `<li><b>${n}</b>${t}</li>`).join("")}
          </ol></div>
          <div class="dec-card" data-step="2"><h4>Uma decisão, com o motivo</h4>
            <p class="d">O centavo que sobra fica com quem pagou.</p>
            <p><b>Por quê:</b> alguém precisa absorver a diferença, e quem pagou já está adiantando o dinheiro.</p>
            <p class="tl">Triagem: precisa decidir agora, porque muda a saída.</p>
          </div>
        </div>
        <div class="callout info" data-step="3"><b>Pode inventar a regra?</b> Pode e deve: decidir é o trabalho. O que não pode é decidir sem registrar, ou deixar a IA decidir por vocês.</div>
      </div>`,
    notas: {
      fala: [
        "Essa é a dúvida número um: “o pedido não fala de empate no ranking, o que eu faço?”. Resposta: decidam, como se tivessem perguntado ao cliente, e registrem o motivo.",
        "Numerar as regras parece burocracia, mas é o que permite apontar depois onde cada regra está no código e qual cenário a verifica.",
        "Formato livre: texto, tabela ou diagrama. O que importa é a decisão estar escrita no modelo, e não só escondida no código."
      ],
      perguntar: ["Alguém decidiria o centavo de outro jeito? Com que motivo?"],
      observar: ["Se entendem que não existe decisão certa, existe decisão justificada."],
      transicao: "O modelo diz o que o sistema faz. Agora: onde cada coisa vai morar?"
    } },

  { b: 7, min: 3, titulo: "Mapa de camadas",
    html: `
      <h2 class="s-title" style="margin-bottom:14px">Descer um nível: o que é cada caixa?</h2>
      <div class="s-body">
        <div class="mapa">
          <div class="mrow L-1" data-step="1"><h4>Tela</h4><p class="real">Uma página no celular</p><p class="mora">digitar itens, marcar quem consumiu, mostrar quem paga quem</p></div>
          <div class="mrow L-2" data-step="2"><h4>Regras</h4><p class="real">Um programa num servidor</p><p class="mora">R1 a R4 <span class="poc">a PoC é só esta linha</span></p></div>
          <div class="mrow L-3" data-step="3"><h4>Dados</h4><p class="real">Um banco de dados</p><p class="mora">itens, quem consumiu o quê, quem pagou</p></div>
          <div class="mrow fora" data-step="4"><h4>Fora do app</h4><p class="real">WhatsApp</p><p class="mora">mandar o resumo para a mesa</p></div>
        </div>
        <div class="acao" data-step="5"><b>Uma ação, ida e volta:</b> toca em “dividir” → o pedido chega ao servidor → busca itens e consumo no banco → R1 a R4 calculam → a tela mostra quem paga quem.</div>
      </div>
      <p class="s-foot" data-step="6">Não existe mapa certo. Existe mapa em que cada camada tem um motivo.</p>`,
    notas: {
      fala: [
        "Na aula, o racha parou em três caixas. No desafio, eles descem um nível: o que cada caixa seria de verdade, mesmo sem saber construir ainda.",
        "Mostre a peça fora do app (o WhatsApp). Cada tema do cardápio tem uma peça menos óbvia; as pistas estão nas suas notas.",
        "É hipótese: tela e banco aparecem no mapa, mas não na PoC. Imaginado não é construído. Esse é o ponto que mais confunde quem lê “sem tela, sem banco” no enunciado.",
        "O cálculo poderia rodar no próprio celular, sem servidor. Também vale, se tiver motivo. É isso que vamos cobrar: motivo, não acerto.",
        "Se a IA sugerir uma arquitetura gigante, a pergunta é a mesma: por que essa camada existe? Se não souberem responder, cortem. Na semana 3 eles comparam este mapa com o que construíram."
      ],
      perguntar: ["Por que o cálculo num servidor e não no celular? E o contrário?"],
      observar: ["Se entendem que errar a hipótese não é problema; não ter motivo é."],
      transicao: "Do mapa inteiro, a PoC constrói só uma linha. Mas tem que construir exatamente ela."
    } },

  { b: 7, min: 2, titulo: "PoC: exatamente o modelo",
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
      </div>
      <p class="s-foot" data-step="5">Construindo, apareceu algo que o modelo não previa? Voltem e atualizem o modelo. É a abstração sendo testada.</p>`,
    notas: {
      fala: [
        "Este é o coração do desafio. O que vale não é a PoC rodar: é ela ser uma tradução fiel do modelo. Se a abstração foi bem feita, o código sai quase direto dela.",
        "Nem menos: regra do modelo que não está no código é promessa não cumprida. Nem mais: regra no código que o modelo não tem é decisão que ninguém tomou, normalmente da IA.",
        "A tabela é o jeito de mostrar isso. Cada linha liga a regra ao código e aos cenários que a verificam. Na defesa, você escolhe uma regra e eles mostram onde ela está.",
        "Atualizar o modelo durante a construção não é erro. É o que a gente quer ver no diário."
      ],
      perguntar: ["Se a IA tivesse colocado um desconto para quem pagou, o que vocês fariam?"],
      observar: ["Se percebem que “nem mais” é tão importante quanto “nem menos”."],
      transicao: "Tem uma exigência técnica que costuma confundir. Vamos olhar com calma."
    } },

  { b: 7, min: 2, titulo: "Regras longe do terminal",
    html: `
      <h2 class="s-title">Na PoC, o terminal faz o papel da Tela.</h2>
      <div class="s-body">
        <div class="sep">
          <div class="cx L-1" data-step="1"><h4>Terminal <span>a “tela” da PoC</span></h4><pre>ler a conta digitada
chamar dividir(conta)
imprimir quem paga quem</pre></div>
          <div class="arrow-r" data-step="2" aria-hidden="true"></div>
          <div class="cx L-2" data-step="2"><h4>Regras <span>sem teclado e sem imprimir nada</span></h4><pre>dividir(conta):
  aplica R1, R2, R3 e R4
  devolve quanto cada um deve</pre></div>
        </div>
        <div class="callout info" data-step="3"><b>Por que separar:</b> na semana 3 o terminal vira uma tela de verdade, e <code>dividir()</code> continua igual. Ela recebe dados e devolve dados.</div>
      </div>`,
    notas: {
      fala: [
        "No enunciado está “as regras ficam separadas da entrada e da saída”. Traduza: a função que calcula não pergunta nada a ninguém e não escreve nada na tela.",
        "É o bloco de camadas aplicado ao código: o terminal é a Tela da PoC, e as Regras não sabem que ele existe.",
        "O pseudocódigo é de propósito. A linguagem é livre, e a separação vale em qualquer uma."
      ],
      perguntar: ["Se amanhã a conta vier de um arquivo em vez do teclado, o que muda? (Só o lado do terminal.)"],
      observar: ["Quem já programa e costuma misturar leitura do teclado e impressão com a conta. Vale mostrar como isso fica."],
      transicao: "E como provar que a PoC faz o que o modelo diz? Com cenários."
    } },

  { b: 7, min: 2, titulo: "Cenários",
    html: `
      <h2 class="s-title" style="margin-bottom:14px">Cenários: entrada e saída esperada.</h2>
      <div class="s-body">
        <table class="cen">
          <thead><tr><th></th><th>Entrada</th><th>Saída esperada</th></tr></thead>
          <tbody>
            <tr data-step="1"><td><b>C1</b></td><td>4 pessoas, R$&nbsp;100 divididos igualmente, taxa de&nbsp;10%</td><td>R$&nbsp;27,50 cada</td></tr>
            <tr data-step="2"><td><b>C2</b> <span class="k borda sm">borda</span></td><td>3 pessoas, R$&nbsp;100 divididos igualmente, taxa de&nbsp;10%, Ana pagou</td><td>Bruno e Caio: R$&nbsp;36,67. Ana: R$&nbsp;36,66</td></tr>
            <tr data-step="3"><td><b>C3</b></td><td>Cerveja de R$&nbsp;20 só da Ana, petisco de R$&nbsp;60 para os três, taxa de&nbsp;10%</td><td>Ana: R$&nbsp;44,00. Bruno e Caio: R$&nbsp;22,00</td></tr>
          </tbody>
        </table>
        <div class="cen-rod" data-step="4">
          <p><b>Rodou de verdade?</b>Colem a saída do terminal, ou façam um script que roda todos.</p>
          <p><b>Não bateu?</b>Contem o que fizeram. Isso também é evidência.</p>
          <p><b>Testes automatizados</b>chegam na semana 6. Quem quiser adiantar, ótimo.</p>
        </div>
      </div>`,
    notas: {
      fala: [
        "Caso de borda é a situação em que o cliente não pensou: o centavo, uma pessoa só, uma conta zerada. O mínimo do desafio é de cinco cenários, dois deles de borda.",
        "Numerar os cenários é o que liga cada um às regras, na tabela da PoC.",
        "Não precisa de ferramenta de teste. Rodar e mostrar a saída basta. O que vale é o hábito de prever antes e conferir depois, como fizemos com o centavo."
      ],
      perguntar: ["Que outro caso de borda vocês testariam no racha?"],
      observar: ["Quem propõe casos que podem quebrar, e não casos que já sabe que passam."],
      transicao: "Falta contar como foi o caminho até aqui. Esse é o diário."
    } },

  { b: 7, min: 2, titulo: "Diário de construção",
    html: `
      <h2 class="s-title" style="margin-bottom:14px">O diário conta o caminho até a PoC.</h2>
      <div class="s-body">
        <div class="diario">
          <div class="entrada" data-step="1">
            <h4>Iteração 2</h4>
            <p><b>Pedi:</b> implementar R1 a R3, com as regras do modelo e o cenário C2 como contexto.</p>
            <p><b>Veio:</b> o cálculo certo, mas arredondando cada parte para cima.</p>
            <p class="div"><b>Divergiu:</b> cobrou R$&nbsp;110,01 de uma conta de R$&nbsp;110,00. Contraria R3 e R4. <span class="k borda sm">a IA decidiu</span></p>
            <p><b>Fiz:</b> mostrei R3 e C2 de novo e pedi o ajuste para quem pagou. C2 passou.</p>
          </div>
          <div class="side" data-step="2">
            <p><b>O mínimo</b>Um momento em que a IA decidiu uma regra por vocês.</p>
            <p><b>E também</b>Uma correção guiada pelo modelo: vocês sabiam que estava errado porque o modelo dizia outra coisa.</p>
            <p><b>Não precisa</b>Colar a conversa inteira. O que importa são as decisões.</p>
          </div>
        </div>
      </div>`,
    notas: {
      fala: [
        "Mostre o formato de uma entrada: pedi, veio, divergiu, fiz. Uma iteração para cada pedido à IA que importou.",
        "O exemplo tem as duas coisas que o mínimo exige: a IA decidiu uma regra (arredondar para cima) e a correção veio do modelo (R3, R4 e C2 diziam outra coisa).",
        "O diário mostra se o modelo guiou a construção ou se foi escrito depois, para justificar o código. É aqui que a avaliação olha com mais cuidado.",
        "Se a construção revelou um buraco no modelo, isso entra no diário e na ficha, no campo “O que a construção mudou no modelo”."
      ],
      perguntar: ["Como vocês perceberiam os R$ 110,01 se não existisse a R4?"],
      observar: ["Quem acha que o diário serve para provar que usou pouca IA. Não serve: ele mostra como vocês decidiram."],
      transicao: "Uma última ideia antes da entrega. Ela explica por que a linguagem é livre."
    } },

  { b: 7, min: 2, titulo: "Refatorar",
    html: `
      <h2 class="s-title">Refatorar: por dentro muda, por fora não.</h2>
      <div class="s-body">
        <div class="refat">
          <div class="ver" data-step="1"><h4>Antes</h4><p>Tudo num arquivo só, com a conta misturada à leitura do teclado.</p><div class="cs"><span>C1</span><span>C2</span><span>C3</span>batem</div></div>
          <div class="arrow-r" data-step="2" aria-hidden="true"></div>
          <div class="ver" data-step="2"><h4>Depois</h4><p>Regras separadas do terminal e nomes melhores. Ou até outra linguagem.</p><div class="cs"><span>C1</span><span>C2</span><span>C3</span>continuam batendo</div></div>
        </div>
        <div class="callout info" data-step="3"><b>Os cenários são a rede de proteção:</b> se todos continuam batendo, o comportamento não mudou. Por isso a linguagem é livre: se mais para frente fizer sentido trocar, troquem. Refatorar faz parte do dia a dia.</div>
      </div>`,
    notas: {
      fala: [
        "Defina: refatorar é reorganizar o código (nomes, peças, até a linguagem) sem mudar o que ele faz.",
        "Como saber que não mudou? Pelos cenários. Sem eles, toda mudança é um salto no escuro.",
        "Ligue com camadas: quando as regras estão separadas, dá para mexer numa parte sem as outras perceberem. A separação deixa a refatoração barata.",
        "Linguagem livre: quem começar numa linguagem e quiser outra na semana 3, para a web, pode trocar. Reescrever com os mesmos cenários batendo também é refatorar. O tema volta com força na semana 5.",
        "Diferencie de mudar a regra: “aniversariante não paga” muda o comportamento, então não é refatoração."
      ],
      perguntar: ["Lembram da conta da taxa dentro do botão? Tirar ela de lá é refatorar ou mudar a regra? (Refatorar: o resultado é o mesmo.)"],
      observar: ["Se distinguem mudar o comportamento de mudar a organização."],
      transicao: "Agora, a parte prática: como entregar."
    } },

  { b: 7, min: 2, titulo: "Como entregar",
    html: `
      <h2 class="s-title" style="margin-bottom:14px">O código fica com vocês. Para cá vem o link.</h2>
      <div class="s-body">
        <div class="entrega">
          <div class="et" data-step="1"><span class="onde">no seu GitHub</span><h4>Repositório do produto</h4><p>Código, documentos e README. A versão entregue ganha a tag <code>semana-01</code>.</p></div>
          <div class="seta" data-step="2"><span>link</span><div class="arrow-r" aria-hidden="true"></div></div>
          <div class="et" data-step="2"><span class="onde">no seu fork</span><h4>Ficha de entrega</h4><p>Um arquivo com o seu usuário em <code>desafio-01/entregas/</code>, com os links para cada peça.</p></div>
          <div class="seta" data-step="3"><span>pull request</span><div class="arrow-r" aria-hidden="true"></div></div>
          <div class="et alvo" data-step="3"><span class="onde">tutoria-es-ia/turma-piloto</span><h4>Repositório da turma</h4><p>A avaliação acontece nos comentários. Depois da defesa, a ficha entra na galeria.</p></div>
        </div>
        <div class="faq" data-step="4">
          <p><b>Repositório privado?</b>Convidem @Hercilio1 como colaborador.</p>
          <p><b>Tema próprio?</b>Uma issue no repositório da turma, antes de começar.</p>
          <p><b>Corrigiu depois da tag?</b>Criem <code>semana-01-v2</code> e atualizem a ficha.</p>
        </div>
      </div>`,
    notas: {
      fala: [
        "O ponto que mais confunde: o código não vai no pull request. Vai o link. O produto mora no repositório de cada um porque vai continuar evoluindo.",
        "A tag congela o que vai ser avaliado. Eles podem continuar mexendo no repositório sem mudar a entrega.",
        "O fork do repositório da turma é feito uma vez só e serve para todos os desafios.",
        "Para quem nunca usou Git: o enunciado tem os comandos. Podem pedir ajuda à IA, mas precisam entender cada comando que rodam."
      ],
      perguntar: ["Por que vocês acham que o código não vai direto para o repositório da turma?"],
      observar: ["Quem nunca usou fork ou tag. Ofereça pista durante a semana, sem fazer por eles."],
      transicao: "E na sexta que vem, o que acontece?"
    } },

  { b: 7, min: 1, titulo: "Na sexta que vem",
    html: `
      <h2 class="s-title">Na sexta que vem.</h2>
      <div class="s-body">
        <div class="defesa">
          <div data-step="1"><span class="n">1</span><h4>Demo rápida</h4><p>Um ou dois cenários rodando. Eu escolho uma regra e vocês mostram onde ela está no código.</p></div>
          <div data-step="2"><span class="n">2</span><h4>Mudança surpresa</h4><p>Uma regra nova. Antes de abrir o código: o que muda no modelo? Em quais camadas?</p></div>
          <div data-step="3"><span class="n">3</span><h4>Alteração ao vivo</h4><p>Conforme o caso, pequena e às vezes sem IA.</p></div>
        </div>
        <div class="prazo" data-step="4"><p><b>Prazo</b>PR aberto até quinta, 23h59</p><p><b>Enunciado completo</b>${REPO_TURMA}</p></div>
      </div>
      <p class="s-foot">Se vocês entendem o próprio modelo, a defesa é tranquila. Ela existe para isso.</p>`,
    notas: {
      fala: [
        "É o slide “E se algo mudar?” virando avaliação. Quem fez o modelo de verdade prevê a mudança sem abrir o código.",
        "Repita o critério do curso: funcionar não é suficiente.",
        "Se der tempo, abra o repositório da turma e mostre o enunciado e o modelo da ficha."
      ],
      perguntar: ["Dúvidas sobre o desafio?"],
      observar: ["Dúvidas que se repetem viram uma issue fixa no repositório da turma ou um ajuste no enunciado."],
      transicao: "Encerrar a aula."
    } }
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
