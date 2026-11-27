/* =====================================================================
   CAMADA DE CONTEÚDO — modelo de aula
   Copie a pasta 00-modelo para aulas/NN-nome-da-aula, troque o conteúdo
   abaixo e adicione a aula em aulas/catalogo.js.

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
   Veja aulas/01-aprender-a-abstrair/conteudo.js para exemplos de todos
   os componentes.
   ===================================================================== */
(function () {
const C = Componentes;

const BLOCOS = [
  { nome: "Abertura" },
  { nome: "Desenvolvimento" },
  { nome: "Fechamento" }
];

const SLIDES = [
  { b: 0, min: 2, titulo: "Capa",
    capa: { titulo: "Título<br>da aula", lead: "Uma frase que resume a aula." },
    notas: { fala: ["O que dizer na abertura."], perguntar: [], observar: [], transicao: "" } },

  { b: 1, min: 5, titulo: "Uma ideia por slide",
    html: `
      <h2 class="s-title">Uma ideia por slide.</h2>
      <p class="s-lead">Frase de apoio, curta.</p>
      <div class="s-body"><div class="qlist">
        <div data-step="1">Primeiro ponto<small>detalhe</small></div>
        <div data-step="2">Segundo ponto<small>detalhe</small></div>
      </div></div>`,
    notas: {
      fala: ["Como conduzir este slide."],
      perguntar: ["Pergunta para a turma."],
      observar: ["Sinal de entendimento a observar."],
      transicao: "Frase para ir ao próximo slide."
    } },

  { b: 2, min: 3, titulo: "Fechamento",
    html: `
      <h2 class="s-title">Antes de construir qualquer coisa.</h2>
      <div class="s-body"><ol class="check">
        <li>Primeira pergunta</li>
        <li>Segunda pergunta</li>
      </ol></div>`,
    notas: { fala: [], perguntar: [], observar: [], transicao: "" } }
];

Aula.definir({
  numero: 0,
  titulo: "Título da aula",
  subtitulo: "",
  fim: "Fim.",
  blocos: BLOCOS,
  slides: SLIDES
});
})();
