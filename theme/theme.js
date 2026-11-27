/* =====================================================================
   CAMADA DE IDENTIDADE — nome, logo e textos de marca
   Trocar algo aqui muda todas as aulas e a página inicial.
   Cores e fontes ficam em theme.css.
   ===================================================================== */
window.TEMA = {
  curso: "Engenharia de Software na Era da IA",

  /* Aparece abaixo do curso na página inicial e no rodapé da capa. Deixe "" para esconder. */
  organizacao: "",

  totalAulas: 8,

  /* Logo em SVG inline: aparece na barra, na capa, na página inicial e vira o favicon.
     Use cores fixas (hex), porque o favicon não enxerga as variáveis do CSS.
     Para trocar, cole aqui o SVG da sua marca. */
  logo: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Logo">
    <rect x="4" y="5" width="24" height="6" rx="3" fill="#9C97FB"/>
    <rect x="4" y="13" width="24" height="6" rx="3" fill="#5852F2"/>
    <rect x="4" y="21" width="24" height="6" rx="3" fill="#2D29AE"/>
  </svg>`
};
