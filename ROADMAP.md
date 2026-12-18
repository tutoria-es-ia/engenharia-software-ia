# Roadmap

Ideias para as próximas aulas e turmas, para não esquecer quando chegar a hora. Nada aqui está decidido para a turma piloto, a não ser o que estiver marcado como **em teste**.

## Em teste: aulas orientadas a problema (a partir da Aula 02)

Cada aula parte de **um ou dois problemas reais do dia a dia de quem desenvolve**, de preferência vividos pelo tutor, e os conceitos da semana entram como as ferramentas que resolvem esses problemas. O foco são as coisas que um dev júnior leva tempo para pegar e que os cursos costumam ensinar mal, porque ensinam o conceito sem o problema.

- O tema da semana continua mandando, mas um problema que valha muito a pena pode puxar a aula para perto dele.
- Os problemas aparecem logo na abertura, ligados à pergunta norteadora, e cada um vira um bloco (“Problema 1 de 2”).
- Um caso do começo ao fim, que nunca é um tema do cardápio do desafio.
- Se funcionar na Aula 02, as próximas seguem a mesma pegada. Avaliar pela transcrição, como na Aula 01.

**Aula 02 (dada em 11/12):** “Fiz o que pediram. Não era isso.” e “Três semanas e nada para mostrar.”, no caso das padarias da Márcia. Funcionou: a turma chegou à dor antes do slide e o resumo juntou os dois problemas na story. Avaliação em `docs/avaliacao-aula-02.md`.

**Aula 03 (rascunho v2):** “Cliquei e não aconteceu nada.”, “Eu salvei. Sumiu.”, “O total não bate.” e “A mensagem de segunda não chegou.”, ainda nas padarias da Márcia (a fatia 2 trocou a planilha por uma tela no celular do gerente). Agora que a aula é técnica, os problemas são relatos de bug com causa objetiva, e uma demo reproduz três deles ao vivo. Os dois últimos entraram para aprofundar API, banco e fluxo de dados, e para sair da web (o 4 não tem clique). A v1, com dois problemas, está na branch `aula-03-rascunho-v1`.

### Problemas candidatos por semana

Rascunho para trocar por casos vividos. Cada um ainda precisa caber em 30 minutos.

| Semana | Problema | O que a aula ensina com ele |
|---|---|---|
| 2 (alternativas) | “Só mais uma coisinha.” | Escopo: dizer “depois” com motivo, sem dizer “não” (hoje é a mudança surpresa da defesa) |
| 2 (alternativas) | “Quanto tempo leva?” | Estimar fatiando até cada fatia caber numa semana |
| 3 (no rascunho) | “Cliquei e não aconteceu nada.”, “Eu salvei. Sumiu.”, “O total não bate.”, “A mensagem de segunda não chegou.” | Seguir uma ação da tela à API e ao banco para achar onde quebrou; memória × banco; contrato e tipos; um caminho sem clique |
| 4 | “O agente mexeu em 40 arquivos e eu não sei o que mudou.” | Contexto, plano antes do código, tarefa pequena, revisão do diff |
| 5 | “Mexi aqui e quebrou lá.” | Responsabilidades, dependências, Git como rede de segurança |
| 6 | “O bug que voltou.” | Reproduzir, corrigir e escrever o teste que pega a volta |
| 7 | “No meu computador funciona.” | Ambiente, configuração, logs |
| 8 | “Um requisito novo num sistema que não é seu.” | Ler antes de mudar, preservar o que existe, defender a decisão |

## Feedback da turma: issue #3 (Augusto, 11/12/2026)

[Feedbacks Aula 01 e 02](https://github.com/tutoria-es-ia/turma-piloto/issues/3), item por item: o que já entrou, o que está proposto no rascunho da Aula 03 e o que fica para o tutor decidir.

| Sugestão | Onde está | Situação |
|---|---|---|
| Separar a introdução do curso da Aula 01: um encontro só para apresentações, prazos, desafios e currículo | Próxima turma (a avaliação da Aula 01 já sugeria separar) | Para depois |
| Glossário de termos (PoC, MVP, AC...) ou um micro desafio de aquecimento: pesquisar os termos e abrir uma issue ou PR com o que entendeu | Aula 03 fecha com “Palavras de hoje”; o Desafio 03 (proposta) pede três palavras explicadas pelo aluno; lição 7 | Proposto. Falta criar o `GLOSSARIO.md` no repositório da turma. O micro desafio de aquecimento fica para a próxima turma |
| Usar as ferramentas da chamada: Q&A, timer, transcrição | Roteiro da Aula 03: dúvidas no chat a qualquer hora, cronômetro à vista na defesa (lição 19) | Proposto. A transcrição já é gravada; dá para compartilhar com a turma, como o tutor sugeriu na Aula 02 |
| Alunos que se ajudam (“se vira, mas me ajuda”, da 42) | Aula 03: um explica a palavra, o colega completa. Desafio 03 (proposta): “Travou? Primeiro o colega, na issue”. Na defesa, o colega já é stakeholder | Proposto |
| Checkpoint no meio da semana (por exemplo, na terça) | Desafio 03 (proposta): uma frase na terça sobre onde o aluno está | Proposto. Falta decidir o canal (uma issue por semana, o grupo da turma) |
| “Pace não negociável”: duas semanas seguidas sem entrega, fora | Não entrou em slide | Decisão do tutor |
| Biblioteca: artigos, livros, trechos de vídeo | Pode começar como uma seção “Para ir além” em cada enunciado | Para depois |
| Tirar a exigência de rodar só no terminal; incentivar ir além das regras, com consciência | Feito no Desafio 02; lição 18 | Feito |
| Manter o tom descontraído e começar sempre pela defesa | Mantido, agora com cronômetro (lição 19) | Feito |
| Lista curada de exercícios tradicionais; um portal da tutoria com plataformas conectadas | Junto das ideias de mentoria abaixo | Para depois |

## Para depois: sugestões do Augusto (turma piloto, dezembro de 2026)

O Augusto trouxe duas ideias para estruturar **futuras linhas de mentoria**, e não como mudança para esta turma.

### 1. Mentoria organizada em torno de um problema concreto

Escolher um objetivo grande e ajustar as lições a ele:
- criar um produto (é o que a turma piloto já faz, com o portfólio);
- participar de competições de software;
- contribuir com open source.

### 2. Open source como objetivo final

Depois da semana 8, escolher um projeto open source e começar a contribuir, aprendendo no caminho a preparar o ambiente e a entender o repositório.

**Quando retomar, pensar em:**
- Como escolher o projeto: linguagem que o aluno já usa, comunidade ativa, issues marcadas para quem está começando, um guia de contribuição.
- O que as 8 semanas já preparam: ler código dos outros (semana 5), rodar o projeto do zero (semana 7), mudar um sistema que não é seu (semana 8).
- O que falta ensinar: ler um repositório grande sem se perder, conversar numa issue, receber revisão de quem não te conhece, seguir as regras do projeto.
- Formato possível: uma semana 9 opcional, ou uma linha de mentoria própria com o mesmo ritmo (sexta, desafio, defesa).
- Pode virar um dos objetivos da ideia 1, em vez de uma trilha separada.
