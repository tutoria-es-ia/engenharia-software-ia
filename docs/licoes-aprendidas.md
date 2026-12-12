# Lições aprendidas

Leia antes de criar ou mudar qualquer slide. Cada lição tem a regra, o que aconteceu para ela existir e como conferir.

Depois de cada aula dada, avalie pela transcrição (como em `avaliacao-aula-01.md`) e acrescente aqui o que mudar a forma de construir as próximas.

## Tamanho e ritmo

**1. Cabe no tempo, ou não entra.** Até 30 min de conteúdo e até 10 de desafio. Da semana 2 em diante, a primeira meia hora é a defesa do desafio anterior.
- *Por quê:* a Aula 01 tinha material para mais de 2 h numa sessão de 1. Não terminou, o tutor saiu cansado e um aluno achou mais pesada que aula de faculdade.
- *Conferir:* `node ferramentas/verificar.js` mostra os minutos de cada bloco.

**2. Um conceito central e um exemplo do começo ao fim.** O que o desafio da semana não usa sai da aula.
- *Por quê:* na Aula 01, entradas e saídas, responsabilidades, fluxo, camadas, matriz, modularização, IA e desafio competiram entre si. Três slides foram pulados ao vivo por estarem confusos.

**3. Tangente tem semana certa.** Se um slide puxa assunto de outra semana, corte o slide ou segure o assunto no roteiro.
- *Por quê:* as camadas puxaram Java, arquivos de 300 linhas, SOLID e normalização no meio da Aula 01, temas das semanas 3 e 5.

**4. Pausa para dúvidas no fim de cada bloco.** O motor já coloca a pausa; não desligue sem motivo.
- *Por quê:* foi o primeiro pedido de um aluno.

**19. A defesa tem cronômetro à vista.** 5 + 5 + 5 minutos por pessoa (apresentação, stakeholders, exercício). O feedback longo vai por escrito, no PR; na defesa ficam uma ou duas coisas.
- *Por quê:* na Aula 02, a defesa do Desafio 01 levou 57 minutos em vez de 30, e o conteúdo começou uma hora depois do início.

**20. Ao vivo, o conteúdo dura uma vez e meia o plano.** Os 30 minutos de conteúdo são o teto, não a meta. Marque no roteiro o que dá para pular.
- *Por quê:* os 29 minutos planejados da Aula 02 viraram 48, com boas discussões.

## Estrutura e transições

**5. Mais de uma ideia? Anuncie o mapa antes.** Mostre as partes num slide, marque cada uma quando chegar (“Abstração 2 de 3”) e use a pergunta daquela parte como título do slide.
- *Por quê:* a passagem da caixa para o fluxo e para as camadas confundiu o próprio tutor. A ideia que funcionou foi “três abstrações que um engenheiro sempre usa”, mas ela estava só na fala, e não nos slides.

**6. Mostre como uma ideia nasce da outra.** A ponte entre dois conceitos é um slide, não uma frase solta.
- *Exemplo:* “caixas dentro de caixas” leva da caixa ao fluxo: abrir a caixa do racha mostra as quatro peças, e abrir o Cálculo mostra R1, R2 e R3.

**7. Todo termo novo é definido no slide em que aparece.** E a aula fecha com as palavras do dia, que vão para o glossário da turma.
- *Por quê:* PoC, stack e persistir apareceram sem explicação para quem vem do zero. Na Aula 02, um aluno disse que não entende boa parte dos termos, e o outro pediu um glossário (issue #3 da turma).

## O que prende a turma

**8. Pergunta concreta antes de revelar.** A turma prevê e só depois vê.
- *Por quê:* metrô, viagem e “o que a frase ignorou” renderam as melhores respostas da Aula 01.

**9. Demonstração real vale mais que estatística.** Um dado forte basta, com fonte no slide.
- *Por quê:* os dois apps gerados por IA lado a lado e o 38% → 83% foram o que marcou. Quatro estudos seguidos cansaram.

**10. Interativo pequeno.** Até 3 ou 4 elementos para a turma prever o que muda.
- *Por quê:* a matriz de 12 células (peças × camadas) fez a discussão se perder. Com 3 camadas, a mesma ideia ficou clara.

## Roteiro

**11. O roteiro guia, não manda.** Bullets de até 6 palavras, nunca parágrafos.
- *Por quê:* no meio da fala, parágrafo não se lê: o tutor lia em voz alta ou perdia o fio.

**12. Cada clique é anunciado.** Um `{ mostrar: "X" }` antes de cada revelação, na ordem dos `data-step`.
- *Por quê:* “eu nem era para ter mostrado tudo” — o tutor não sabia o que o próximo clique revelava.

**13. Toda pergunta tem resposta ideal.**
- *Por quê:* lembrar a resposta esperada no meio da aula pesa. Com ela no roteiro, sobra atenção para ouvir a turma.

## Visual

**14. Texto legível no projetor.** Corpo de pelo menos 19 a 20 px no slide de 1280×720; nada abaixo de 15 px, nem as etiquetas.
- *Por quê:* rodapés, legendas e etiquetas de 12 a 18 px ficaram pequenos demais.

**15. Mudou o tamanho da letra, confira o encaixe.** Título sobreposto ao conteúdo, palavra sozinha na última linha (“IA.”), complemento quebrando a linha.
- *Por quê:* ao aumentar as fontes, os cartões do cardápio subiram por cima do título, e o título do fluxo ficou embaixo da caixa.
- *Conferir:* todos os slides com tudo revelado, em claro e escuro. Slide cheio pede título de uma linha.

## Processo

**16. Puxe antes de mexer.** `git pull` antes de editar: outra sessão pode ter mudado o repositório.
- *Por quê:* o bloco do Desafio 01 e o experimento ao vivo foram criados em outra sessão enquanto a Aula 01 era revisada.

**17. Notas privadas ficam fora do repositório.** O que cada pedido do cardápio não diz, as pistas e as mudanças surpresa da defesa ficam no projeto “Tutoria”, nunca em slide nem em roteiro. O repositório é público.

**21. O enunciado do desafio está no repositório da turma antes da aula.** O bloco do desafio apresenta o enunciado, não o inventa.
- *Por quê:* o Desafio 02 foi explicado a partir de uma proposta, com itens acrescentados na hora, e o enunciado só saiu depois da aula. Slides e enunciado ficaram diferentes.

## Desafios

**18. Tela e banco são opcionais, nunca proibidos.** O enunciado pede o mínimo (as regras separadas da entrada e da saída) e deixa tela e banco à escolha do aluno. Nada de “sem tela, sem banco” nem de “roda no terminal” como exigência.
- *Por quê:* o Desafio 01 pedia “sem tela, sem banco, sem login” e “roda no terminal”. O Augusto seguiu à risca, e a PoC ficou difícil de avaliar para um cliente leigo. Uma tela simples, feita com IA em cima das regras, mostra muito melhor o que está sendo provado.
- *Conferir:* nenhum enunciado proíbe tela ou banco. O do Desafio 01 ainda proíbe; corrigir antes da próxima turma.
