# Engenharia de Software na Era da IA — aulas

Apresentações com roteiro do tutor, uma por aula. Cada aula abre no navegador, sem instalar nada, e tem slides com revelação passo a passo, roteiro (na lateral ou numa janela separada), mapa da aula, cronômetro e modo apresentação.

Os enunciados dos desafios semanais ficam no repositório da turma, [turma-piloto](https://github.com/tutoria-es-ia/turma-piloto). Cada aula termina com um bloco que apresenta o desafio da semana.

## Organização em camadas

O repositório segue a mesma ideia que a Aula 01 ensina: cada camada tem uma responsabilidade e não sabe dos detalhes das outras.

```
├── theme/                 IDENTIDADE: muda a cara de todas as aulas
│   ├── theme.css          cores, fontes (claro e escuro)
│   └── theme.js           nome do curso, organização, logo
├── core/                  FUNCIONALIDADES: iguais para todas as aulas
│   ├── engine.js          motor: navegação, roteiro, mapa, cronômetro, janela separada
│   ├── engine.css         layout do app
│   ├── slides.css         biblioteca visual dos slides
│   ├── componentes.js     componentes prontos (fluxo, matriz, mudanças...)
│   └── inicio.css         página inicial
├── aulas/                 CONTEÚDO: a única parte que muda entre aulas
│   ├── catalogo.js        lista de aulas da página inicial
│   ├── modelo/            aula em branco para copiar
│   ├── 00-boas-vindas/    aula zero: motivação, formato e expectativas
│   ├── 01-aprender-a-abstrair/
│   │   ├── index.html     casca padrão (igual em todas as aulas)
│   │   ├── conteudo.js    blocos, slides e roteiro
│   │   └── estilos.css    visual que só esta aula usa
│   ├── 02-do-problema-ao-produto/
│   └── 03-como-um-sistema-funciona/   rascunho, com a demo em experimento/
├── ferramentas/
│   ├── verificar.js       confere roteiro, revelações e tempo antes da aula
│   └── empacotar.js       gera um .html único por aula
├── docs/                  avaliação de cada aula dada e lições aprendidas
├── AGENTS.md              contexto para agentes de IA (decisões e convenções)
├── CLAUDE.md              só importa o AGENTS.md, para o Claude Code
├── ROADMAP.md             ideias para próximas aulas e turmas
└── index.html             página inicial com a lista de aulas
```

**O que vai onde**

| Quero mudar... | Arquivo |
|---|---|
| Cor, fonte, tema escuro | `theme/theme.css` |
| Nome do curso, logo, organização | `theme/theme.js` |
| O texto, os slides ou o roteiro de uma aula | `aulas/NN-nome/conteudo.js` |
| Como a apresentação funciona (atalhos, roteiro, mapa) | `core/engine.js` |
| Um componente visual que várias aulas vão usar | `core/slides.css` e `core/componentes.js` |
| Um visual que só uma aula usa | `aulas/NN-nome/estilos.css` (veja abaixo) |

## Na sala de aula

| Tecla | Ação |
|---|---|
| `→` `espaço` | revela o próximo item ou avança o slide |
| `←` | volta |
| `N` | mostra ou esconde o roteiro |
| `M` | mapa da aula, com o tempo de cada bloco |
| `P` | modo apresentação (só o slide, tela cheia) |
| `T` | inicia ou pausa o cronômetro |

No topo do roteiro, **Abrir em outra janela** leva o roteiro para uma janela separada, que pode ficar em outra tela. As teclas funcionam nas duas janelas. Se nada abrir, libere pop-ups para a página.

### Como ler o roteiro

- **Bullets curtos** (até 6 palavras): lembretes para guiar a fala, não texto para ler.
- **→ Mostrar: X** abre cada grupo e diz o que o próximo clique revela. O próximo clique aparece em destaque; o grupo atual fica marcado; os anteriores ficam apagados.
- **Pergunte** aparece entre os grupos, no momento de fazer a pergunta, com a **resposta ideal** logo abaixo.
- **Pausa** no fim de cada bloco: hora de perguntar se ficou alguma dúvida.

## Criar uma aula nova

1. Copie a pasta `aulas/modelo` para `aulas/NN-nome-da-aula` (ex.: `aulas/02-requisitos`).
2. Edite `conteudo.js`: número, título, blocos e slides. O `index.html` não precisa mudar.
3. Adicione a aula em `aulas/catalogo.js`.
4. Rode `node ferramentas/verificar.js` (veja abaixo).

O `conteudo.js` da Aula 01 tem exemplo de todos os componentes. Cada slide é um objeto:

```js
{ b: 1, min: 3, titulo: "Nome no mapa",
  html: `<h2 class="s-title">Uma ideia.</h2>
         <div class="s-body"><div class="qlist">
           <div data-step="1">Aparece no primeiro →</div>
           <div data-step="2">Aparece no segundo →</div>
         </div></div>`,
  roteiro: [
    "Bullet de até 6 palavras",
    { pergunta: "Pergunta antes de revelar?", resposta: "O que você espera ouvir." },
    { mostrar: "Primeiro item" },      // corresponde ao data-step="1"
    "Lembrete sobre ele",
    { mostrar: "Segundo item" },       // data-step="2"
    "Outro lembrete"
  ] }
```

Cada `{ mostrar }` corresponde a um `data-step`, na mesma ordem. A pausa para dúvidas entra sozinha no fim de cada bloco; para desligar num bloco, use `{ nome: "Abertura", pausa: false }`.

### Animações

Use quando o movimento explica algo (o tempo passando, uma coisa mudando de lugar, um antes e depois), nunca como enfeite.

- **Revelar não precisa ser aparecer.** O motor só põe a classe `.on` nos elementos com `data-step` já alcançados. No `estilos.css` da aula, desfaça o padrão (`opacity: 1; transform: none`) e dê outro estilo ao `.on`: sublinhar, virar um cartão, encher uma célula. Exemplos na Aula 02 (`.sub`, `.vira-in`, `.cel i`).
- **Mudar de lugar:** um elemento com `data-para="id"` e `data-no-passo="N"` sai de onde está e desliza para dentro do elemento com aquele `id` no passo N; voltando com `←`, ele volta. No destino, os elementos ficam na ordem do HTML. O passo N conta como um clique (um `{ mostrar }` no roteiro) e vai de 1 ao maior `data-step` do slide.

```html
<div class="pilha">
  <div data-para="agora" data-no-passo="1">Total por loja</div>
  <div data-para="depois" data-no-passo="2">Gráficos</div>
</div>
<div id="agora"><h4>Agora</h4></div>
<div id="depois"><h4>Depois</h4></div>
<span data-step="2"></span>  <!-- algum data-step precisa chegar ao último passo -->
```

Com “reduzir movimento” ligado no sistema, nada desliza: os elementos só trocam de lugar.

### Verificar antes de apresentar

```bash
node ferramentas/verificar.js        # todas as aulas
node ferramentas/verificar.js 01     # só a Aula 01
```

Falha se um slide não tiver roteiro, se o número de `{ mostrar }` não bater com as revelações do slide, se uma pergunta não tiver resposta, ou se um `data-para` não tiver destino ou cair num passo que o slide não tem. Avisa quando um bullet passa de 6 palavras. No fim mostra os minutos de cada bloco.

A capa usa `capa: { titulo, lead, extra, rotulo }` no lugar de `html` e já sai com o logo e o nome do curso do tema. `rotulo` troca o texto do topo (padrão: "curso — aula N de 8").

### Componentes prontos (`core/componentes.js`)

- `C.cadeia([["Entradas","in"], ["Regras","rule"], ["Saídas","out"]])`: etiquetas ligadas por setas.
- `C.fluxo(pecas)`: peças em sequência, cada uma com responsabilidade, entrada e saída.
- `C.matriz({ colunas, linhas, celulas, vazio }, { passos: true })`: tabela colunas × linhas (ex.: peças × camadas).
- `C.trilha(itens, { passos, destaque, colunas })`: cartões numerados em sequência, como as oito semanas do curso.
- `C.abstracoes(itens, { passos, texto, destaque })`: as três abstrações do curso lado a lado (a caixa, o fluxo, as camadas), cada uma com um desenho pequeno, a pergunta que responde e uma descrição ou exemplo.
- `C.camadas(lista, { passos })`: camadas empilhadas (ex.: Tela, Regras, Dados), cada uma com o que faz e o que não faz.
- `C.mudancas(lista, dica)`: botões de "e se mudar?" que destacam o que muda. Funciona com a matriz, as camadas e as peças do fluxo (qualquer elemento com `data-cell`). O slide precisa ter `mudancas: lista`. Cada item pode trocar o texto das etiquetas com `rotulos` (padrão `{ hit: "muda", novo: "novo", sai: "sai" }`); a Aula 03 usa `{ hit: "procure aqui" }` num diagnóstico.

As classes de layout disponíveis (`qlist`, `cols4`, `io`, `nest`, `tree`, `prompts`, `check`, `callout`, `ev`, `mit` e outras) estão em `core/slides.css`, cada grupo com um comentário. A abertura das aulas orientadas a problema também: `norte` com as metades sublinhadas (`sub p1`, `sub p2`) e os cartões `probs`. E o bloco do desafio, que toda aula tem no fim: `entregas`, `rn` (regras numeradas), `poc-ex` com a tabela `rastro`, `entrega`, `entrega-curta`, `de-para`, `regras-d`, `faq`, `defesa` e `prazo`.

### Estilos de uma aula só

Se uma aula precisa de um visual que não vale virar componente, crie `estilos.css` na pasta dela e adicione ao `index.html` da aula, depois dos CSS do core:

```html
<link rel="stylesheet" href="estilos.css">
```

## Trocar a identidade

- **Cores e fontes:** `theme/theme.css`. Cada cor tem versão clara e escura.
- **Nome, organização e logo:** `theme/theme.js`. O logo é um SVG colado no arquivo. Ele aparece na barra, na capa e na página inicial, e vira o favicon. Use cores fixas (hex) no SVG.

Salvou, todas as aulas e a página inicial mudam juntas.

## Rodar no computador

Abra o `index.html` da raiz no navegador. Funciona direto do arquivo.

Se preferir um servidor local:

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicar no GitHub Pages

1. No repositório, vá em **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Em alguns minutos o site fica em `https://<org>.github.io/<repositorio>/`.

O arquivo `.nojekyll` já está na raiz para o GitHub servir tudo como está.

## Arquivo único por aula

Para mandar uma aula por e-mail ou abrir sem internet (as fontes caem para as do sistema):

```bash
node ferramentas/empacotar.js aulas/01-aprender-a-abstrair
node ferramentas/empacotar.js --todas
```

O resultado fica em `dist/`, que não vai para o Git.
