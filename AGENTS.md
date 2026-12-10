# AGENTS.md

Contexto para agentes de IA (Claude Code e outros) trabalharem neste repositório. Leia também o README.md.

> **Antes de criar ou mudar qualquer slide, leia [`docs/licoes-aprendidas.md`](docs/licoes-aprendidas.md).** Ali estão as regras que nasceram das aulas dadas (tempo, estrutura, roteiro, visual) e o porquê de cada uma. Depois de cada aula avaliada, acrescente as lições novas lá.

## O projeto

Apresentações com roteiro do tutor para o curso **Engenharia de Software na Era da IA**: 8 aulas, uma por sexta. Cada aula vem com um desafio semanal, entregue e defendido na sexta seguinte. A IA é liberada desde a primeira aula. O critério central do curso é "funcionar não é suficiente": o aluno precisa explicar o que construiu, por que funciona, como sabe que funciona e onde pode falhar.

Os planos das aulas (plano geral e um documento por aula) estão numa pasta do Google Drive do autor:
https://drive.google.com/drive/u/0/folders/1219iYA1qXGyzB9t3ZWj_ml6O4AmR_hQT

Os **enunciados dos desafios** ficam no repositório público da turma, [tutoria-es-ia/turma-piloto](https://github.com/tutoria-es-ia/turma-piloto), um por pasta (`desafio-01/`, `desafio-02/`...), com o modelo da ficha de entrega em `desafio-NN/entregas/_modelo.md`. Cada aula termina com um bloco que **apresenta o desafio** e explica, com o exemplo da própria aula, os pontos do enunciado que costumam ficar ambíguos para quem lê sozinho. Regras para esse bloco:
- O enunciado do repositório da turma é a fonte. Se mudar lá, atualize a aula (e vice-versa).
- Nunca resolva nos slides um tema do cardápio. Os exemplos usam o caso da aula (na Aula 01, o racha da conta).
- As notas privadas do tutor (o que cada pedido não diz, pistas, mudanças surpresa da defesa) ficam no projeto "Tutoria" do Claude, fora de qualquer repositório público. Não as coloque em slides nem no roteiro.

Modelo de entrega: o aluno mantém o próprio produto num repositório dele (o portfólio, que evolui nas 8 semanas; pode ser privado, com @Hercilio1 como colaborador), marca a versão entregue com uma tag (`semana-01`) e abre um PR no repositório da turma só com a ficha. A avaliação é nos comentários do PR; o merge acontece depois da defesa.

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
- Todo slide tem `roteiro`: uma lista, na ordem da aula, de bullets (`"texto"`), chamadas de revelação (`{ mostrar: "X" }`) e perguntas (`{ pergunta, resposta }`). O roteiro **guia**, não manda: bullets de **até 6 palavras**, nunca parágrafos. Cada `{ mostrar }` corresponde a um `data-step`, na ordem. Toda pergunta tem **resposta ideal**. A pausa para dúvidas no fim de cada bloco é automática.
- **Tamanho:** até 30 min de conteúdo e até 10 de desafio por aula (da semana 2 em diante, a primeira meia hora é a defesa). Um conceito central e um exemplo do começo ao fim. Esta e as outras regras de construção estão explicadas em `docs/licoes-aprendidas.md`.
- `min` é o tempo sugerido. O total aparece no mapa (`M`).
- Texto visível usa aspas tipográficas “ ” e apóstrofo ’. Aspas retas só em código.
- Sem emoji nos slides.
- Código e pseudocódigo nos slides usam `var(--font-mono)`. Valores como “R$ 22,00” levam espaço inseparável (`R$&nbsp;22,00`) para não quebrar linha.
- Dados e números citados em slide precisam de fonte (autor, instituição, ano) no próprio slide, e a nota do tutor deve trazer as ressalvas.
- **Aula orientada a problema (em teste a partir da Aula 02):** a aula parte de um ou dois problemas reais do dia a dia de dev, de preferência vividos pelo autor, e os conceitos entram como ferramenta para resolvê-los. Os problemas são anunciados na abertura (lição 5) e cada um vira um bloco. Ideias e candidatos para as próximas semanas em `ROADMAP.md`.
- **Animação com propósito:** pode, quando o movimento explica (tempo passando, algo mudando de lugar, antes e depois). Use `.on` com estilo próprio no `estilos.css` da aula ou `data-para` para mudar de lugar (README, seção Animações). Nada que só enfeite.

## Como verificar

```bash
python3 -m http.server 8000      # abra http://localhost:8000
node ferramentas/verificar.js     # roteiro, revelações, perguntas e tempo de cada bloco
node --check core/engine.js core/componentes.js aulas/*/conteudo.js
node ferramentas/empacotar.js --todas   # gera dist/, que não vai para o Git
```

Confira visualmente, em claro e escuro, se nenhum slide estoura a área de 720 px com todos os passos revelados. O hash `#slide-N` abre direto no slide N. No console, `Apresentacao.state` e `Apresentacao.render(i)` ajudam a navegar.

## Estado da Aula 00 (Boas-vindas)

Aula curta (15 slides, cerca de 24 min) baseada no texto do autor "Tutoria para a galera nova: Engenharia de Software com IA" (PDF na pasta do Drive). Blocos: Abertura, Por que engenharia, O que me move, Como vamos aprender, O que espero, Fechamento. Tom leve e bem-humorado, com as piadas do autor (Armagedom, Craudinho, calculadora cor neon, O Senhor dos Anéis). Os seis motivos sérios apontam para a semana em que cada um é estudado. Usa `estilos.css` próprio e o componente `C.trilha` para as oito semanas.

Foi dada junto com a Aula 01 em 04/12/2026. As duas juntas dão uns 65 min; em turmas novas, vale encurtar a Aula 00 ou separar os encontros.

## Estado da Aula 01 (Aprender a abstrair)

Reescrita em 05/12/2026, depois da primeira aula dada (avaliação em `docs/avaliacao-aula-01.md`). **18 slides, cerca de 43 min**: Abertura (2), Abstrair (5), Abstração 1: a caixa (10), Abstração 2: o fluxo (4), Abstração 3: as camadas (4), E a IA nisso? (8), Desafio 01 (10). Usa `estilos.css` próprio.

Decisões já tomadas com o autor:
- O fio da aula: **três abstrações que um engenheiro sempre usa**, cada uma com a sua pergunta. A caixa (o que o sistema faz?), o fluxo (quem faz cada passo, em que ordem?) e as camadas (de que tipo é cada coisa?). Um slide apresenta as três logo depois do metrô; cada uma vira um bloco, com a pergunta como título do slide; o resumo antes de pedir à IA volta às três (`C.abstracoes`). Na primeira aula, a passagem da caixa para o fluxo e para as camadas ficou confusa porque não havia esse anúncio.
- Um exemplo do começo ao fim: **rachar a conta do bar**.
- **Caixas dentro de caixas** é a ponte da caixa para o fluxo: abrir a caixa do racha mostra quatro peças (Comanda, Consumo, Cálculo, Acerto) em que a saída de uma é a entrada da próxima; abrir o Cálculo mostra R1, R2 e R3 (as mesmas funções da tabela da PoC).
- O metrô termina na definição: abstrair é escolher o que ignorar.
- “A frase é uma abstração. O que ela ignorou?” liga elicitação a abstração: abstração boa ignora por decisão, não por acaso. Técnicas de requisitos ficam para a semana 2.
- Regras do racha numeradas **R1 a R4**, as mesmas usadas no desafio. R3 resolve o centavo.
- Camadas (Tela, Regras, Dados) num slide só, com quatro mudanças interativas sobre as **três camadas** (nada de matriz de 12 células, que confundiu na primeira aula). Nomes técnicos ficam para a semana 3.
- **Experimento ao vivo:** os dois apps gerados por IA (pedido vago e pedido decomposto) ficam em `aulas/01-aprender-a-abstrair/experimento/` e aparecem lado a lado. O teste do centavo (3 pessoas, R$ 100, 10%) dá R$ 36,68/36,66/36,66 no vago e 36,66 para quem pagou e 36,67 para os outros no decomposto. O `dist/` empacotado não leva os apps: use o site ou o servidor local.
- Um único dado: 38% → 83% (Kumar et al., Microsoft, ASE 2025). Os outros estudos e o caso Replit saíram; podem voltar na semana 4.
- **Bloco Desafio 01** em 5 slides: cardápio, cinco entregas, PoC exatamente o modelo (tabela regra → código → cenários), como entregar, sexta que vem. Os detalhes de cada entrega (modelo, mapa, terminal, cenários, diário, refatorar) estão no enunciado da turma-piloto.

Em aberto:
- Talvez trocar Tela/Regras/Dados pelos termos técnicos (apresentação, negócio, persistência).

## Estado da Aula 02 (Do problema ao produto) — rascunho

Primeiro rascunho em 05/12/2026, para o autor testar e ajustar. Aula de 11/12/2026. **15 slides, 69 min**: Defesa do Desafio 01 (30), Abertura (4), Problema 1: não era isso (10), Problema 2: nada para mostrar (12), E a IA nisso? (3), Desafio 02 (10). Conteúdo: 29 min. Usa `estilos.css` próprio.

O fio da aula:
- A pergunta norteadora do plano (“Qual é a menor entrega que já resolve uma parte real do problema?”) tem duas metades, e cada uma é um problema que todo júnior vive. **Problema 1, “Fiz o que pediram. Não era isso.”** (parte real do problema): pedido não é problema, perguntar “pra quê?” até a dor, e critério de aceitação verificável. **Problema 2, “Três semanas e nada para mostrar.”** (menor entrega): construir por camada × por fatia vertical, escopo do MVP (agora × depois, com motivo) e a fatia que vira story com critérios.
- Um caso do começo ao fim: **as padarias da Márcia**. Ela pede um painel com gráficos e filtros. O dev entrega o painel, mas segunda às 8h ele está vazio: as lojas só mandam a planilha do caixa quando ela liga cobrando. **O painel resolvia a Tela; a dor estava nos Dados** (pergunta do roteiro: “Em que camada estava a dor?”). O problema: segunda às 8h, os números das cinco lojas ainda não chegaram. A fatia 1 (o MVP) inclui fazer o dado chegar (cada gerente envia a planilha no fechamento de domingo) e uma mensagem no celular com o total por loja. Os critérios C1 e C2 (“sem dados”, nunca R$ 0) são o caso de borda, como o centavo da Aula 01. É um caso composto: trocar por um caso vivido pelo autor, se houver.
- Cuidado ao mexer no caso: se os dados chegassem sozinhos, o painel resolveria, e a história deixaria de ser “não era isso” (viraria só “construiu demais”). Slides 5, 6 e 10 precisam contar a mesma coisa.
- Liga com a Aula 01: as camadas (Tela, Regras, Dados) organizam o código; as fatias organizam a entrega. A fatia 1 cobre “exatamente os critérios”, como a PoC cobria exatamente o modelo.
- Animações: sublinhado da pergunta norteadora, escada do “pra quê?”, cartões que viram (vago → verificável), as duas grades enchendo semana a semana (por camada × por fatia), os pedidos da Márcia andando para “agora” e “depois” (`data-para`), e o “vocês” andando da PoC para o MVP.
- **Desafio 02 é proposta**, ainda sem enunciado no repositório da turma: problema, escopo, 3 a 5 fatias com critérios, a fatia 1 funcionando (usada por alguém que não é o aluno; tela simples, dado num arquivo) e o diário. Na defesa, a mudança surpresa é “só mais uma coisinha”: agora ou depois, e por quê.

Em aberto:
- Trocar o caso das padarias por um caso vivido pelo autor?
- A triagem tem 6 pedidos; a lição 10 pede 3 ou 4 para prever. Cortar dois?
- Aprovar o Desafio 02, escrever o enunciado em `turma-piloto/desafio-02/` e as notas privadas no projeto “Tutoria”.

## Fluxo de trabalho

- Antes de editar, `git pull`: outra sessão pode ter mudado o repositório.
- Commits pequenos, mensagem em português, descrevendo a mudança ("Aula 02: slides do bloco de requisitos").
- Aula nova: copie `aulas/modelo`, edite `conteudo.js`, adicione em `aulas/catalogo.js`, verifique e faça commit.
- Publicação: GitHub Pages a partir da branch `main`, pasta raiz.
- Depois de cada aula dada: avaliação em `docs/avaliacao-aula-NN.md` (pela transcrição) e lições novas em `docs/licoes-aprendidas.md`.
- Ideias para depois (outras turmas, open source, problemas candidatos por semana): `ROADMAP.md`.
