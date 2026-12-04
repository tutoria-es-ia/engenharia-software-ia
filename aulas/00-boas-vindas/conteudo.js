/* =====================================================================
   CAMADA DE CONTEÚDO — Aula 00: Boas-vindas
   Apresentação do curso: motivação, o que move o tutor, como vamos
   aprender, as oito semanas e o que se espera da turma.
   Baseada no texto "Tutoria para a galera nova: Engenharia de Software
   com IA" (pasta do curso no Drive).

   Estilos próprios desta aula: estilos.css (nesta pasta).
   Veja o README para a estrutura de cada slide.
   ===================================================================== */
(function () {
const C = Componentes;

const BLOCOS = [
  { nome: "Abertura" },
  { nome: "Por que engenharia" },
  { nome: "O que me move" },
  { nome: "Como vamos aprender" },
  { nome: "O que espero" },
  { nome: "Fechamento" }
];

const SEMANAS = [
  { n: 1, titulo: "Aprender a abstrair",      sub: "Quebrar um problema em peças antes do código" },
  { n: 2, titulo: "Do problema ao produto",   sub: "Da PoC ao MVP: o essencial primeiro" },
  { n: 3, titulo: "Como um sistema funciona", sub: "Da tela ao banco de dados, passando pela API" },
  { n: 4, titulo: "Desenvolvendo com agentes", sub: "Contexto, plano e revisão do que o bot fez" },
  { n: 5, titulo: "Organizando o software",   sub: "Git, arquitetura e dívida técnica" },
  { n: 6, titulo: "Qualidade e segurança",    sub: "Testes, bugs e riscos básicos" },
  { n: 7, titulo: "Saindo do localhost",      sub: "Deploy, logs e o sistema caindo de verdade" },
  { n: 8, titulo: "Desenvolvendo autonomia",  sub: "Uma demanda nova, de ponta a ponta" }
];

const MOTIVOS = [
  { t: "Enxergar o puzzle",            d: "Ver como cada peça se conecta ao todo e decidir o que vem primeiro.",                          s: "semanas 1 e 2" },
  { t: "Organizar o código",           d: "Separar responsabilidades para que humanos e bots não precisem entender tudo de uma vez.",     s: "semanas 3 e 5" },
  { t: "Preparar o terreno dos bots",  d: "Contexto, configuração e tarefas bem cortadas: menos tokens, software melhor.",                 s: "semana 4" },
  { t: "Testar de verdade",            d: "Saber se os testes cobrem o que importa, e não só a tarefa que o bot recebeu.",                s: "semana 6" },
  { t: "Pensar logicamente",           d: "Perceber quando uma sessão com o bot se perdeu, parar e mudar o rumo.",                        s: "o curso todo" },
  { t: "Se adaptar às novidades",      d: "Saber quando uma ferramenta nova faz sentido e como ela se encaixa no que já existe.",         s: "o curso todo" }
];

const SLIDES = [
  /* ---------------- Bloco 1: Abertura ---------------- */
  { b: 0, min: 1, titulo: "Capa",
    capa: {
      rotulo: "Engenharia de Software na Era da IA — aula zero",
      titulo: "Bem-vindos<br>à tutoria",
      lead: "Por que aprender engenharia de software quando um bot escreve o código?"
    },
    notas: {
      fala: [
        "Boas-vindas rápidas. Se a turma ainda não se conhece, uma rodada curta: nome e o que já construiu (com ou sem IA).",
        "Diga que esta aula é curta e sem conteúdo técnico: é para combinar o jogo e mostrar por que vale a pena jogar."
      ],
      perguntar: ["Quem aqui já construiu alguma coisa só conversando com uma IA?"],
      observar: ["Quem já tem experiência com programação, quem já usa IA e quem está começando do zero. Isso ajuda a calibrar as próximas aulas."],
      transicao: "Vamos começar pelo elefante na sala."
    } },

  { b: 0, min: 1, titulo: "O elefante na sala",
    html: `
      <div class="s-mark"><span>O elefante na sala</span></div>
      <div class="s-body">
        <p class="quote">Hoje dá para construir um sistema inteiro conversando com um bot.</p>
      </div>
      <p class="s-foot" data-step="1">Empreendedores animados. Pessoas não técnicas empoderadas. E a gente?</p>`,
    notas: {
      fala: [
        "Isso é verdade e não é ruim. Não vamos fingir que não é.",
        "Lembre de quando fazer um botão aparecer ou sumir conforme o estado do usuário era um desafio empolgante. Hoje o bot faz em segundos."
      ],
      perguntar: [],
      observar: [],
      transicao: "Então vem a pergunta que todo mundo está fazendo."
    } },

  { b: 0, min: 2, titulo: "Então, por que ser engenheiro?",
    html: `
      <h2 class="s-title">Então, por que ser engenheiro de software?</h2>
      <div class="s-body">
        <div class="duvidas">
          <p data-step="1">É realmente necessário?</p>
          <p data-step="2">Não seria o fim da linha da profissão?</p>
          <p data-step="3">O futuro é dos vibe coders?</p>
        </div>
        <div class="callout info" data-step="4"><b>A pergunta melhor:</b> o que da engenharia de software continua importando quando os bots escrevem o código?</div>
      </div>`,
    notas: {
      fala: [
        "Revele as dúvidas uma a uma, com humor. Vale admitir: “talvez eu esteja em negação, sou engenheiro formado; e quando vejo o CEO da Nvidia falando, tremo de medo e de raiva”.",
        "Mude a pergunta. Não é “ainda precisamos de engenheiros?”, é “que conhecimento de engenharia faz diferença quando o código fica barato?”. O curso inteiro tenta responder isso."
      ],
      perguntar: ["Vocês acham que a profissão acaba? Por quê?"],
      observar: ["Medo ou ceticismo sobre a carreira. Vale acolher: a dúvida é legítima, e o curso é uma resposta prática a ela."],
      transicao: "Vou começar pelo motivo mais dramático."
    } },

  /* ---------------- Bloco 2: Por que engenharia ---------------- */
  { b: 1, min: 1, titulo: "Motivo nº 1: o Armagedom",
    html: `
      <div class="s-mark"><span>Motivo nº 1 (o dramático)</span></div>
      <h2 class="s-title">Sobreviver ao Armagedom.</h2>
      <div class="s-body">
        <div class="armagedom">
          <p data-step="1">A bolha estoura. O sistema cai. O Craudinho está fora do ar.</p>
          <p data-step="2">Alguém precisa entrar no servidor, abrir os logs e entender o que aconteceu. Sem um comando de 300 linhas pronto.</p>
          <p data-step="3" class="hero">Vai demorar. Mas essa pessoa vai resolver.</p>
        </div>
      </div>
      <p class="s-foot" data-step="4">Eu gostaria que esse fosse o motivo principal. Não é. Vamos aos sérios.</p>`,
    notas: {
      fala: [
        "É uma piada, mas com um fundo de verdade: alguém precisa entender o sistema quando nada mais funciona. A semana 7 (saindo do localhost) mexe exatamente com logs e falhas reais.",
        "Não se demore. O objetivo é quebrar o gelo."
      ],
      perguntar: [],
      observar: [],
      transicao: "Agora, falando sério: o que acontece quando você pede um produto para o bot?"
    } },

  { b: 1, min: 2, titulo: "A PoC bonitinha",
    html: `
      <h2 class="s-title">Parabéns, você tem uma PoC bonitinha. E agora?</h2>
      <div class="s-body">
        <div class="jornada">
          <div class="etapa poc" data-step="1"><h4>PoC</h4><p>Rodando em localhost. Features rasas. Reinventando a roda.</p><span class="quem">o bot chega aqui rápido</span></div>
          <div class="seta" data-step="2" aria-hidden="true"><span>E agora?</span></div>
          <div class="etapa" data-step="2"><h4>MVP</h4><p>O essencial, no ar, resolvendo o problema de verdade.</p></div>
          <div class="arrow-r" data-step="3" aria-hidden="true"></div>
          <div class="etapa" data-step="3"><h4>Produto que evolui</h4><p>Daqui a dois meses, ainda dá para adicionar coisas sem refazer tudo.</p></div>
        </div>
      </div>
      <p class="s-foot" data-step="4">Sem decidir o caminho, você queima horas e tokens refatorando porque, no começo, só queria uma calculadora cor neon.</p>`,
    notas: {
      fala: [
        "PoC é prova de conceito: mostra que a ideia é possível. MVP é o produto mínimo viável (ou, para os não nerds, o craque do time).",
        "O bot é ótimo para chegar na PoC. O que vem depois exige saber quebrar o problema em etapas e tomar decisões que não te prendam lá na frente.",
        "Gancho: a semana 2 é inteira sobre esse “e agora?”."
      ],
      perguntar: ["Alguém já teve uma PoC que funcionava e travou na hora de evoluir?"],
      observar: [],
      transicao: "Esse é o primeiro dos motivos sérios. Tem mais."
    } },

  { b: 1, min: 3, titulo: "Os motivos sérios",
    html: `
      <h2 class="s-title" style="margin-bottom:22px">Os motivos sérios.</h2>
      <div class="s-body"><div class="motivos">
        ${MOTIVOS.map((m, i) => `<div data-step="${i + 1}"><h4>${m.t}</h4><p>${m.d}</p><span class="sem">${m.s}</span></div>`).join("")}
      </div></div>
      <p class="s-foot" data-step="7">Não adianta ter o melhor bot do mundo se não sabemos organizar o trabalho que vamos delegar a ele.</p>`,
    notas: {
      fala: [
        "Cada cartão é um motivo e diz em que semana do curso vamos trabalhar isso. É uma prévia do currículo sem chamar de currículo.",
        "Testar: o agente escreve testes pensando só na tarefa dele. Quem decide se eles cobrem o que importa? E complexidade: dá para cobrar do bot algo que você não sabe que existe?",
        "Adaptar: engenheiro de software é treinado a nunca se acomodar. E ainda assim a gente espreme até o último suco do antigo. O WordPress está vivo até hoje."
      ],
      perguntar: ["Qual desses vocês acham que mais falta para quem só usa IA?"],
      observar: ["Quais motivos geram mais reação. Bom termômetro do que a turma já sentiu na pele."],
      transicao: "Isso é o que justifica o curso. Agora, o que me move a dar ele."
    } },

  /* ---------------- Bloco 3: O que me move ---------------- */
  { b: 2, min: 2, titulo: "O que me move",
    html: `
      <div class="s-mark"><span>O que me move</span></div>
      <div class="s-body">
        <p class="quote">Cada feature, cada story, cada commit é uma peça de um puzzle grande.</p>
        <p class="s-lead vicio" data-step="1">Quando você entende como uma peça pequena se conecta com todo o resto, vicia.</p>
      </div>
      <p class="s-foot" data-step="2">Quero que vocês sintam isso, e não só vejam o bot fazendo.</p>`,
    notas: {
      fala: [
        "Fale em primeira pessoa. Conte um momento em que a peça “encaixou” para você: um bug que finalmente fez sentido, um sistema que você passou a enxergar inteiro.",
        "A ideia do puzzle volta na primeira aula: abstrair é exatamente enxergar as peças."
      ],
      perguntar: [],
      observar: [],
      transicao: "E isso aqui é um jeito novo de tentar passar esse vício adiante."
    } },

  { b: 2, min: 1, titulo: "Um experimento",
    html: `
      <h2 class="s-title">Não é a melhor forma de formar devs. É um experimento.</h2>
      <div class="s-body"><div class="own">
        <div data-step="1"><h4>Usar o que temos hoje</h4><p>Os bots entram desde a primeira semana, sem culpa.</p></div>
        <div data-step="2"><h4>Descobrir juntos</h4><p>O que funciona e o que não funciona vamos aprender no caminho.</p></div>
        <div data-step="3"><h4>Ajustar a rota</h4><p>Se algo não estiver funcionando, mudamos. Falem.</p></div>
      </div></div>`,
    notas: {
      fala: [
        "Humildade sincera: é uma tentativa de ajudar conhecidos a virarem bons desenvolvedores, não um método pronto.",
        "Peça feedback desde já. Vale combinar um canal (mensagem, conversa no fim da sexta)."
      ],
      perguntar: [],
      observar: [],
      transicao: "Então, como vai funcionar?"
    } },

  /* ---------------- Bloco 4: Como vamos aprender ---------------- */
  { b: 3, min: 2, titulo: "Mudar a ordem",
    html: `
      <h2 class="s-title">Vamos mudar a ordem.</h2>
      <div class="s-body"><div class="caminhos">
        <div class="cam velho" data-step="1">
          <h4>O caminho clássico</h4>
          <ol><li>Sintaxe</li><li>Laços em Java</li><li>Exercícios</li><li>Mais exercícios</li><li>Finalmente, um produto</li></ol>
        </div>
        <div class="cam novo" data-step="2">
          <h4>O nosso caminho</h4>
          <ol><li>Construir desde a primeira semana</li><li>Um problema aparece</li><li>Estudar o conceito que resolve</li><li>Entender o que foi construído</li></ol>
          <span class="loop">e repete</span>
        </div>
      </div></div>
      <p class="s-foot" data-step="3">Não é deixar de aprender a programar. É usar os bots para mudar a ordem e o jeito de aprender.</p>`,
    notas: {
      fala: [
        "Vale a pena aprender laços em Java? Sim! Só talvez não precise começar por aí.",
        "Lógica e leitura de código vão acelerar o trabalho de vocês, e para ter autonomia esses fundamentos ficam cada vez mais importantes. Eles entram aos poucos, enquanto vocês produzem.",
        "Se alguém já está fazendo curso por fora, ótimo: os dois caminhos se completam."
      ],
      perguntar: [],
      observar: ["Quem fica inseguro por não saber programar ainda. Reforce que dá para começar assim."],
      transicao: "O ritmo é sempre o mesmo."
    } },

  { b: 3, min: 1, titulo: "O ritmo",
    html: `
      <h2 class="s-title">Toda semana, o mesmo ritmo.</h2>
      <div class="s-body">
        <div class="ritmo">
          <div data-step="1"><span class="dia">Sexta</span><h4>Aula</h4><p>Os conceitos e um exemplo ao vivo.</p></div>
          <div class="arrow-r" data-step="2" aria-hidden="true"></div>
          <div data-step="2"><span class="dia">Durante a semana</span><h4>Desafio</h4><p>O problema e os critérios. O caminho é com vocês.</p></div>
          <div class="arrow-r" data-step="3" aria-hidden="true"></div>
          <div data-step="3"><span class="dia">Sexta seguinte</span><h4>Entrega e defesa</h4><p>Mostrar, explicar as decisões e contar o que aprendeu.</p></div>
        </div>
        <p class="ritmo-total" data-step="4">8 aulas, 8 desafios e uma avaliação final. Sempre que der, os desafios constroem um mesmo produto.</p>
      </div>`,
    notas: {
      fala: [
        "O desafio define o problema, os requisitos e os critérios de aceitação, mas não entrega o caminho. Vai ter bloqueio, e lidar com ele faz parte.",
        "Eu dou pistas quando precisar, sem antecipar a resposta.",
        "Na defesa pode vir uma pergunta ou uma pequena alteração nova, às vezes sem IA."
      ],
      perguntar: ["Sexta funciona para todo mundo?"],
      observar: [],
      transicao: "E é isso que vamos cobrir nas oito semanas."
    } },

  { b: 3, min: 2, titulo: "As oito semanas",
    html: `
      <h2 class="s-title" style="margin-bottom:20px">Oito semanas, um produto.</h2>
      <div class="s-body">${C.trilha(SEMANAS, { passos: true, destaque: 1 })}</div>`,
    notas: {
      fala: [
        "Passe rápido, uma por clique. Não é para explicar cada uma, é para dar a sensação de jornada: da ideia ao sistema rodando de verdade.",
        "Repare na ordem: primeiro entender o problema, depois o produto, depois o sistema, e só então os agentes. Organização, qualidade e deploy vêm quando já existe algo para organizar, testar e publicar.",
        "A semana 8 fecha com uma demanda nova, quase sem ajuda. É o teste de autonomia."
      ],
      perguntar: ["Qual dessas semanas vocês estão mais curiosos para chegar?"],
      observar: [],
      transicao: "Com tudo isso, o que eu espero de vocês?"
    } },

  /* ---------------- Bloco 5: O que espero ---------------- */
  { b: 4, min: 2, titulo: "A regra do jogo",
    html: `
      <h2 class="s-title">A regra do jogo.</h2>
      <p class="s-lead">Pode usar o bot para fazer uma feature inteira. Desde que consiga explicar:</p>
      <div class="s-body"><div class="qlist">
        <div data-step="1">O que ela faz<small>Descrever sem ler o código</small></div>
        <div data-step="2">Por que funciona<small>Quais regras fazem dar certo</small></div>
        <div data-step="3">Como testar<small>Que evidência você tem</small></div>
        <div data-step="4">Onde pode falhar<small>Que situação quebra a solução</small></div>
      </div></div>
      <p class="s-foot" data-step="5">E, de vez em quando, vamos desligar os bots para ver o que ficou na cabeça.</p>`,
    notas: {
      fala: [
        "Esse é o critério central do curso: funcionar não é suficiente.",
        "Desligar os bots não é castigo. É o jeito de vocês mesmos saberem o que aprenderam."
      ],
      perguntar: ["Das quatro, qual vocês acham mais difícil de responder sobre um código que a IA escreveu?"],
      observar: [],
      transicao: "Além da regra, tem a atitude."
    } },

  { b: 4, min: 2, titulo: "O que espero de vocês",
    html: `
      <h2 class="s-title">O que espero de vocês.</h2>
      <div class="s-body"><ol class="check">
        <li>Construir desde a primeira semana</li>
        <li>Travar, pesquisar e destravar</li>
        <li>Defender as próprias decisões</li>
        <li>Perguntar sem medo</li>
        <li>Saber quando parar uma sessão perdida com o bot</li>
        <li>Me dizer o que não está funcionando</li>
      </ol></div>`,
    notas: {
      fala: [
        "Travar é esperado. O que conta é o que vocês fazem quando travam: pesquisar e tentar antes de pedir a resposta. Eu dou pistas, não soluções.",
        "Defender decisões: na sexta, “o bot fez assim” não é resposta. “Escolhi assim porque…” é.",
        "O último item é sério: o experimento depende do feedback de vocês."
      ],
      perguntar: [],
      observar: [],
      transicao: "E duas coisas que eu não vou ensinar, mas vocês deveriam buscar."
    } },

  { b: 4, min: 1, titulo: "Dever de casa para a vida",
    html: `
      <h2 class="s-title">Dever de casa para a vida.</h2>
      <div class="s-body"><div class="dupla">
        <div data-step="1"><h4>Identificar problemas</h4>
          <p>Somos viciados em resolver problemas claros. Farejar qual é o problema, aquele buraco que pede um produto, é outra habilidade.</p>
          <p class="nota">Não sou bom nisso. Me ensinem.</p></div>
        <div data-step="2"><h4>Ler</h4>
          <p>Gosta de ler? Não? Aprenda a gostar. Os bots adoram ler e adoram nos fazer ler.</p>
          <p class="nota">Meta: processar um volume de O Senhor dos Anéis por dia.</p></div>
      </div></div>`,
    notas: {
      fala: [
        "Tom leve. São habilidades que fazem diferença e que a tutoria não cobre diretamente.",
        "Identificar problemas: assuma que você também está aprendendo. Convide a turma a trazer ideias."
      ],
      perguntar: ["Alguém tem uma indicação de livro? Vale anotar e compartilhar com a turma."],
      observar: [],
      transicao: "Para fechar: por onde a gente começa."
    } },

  /* ---------------- Bloco 6: Fechamento ---------------- */
  { b: 5, min: 1, titulo: "Primeira parada: abstração",
    html: `
      <h2 class="s-title">Primeira parada: abstração.</h2>
      <div class="s-body"><div class="next">
        <div class="card"><h4>Aula 01 — Aprender a abstrair</h4><p>Antes da sintaxe de qualquer linguagem, algo mais primordial: enxergar as peças do puzzle.</p></div>
        <div class="side">
          <p><b>Para pensar até lá</b>Um problema do seu dia a dia que daria um app</p>
          <p><b>Para trazer</b>Dúvidas, medos e uma indicação de livro</p>
        </div>
      </div></div>`,
    notas: {
      fala: [
        "Isso aqui foi eu tentando seduzir vocês a começar a primeira fase. Espero que tenha funcionado.",
        "Combine o horário da próxima sexta e o canal de comunicação da turma."
      ],
      perguntar: ["Dúvidas sobre o formato?"],
      observar: [],
      transicao: "Fim. Até sexta."
    } }
];

Aula.definir({
  numero: 0,
  titulo: "Boas-vindas",
  subtitulo: "Por que, como e o que vem por aí",
  fim: "Fim da aula zero.",
  blocos: BLOCOS,
  slides: SLIDES
});
})();
