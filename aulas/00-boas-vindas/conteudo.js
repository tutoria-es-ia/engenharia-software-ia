/* =====================================================================
   CAMADA DE CONTEÚDO — Aula 00: Boas-vindas
   Apresentação do curso: motivação, o que move o tutor, como vamos
   aprender, as oito semanas e o que se espera da turma.
   Baseada no texto "Tutoria para a galera nova: Engenharia de Software
   com IA" (pasta do curso no Drive).

   Estilos próprios desta aula: estilos.css (nesta pasta).
   Veja o README para a estrutura de cada slide e do roteiro.
   ===================================================================== */
(function () {
const C = Componentes;

const BLOCOS = [
  { nome: "Abertura", pausa: false },
  { nome: "Por que engenharia" },
  { nome: "O que me move", pausa: false },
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
    roteiro: [
      "Boas-vindas rápidas",
      "Aula curta, sem técnica",
      { pergunta: "Quem já construiu algo só com IA?", resposta: "Sem certa: serve para calibrar a turma." }
    ] },

  { b: 0, min: 1, titulo: "O elefante na sala",
    html: `
      <div class="s-mark"><span>O elefante na sala</span></div>
      <div class="s-body">
        <p class="quote">Hoje dá para construir um sistema inteiro conversando com um bot.</p>
      </div>
      <p class="s-foot" data-step="1">Empreendedores animados. Pessoas não técnicas empoderadas. E a gente?</p>`,
    roteiro: [
      "Ler a frase. É verdade.",
      { mostrar: "E a gente?" },
      "Botão que some era desafio",
      "Hoje o bot faz"
    ] },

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
    roteiro: [
      { mostrar: "É realmente necessário?" },
      "Com humor",
      { mostrar: "Fim da linha?" },
      "Tremo com o CEO da Nvidia",
      { mostrar: "Vibe coders?" },
      { mostrar: "A pergunta melhor" },
      "O curso responde isso",
      { pergunta: "Vocês acham que a profissão acaba?", resposta: "Sem certa: acolha o medo e mude a pergunta." }
    ] },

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
    roteiro: [
      "Quebra-gelo, passar rápido",
      { mostrar: "A bolha estoura" },
      { mostrar: "Alguém abre os logs" },
      "Semana 7: logs de verdade",
      { mostrar: "Essa pessoa resolve" },
      { mostrar: "Vamos aos sérios" }
    ] },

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
    roteiro: [
      "PoC: prova de conceito",
      { mostrar: "PoC" },
      "O bot chega aqui rápido",
      { mostrar: "E agora? MVP" },
      "MVP: produto mínimo viável",
      { mostrar: "Produto que evolui" },
      "Decidir o caminho evita refazer",
      { mostrar: "Calculadora cor neon" },
      "Semana 2 é esse “e agora?”",
      { pergunta: "Já travou ao evoluir uma PoC?", resposta: "Sem certa: puxe histórias reais da turma." }
    ] },

  { b: 1, min: 3, titulo: "Os motivos sérios",
    html: `
      <h2 class="s-title" style="margin-bottom:22px">Os motivos sérios.</h2>
      <div class="s-body"><div class="motivos">
        ${MOTIVOS.map((m, i) => `<div data-step="${i + 1}"><h4>${m.t}</h4><p>${m.d}</p><span class="sem">${m.s}</span></div>`).join("")}
      </div></div>
      <p class="s-foot" data-step="7">Não adianta ter o melhor bot do mundo se não sabemos organizar o trabalho que vamos delegar a ele.</p>`,
    roteiro: [
      { mostrar: "Enxergar o puzzle" },
      "Semanas 1 e 2",
      { mostrar: "Organizar o código" },
      "Semanas 3 e 5",
      { mostrar: "Preparar o terreno dos bots" },
      "Semana 4: menos tokens",
      { mostrar: "Testar de verdade" },
      "Bot testa só a própria tarefa",
      { mostrar: "Pensar logicamente" },
      "Saber matar sessão perdida",
      { mostrar: "Se adaptar às novidades" },
      "WordPress vivo até hoje",
      { mostrar: "Melhor bot não basta" },
      { pergunta: "Qual mais falta para quem só usa IA?", resposta: "Sem certa: anote para calibrar as aulas." }
    ] },

  /* ---------------- Bloco 3: O que me move ---------------- */
  { b: 2, min: 2, titulo: "O que me move",
    html: `
      <div class="s-mark"><span>O que me move</span></div>
      <div class="s-body">
        <p class="quote">Cada feature, cada story, cada commit é uma peça de um puzzle grande.</p>
        <p class="s-lead vicio" data-step="1">Quando você entende como uma peça pequena se conecta com todo o resto, vicia.</p>
      </div>
      <p class="s-foot" data-step="2">Quero que vocês sintam isso, e não só vejam o bot fazendo.</p>`,
    roteiro: [
      "Falar em primeira pessoa",
      "Contar uma peça que encaixou",
      { mostrar: "Vicia" },
      { mostrar: "Sentir, não só ver" },
      "Puzzle volta na Aula 01"
    ] },

  { b: 2, min: 1, titulo: "Um experimento",
    html: `
      <h2 class="s-title">Não é a melhor forma de formar devs. É um experimento.</h2>
      <div class="s-body"><div class="own">
        <div data-step="1"><h4>Usar o que temos hoje</h4><p>Os bots entram desde a primeira semana, sem culpa.</p></div>
        <div data-step="2"><h4>Descobrir juntos</h4><p>O que funciona e o que não funciona vamos aprender no caminho.</p></div>
        <div data-step="3"><h4>Ajustar a rota</h4><p>Se algo não estiver funcionando, mudamos. Falem.</p></div>
      </div></div>`,
    roteiro: [
      "Humildade sincera",
      { mostrar: "Usar o que temos" },
      "Bots desde a semana 1",
      { mostrar: "Descobrir juntos" },
      { mostrar: "Ajustar a rota" },
      "Combinar canal de feedback"
    ] },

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
    roteiro: [
      { mostrar: "Caminho clássico" },
      "Laços em Java valem, depois",
      { mostrar: "Nosso caminho" },
      "Construir, travar, estudar, entender",
      { mostrar: "Não é largar programação" },
      "Curso por fora complementa"
    ] },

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
    roteiro: [
      { mostrar: "Aula na sexta" },
      { mostrar: "Desafio na semana" },
      "Problema e critérios, não caminho",
      "Eu dou pista, não resposta",
      { mostrar: "Entrega e defesa" },
      "Às vezes sem IA",
      { mostrar: "8 aulas, um produto" },
      { pergunta: "Sexta funciona para todos?", resposta: "Combinar horário e criar o grupo da turma." }
    ] },

  { b: 3, min: 2, titulo: "As oito semanas",
    html: `
      <h2 class="s-title" style="margin-bottom:20px">Oito semanas, um produto.</h2>
      <div class="s-body">${C.trilha(SEMANAS, { passos: true, destaque: 1 })}</div>`,
    roteiro: [
      "Passar rápido, um por clique",
      { mostrar: "Aprender a abstrair" },
      { mostrar: "Do problema ao produto" },
      { mostrar: "Como um sistema funciona" },
      { mostrar: "Desenvolvendo com agentes" },
      { mostrar: "Organizando o software" },
      { mostrar: "Qualidade e segurança" },
      { mostrar: "Saindo do localhost" },
      { mostrar: "Desenvolvendo autonomia" },
      "Demanda nova, quase sem ajuda",
      { pergunta: "Qual semana dá mais curiosidade?", resposta: "Sem certa: anote para usar de exemplo." }
    ] },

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
    roteiro: [
      "Critério central do curso",
      { mostrar: "O que ela faz" },
      { mostrar: "Por que funciona" },
      { mostrar: "Como testar" },
      { mostrar: "Onde pode falhar" },
      "A mais difícil",
      { mostrar: "Desligar os bots" },
      "Não é castigo",
      { pergunta: "Qual é a mais difícil sobre código da IA?", resposta: "Quase sempre “onde pode falhar”." }
    ] },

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
    roteiro: [
      "Travar é esperado",
      "Pesquisar antes de pedir resposta",
      "“O bot fez assim” não vale",
      "Sessão perdida: começar outra",
      "Feedback na lata"
    ] },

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
    roteiro: [
      { mostrar: "Identificar problemas" },
      "Não sou bom nisso",
      { mostrar: "Ler" },
      "Bots ganham fazendo a gente ler",
      { pergunta: "Alguém tem indicação de livro?", resposta: "Anotar e compartilhar no grupo." }
    ] },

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
    roteiro: [
      "Tentei seduzir vocês",
      "Pensar num problema do dia",
      "Combinar horário e grupo"
    ] }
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
