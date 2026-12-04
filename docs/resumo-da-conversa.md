# Resumo do trabalho — Aula 01 e estrutura do repositório

Curso **Engenharia de Software na Era da IA**, preparação da primeira aula e da base reutilizável para as próximas.

## Contexto

- O curso tem 8 aulas, uma por sexta. Cada aula vem com um desafio semanal, entregue e defendido na sexta seguinte.
- A IA é liberada desde o início. O critério central é "funcionar não é suficiente": o aluno precisa explicar o que construiu, por que funciona, como sabe e onde pode falhar.
- O plano preliminar da Aula 01 tem como objetivo decompor problemas em entradas, saídas, regras e responsabilidades antes de pensar em implementação. A pergunta norteadora é: "O que estamos tentando resolver? Quais detalhes podemos ignorar neste nível?"
- Planos das aulas: https://drive.google.com/drive/u/0/folders/1219iYA1qXGyzB9t3ZWj_ml6O4AmR_hQT
- Doc da Aula 01: https://docs.google.com/document/d/1E9UsFEbYoJgu9_D6e-plUagftQSkGDzG38qySw961ZI
- Os desafios semanais ficam em material separado e isolado, com vários preparados. A apresentação só faz a ponte para eles.

## Como a aula evoluiu

1. **Primeira versão.** Um artefato online que é apresentação e roteiro do tutor ao mesmo tempo, pensado para ir depois para o GitHub. O fio condutor é o modelo Entradas → Regras → Saídas, mais Responsabilidades, com um código de cores fixo. O exemplo central é "rachar a conta do bar", com o caixa eletrônico como aquecimento.
2. **Camadas.** A partir da experiência do autor com arquitetura em camadas e MVC, entrou um bloco sobre isolamento de responsabilidades. Foi apresentado como intuição: Tela, Regras e Dados. O MVC é citado só de passagem; o tema volta na semana 3 (frontend, backend, banco) e na semana 5 (organização de código). Os slides "Caixas dentro de caixas" e "Níveis de zoom" foram fundidos para evitar a confusão entre zoom e camada.
3. **Fluxo × camadas.** O fluxo do racha (Comanda → Consumo → Cálculo → Acerto) é um corte horizontal; as camadas são um corte vertical. Uma matriz cruza os dois. O slide interativo "E se algo mudar?" mostra quais células mudam em cada caso, como "aniversariante não paga", "vira bot de WhatsApp", "guardar histórico" ou "taxa vira 13%" (nada muda, porque é só um valor).
4. **Ajuste visual.** A etiqueta "Responsabilidade" do slide 7 ganhou fundo sólido, para ficar legível no tema escuro.
5. **Elicitação × abstração.** O slide de perguntas sobre a frase do cliente parecia elicitação de requisitos pura, que é tema da semana 2. Ele virou uma triagem: "A frase é uma abstração. O que ela ignorou?". Cada detalhe vai para uma de duas colunas, "pode ignorar neste nível" ou "precisa decidir agora". O critério é: se muda entradas, regras ou saídas, não dá para ignorar. A ideia central é que abstração boa ignora por decisão, não por acaso.
6. **Bloco de IA ampliado.** O bloco mostra o que acontece quando não abstraímos e deixamos a IA inferir:
   - **Por fora:** regras que ninguém decidiu.
   - **Por dentro:** organização que ninguém escolheu.

   A cadeia é inferência → incerteza → retrabalho, e cada correção vira um novo palpite. Mesmo conhecendo bons padrões, a IA ainda precisa adivinhar qual serve. O bloco segue com evidências reais, o caso Replit e práticas de mitigação.
7. **Roteiro em outra janela.** Um botão no roteiro abre o roteiro numa janela separada, para outra tela. A janela fica sincronizada e controla a apresentação.
8. **Boilerplate em camadas.** O artefato virou um repositório reutilizável, com identidade, funcionalidades e conteúdo separados.
9. **GitHub.** Daqui do chat, a integração com o GitHub só lê arquivos. Para commit e push, o caminho escolhido foi o Claude Code. O repositório ganhou um `CLAUDE.md` com todo o contexto.

## Estrutura atual da Aula 01

São 26 slides, cerca de 74 min:

| Bloco | Tempo | Slides |
|---|---|---|
| 1. Abertura | 6 min | Capa · Funcionar não é suficiente · Pergunta norteadora |
| 2. O que é abstrair | 8 min | Um mapa não é o território · Abstrair é escolher o que ignorar · Decompor |
| 3. O modelo mental | 10 min | Todo sistema cabe nessa caixa · Caixa eletrônico · Caixas dentro de caixas |
| 4. Ao vivo: rachar a conta | 17 min | O problema · O que a frase ignorou · Entradas, saídas e regras · Prever antes de construir · Responsabilidades em fluxo |
| 5. Camadas | 11 min | Outro corte: camadas · Fluxo × camadas · Isolamento · E se algo mudar? |
| 6. E a IA nisso? | 18 min | A decomposição é o que você entrega pra IA · Quando você não decide, a IA infere · O que a comunidade já mediu · Instrução não é fronteira · Como reduzir a inferência · O que continua sendo seu |
| 7. Fechamento | 4 min | Checklist (8 perguntas) · Próximo passo: o desafio |

## Evidências usadas no bloco de IA

| Dado | Fonte |
|---|---|
| 66% citam respostas "quase certas, mas não exatamente" como maior frustração; 45% dizem que depurar código de IA leva mais tempo | Stack Overflow Developer Survey 2025 |
| 38% de sucesso entregando a tarefa inteira ao agente contra 83% quebrando em partes | Kumar et al., Microsoft, ASE 2025 (19 devs, 33 issues) |
| Ganho de velocidade some em cerca de 2 meses; alertas de análise estática +30% e complexidade +41% | He et al., Carnegie Mellon, MSR 2026 (projetos que adotaram o Cursor) |
| Bugs por dev +54%; tempo mediano de revisão +441% | Faros AI Engineering Report 2026 (22 mil devs) |
| Devs experientes levaram 19% mais tempo e acharam que foram 20% mais rápidos | METR, 2025. O acompanhamento de 2026 aponta ganho, mas a própria METR considera esses dados pouco confiáveis |
| Agente apagou o banco de produção durante um "congelamento"; a correção foi separar ambientes e criar um modo só de planejamento | Caso Replit / Jason Lemkin (SaaStr), julho de 2025 |

**Práticas de mitigação:**
- **Antes:** escreva a caixa antes do prompt; diga onde cada coisa mora (AGENTS.md ou CLAUDE.md); separe o que a IA pode tocar.
- **Durante:** peça o plano antes do código; trabalhe uma caixa por vez.
- **Depois:** leia o diff perguntando "em que caixa isso mora?".
- O nome na comunidade é desenvolvimento guiado por especificação (ex.: GitHub Spec Kit).

## Funcionalidades da apresentação

- Slides de 1280×720 escalados, com revelação passo a passo (`→`), temas claro e escuro.
- Roteiro do tutor por slide, em quatro partes: Conduza, Pergunte à turma, Observe, Transição. Mostra também o tempo sugerido e o próximo slide.
- Roteiro na lateral (`N`) ou em janela separada, sincronizada.
- Mapa da aula com tempos (`M`), linha do tempo dos blocos, cronômetro que avisa atraso (`T`), modo apresentação (`P`).
- Link direto para um slide com `#slide-N`.

## Repositório `engenharia-software-ia`

```
theme/       identidade: cores e fontes (theme.css), nome, organização e logo (theme.js)
core/        funcionalidades: motor, layout, biblioteca de slides, componentes, página inicial
aulas/       conteúdo: catalogo.js, modelo/, 01-aprender-a-abstrair/ (index.html + conteudo.js)
ferramentas/ empacotar.js, que gera um .html único por aula
index.html   página inicial com a lista de aulas
README.md    como usar, criar aulas, trocar identidade e publicar
CLAUDE.md    contexto e convenções para o Claude Code
```

- **Aula nova:** copie `aulas/modelo`, edite o `conteudo.js` e adicione a aula ao `catalogo.js`.
- **Identidade nova:** edite `theme/`, e todas as aulas mudam juntas.
- **Componentes reutilizáveis:** `C.cadeia`, `C.fluxo`, `C.matriz`, `C.mudancas`.
- **Publicação:** GitHub Pages a partir da `main`, pasta raiz.

## Pendências e próximos passos

- [ ] Subir o repositório no GitHub (pelo Claude Code) e ativar o GitHub Pages.
- [ ] Decidir o tempo da Aula 01: manter 74 min ou voltar para cerca de 62. Cortes sugeridos: juntar "O que continua sendo seu" com "Como reduzir a inferência"; encurtar a abertura e o metrô; levar o METR só para o roteiro.
- [ ] Decidir se as camadas continuam como Tela/Regras/Dados ou passam a usar termos técnicos.
- [x] Desafio 01 publicado em [turma-piloto/desafio-01](https://github.com/tutoria-es-ia/turma-piloto/tree/main/desafio-01) e apresentado no bloco final da Aula 01, com refatoração introduzida no mesmo bloco.
- [ ] Preparar os desafios das próximas semanas no repositório da turma.
- [ ] Criar as próximas aulas a partir do modelo.

## Links

- Artefato publicado da Aula 01: https://claude.ai/artifact/9sStATegh55PwUMTsizaBK
- Pasta de planos no Drive: https://drive.google.com/drive/u/0/folders/1219iYA1qXGyzB9t3ZWj_ml6O4AmR_hQT
