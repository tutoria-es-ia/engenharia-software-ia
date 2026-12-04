# CLAUDE.md

Contexto para o Claude Code trabalhar neste repositório. Leia também o README.md.

## O projeto

Apresentações com roteiro do tutor para o curso **Engenharia de Software na Era da IA**: 8 aulas, uma por sexta. Cada aula vem com um desafio semanal, entregue e defendido na sexta seguinte. A IA é liberada desde a primeira aula. O critério central do curso é "funcionar não é suficiente": o aluno precisa explicar o que construiu, por que funciona, como sabe que funciona e onde pode falhar.

Os planos das aulas (plano geral e um documento por aula) estão numa pasta do Google Drive do autor:
https://drive.google.com/drive/u/0/folders/1219iYA1qXGyzB9t3ZWj_ml6O4AmR_hQT

Os **desafios semanais ficam fora destas apresentações**: o autor quer vários desafios preparados e isolados, em material separado. Não misture desafio dentro do conteúdo de uma aula; o último slide da aula só faz a ponte.

Todo o conteúdo é em **português do Brasil**.

## Arquitetura em camadas (regra principal)

O repositório segue a mesma ideia que a Aula 01 ensina: cada camada tem uma responsabilidade e não sabe dos detalhes das outras.

- `theme/`: **identidade.** Cores, fontes (`theme.css`), nome do curso, organização e logo (`theme.js`). Trocar aqui muda todas as aulas.
- `core/`: **funcionalidades.** Motor (`engine.js`), layout (`engine.css`), biblioteca visual dos slides (`slides.css`), componentes (`componentes.js`), página inicial (`inicio.css`). Nada aqui pode ser específico de uma aula.
- `aulas/NN-nome/`: **conteúdo.** Só `conteudo.js` muda entre aulas; o `index.html` é uma casca idêntica. `aulas/catalogo.js` lista as aulas da página inicial. `aulas/modelo/` é o ponto de partida de uma aula nova.

Regras que decorrem disso:
- Nunca escreva cor em hex fora de `theme/` (exceto dentro do SVG do logo). Use as variáveis (`--primary`, `--in`, `--rule`, `--out`, `--resp`, `--hit`, `--layer-1..3` etc.).
- Um visual que várias aulas vão usar vira componente em `core/`. Um visual de uma aula só vai em `aulas/NN-nome/estilos.css`.
- O conteúdo não implementa comportamento. Se uma aula precisa de interação nova, generalize no motor ou em `componentes.js` e documente no README.
- Mudou algo no `core/`, confira se as aulas existentes e o `modelo` continuam funcionando.

## Convenções de conteúdo

- Slide de 1280×720, escalado. Uma ideia por slide. Título curto (`s-title`), no máximo duas linhas.
- Revelação passo a passo com `data-step="1"`, `"2"`... Use para fazer a turma prever antes de ver.
- Todo slide tem `notas` com `fala`, `perguntar`, `observar` e `transicao`. O roteiro é para o tutor: direto, prático, no imperativo.
- `min` é o tempo sugerido. O total aparece no mapa (`M`).
- Texto visível usa aspas tipográficas “ ” e apóstrofo ’. Aspas retas só em código.
- Sem emoji nos slides.
- Dados e números citados em slide precisam de fonte (autor, instituição, ano) no próprio slide, e a nota do tutor deve trazer as ressalvas.

## Como verificar

```bash
python3 -m http.server 8000      # abra http://localhost:8000
node --check core/engine.js core/componentes.js aulas/*/conteudo.js
node ferramentas/empacotar.js --todas   # gera dist/, que não vai para o Git
```

Confira visualmente, em claro e escuro, se nenhum slide estoura a área de 720 px com todos os passos revelados. O hash `#slide-N` abre direto no slide N. No console, `Apresentacao.state` e `Apresentacao.render(i)` ajudam a navegar.

## Estado da Aula 00 (Boas-vindas)

Aula curta (15 slides, cerca de 24 min) baseada no texto do autor "Tutoria para a galera nova: Engenharia de Software com IA" (PDF na pasta do Drive). Blocos: Abertura, Por que engenharia, O que me move, Como vamos aprender, O que espero, Fechamento. Tom leve e bem-humorado, com as piadas do autor (Armagedom, Craudinho, calculadora cor neon, O Senhor dos Anéis). Os seis motivos sérios apontam para a semana em que cada um é estudado. Usa `estilos.css` próprio e o componente `C.trilha` para as oito semanas.

Sobreposição com a Aula 01: as quatro perguntas de "funcionar não é suficiente" aparecem nas duas. Se a Aula 00 for dada antes, a abertura da Aula 01 pode ser encurtada.

## Estado da Aula 01 (Aprender a abstrair)

Blocos: Abertura, O que é abstrair, O modelo mental, Ao vivo (rachar a conta do bar), Camadas, E a IA nisso?, Fechamento. São 26 slides, com cerca de 74 min.

Decisões já tomadas com o autor:
- O exemplo central é "rachar a conta do bar", com as peças Comanda, Consumo, Cálculo e Acerto.
- O bloco de camadas entra como intuição (Tela, Regras, Dados). MVC é citado só de passagem; o tema volta na semana 3 (frontend, backend, banco) e na semana 5 (organização de código).
- O slide "A frase é uma abstração. O que ela ignorou?" liga elicitação a abstração: abstração boa ignora por decisão, não por acaso. As técnicas de requisitos ficam para a semana 2.
- O bloco de IA mostra o que acontece quando a IA infere (por fora: entradas, regras e saídas; por dentro: peças e camadas), com dados de Stack Overflow 2025, Kumar et al. (Microsoft, ASE 2025), He et al. (CMU, MSR 2026), Faros 2026, METR 2025 e o caso Replit/SaaStr (jul/2025). Depois vêm as práticas de mitigação.

Em aberto:
- A meta original era cerca de 62 min. Cortes sugeridos: juntar "O que continua sendo seu" com "Como reduzir a inferência"; encurtar a abertura e o metrô; levar o METR só para o roteiro.
- Talvez trocar Tela/Regras/Dados pelos termos técnicos (apresentação, negócio, persistência).

## Fluxo de trabalho

- Commits pequenos, mensagem em português, descrevendo a mudança ("Aula 02: slides do bloco de requisitos").
- Aula nova: copie `aulas/modelo`, edite `conteudo.js`, adicione em `aulas/catalogo.js`, verifique e faça commit.
- Publicação: GitHub Pages a partir da branch `main`, pasta raiz.
