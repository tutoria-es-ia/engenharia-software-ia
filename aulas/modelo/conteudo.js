/* =====================================================================
   CAMADA DE CONTEÚDO — modelo de aula
   Copie a pasta modelo para aulas/NN-nome-da-aula, troque o conteúdo
   abaixo e adicione a aula em aulas/catalogo.js.

   Cada slide tem:
     b        índice do bloco (em BLOCOS)
     min      minutos sugeridos
     titulo   nome no mapa e no roteiro
     html     o slide (usa as classes de core/slides.css)
     roteiro  lista, na ordem da aula:
                "bullet de até 6 palavras"
                { mostrar: "o que o próximo clique revela" }
                { pergunta: "...", resposta: "resposta ideal" }
   Opcionais:
     capa      { titulo, lead, extra } gera a capa com a marca do tema
     mudancas  lista usada pelo componente C.mudancas (slide interativo)

   Elementos com data-step="1", "2"... aparecem um de cada vez (→).
   Cada { mostrar } do roteiro corresponde a um data-step, na ordem.
   No fim de cada bloco o roteiro mostra uma pausa para dúvidas
   (desligue com pausa: false no bloco).

   Antes de apresentar: node ferramentas/verificar.js
   Exemplos de todos os componentes: aulas/01-aprender-a-abstrair/conteudo.js
   ===================================================================== */
(function () {
const C = Componentes;

const BLOCOS = [
  { nome: "Abertura", pausa: false },
  { nome: "Desenvolvimento" },
  { nome: "Fechamento" }
];

const SLIDES = [
  { b: 0, min: 1, titulo: "Capa",
    capa: { titulo: "Título<br>da aula", lead: "Uma frase que resume a aula." },
    roteiro: [
      "Objetivo da aula em poucas palavras"
    ] },

  { b: 1, min: 4, titulo: "Uma ideia por slide",
    html: `
      <h2 class="s-title">Uma ideia por slide.</h2>
      <p class="s-lead">Frase de apoio, curta.</p>
      <div class="s-body"><div class="qlist">
        <div data-step="1">Primeiro ponto<small>detalhe</small></div>
        <div data-step="2">Segundo ponto<small>detalhe</small></div>
      </div></div>`,
    roteiro: [
      "O que dizer ao abrir",
      { pergunta: "Pergunta antes de revelar?", resposta: "A resposta que você espera ouvir." },
      { mostrar: "Primeiro ponto" },
      "Um lembrete curto",
      { mostrar: "Segundo ponto" },
      "Outro lembrete curto"
    ] },

  { b: 2, min: 2, titulo: "Fechamento",
    html: `
      <h2 class="s-title">Antes de construir qualquer coisa.</h2>
      <div class="s-body"><ol class="check">
        <li>Primeira pergunta</li>
        <li>Segunda pergunta</li>
      </ol></div>`,
    roteiro: [
      "Resumo da aula",
      "Ponte para o desafio"
    ] }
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
