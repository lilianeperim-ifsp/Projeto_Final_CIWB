---
data: 2026-12-02
autor: Alexandre Santos
assunto: situação final do projeto e apresentação sem slides
---

## Resumo
O Alexandre perguntou se o projeto está terminado. O Claude conferiu o repositório, o plano e o enunciado.

- **Branches:** a `dev` e a `main` estão iguais, e não há PR aberto.
  - A `main` está no merge `bbea558`, o PR #35 (`dev` → `main`, 01/12 às 21:37).
  - O #35 levou o PR #34 (`trabalho/alexsant22` → `dev`, merge `aedaaa7`).
- **O que o #34 trouxe:** dois commits do Alexandre de 01/12, ambos em `css/paginas/inicio.css` e `js/paginas/inicio.js`.
  - `518da1e`: a faixa de temporadas da inicial em grupos de 4 (2 no celular).
  - `28469cc`: pôsteres de até 210 px, bloco centralizado e 4 por vez a partir de 768 px.

  A sessão desses commits não tem memória própria em `memory/`. A última, antes desta, era `2026-12-01-modularizacao-em-componentes.md`. Esta memória registra só o que se vê no Git.
- **Produção (`projetofinalciwb.vercel.app`):** a inicial e as 5 páginas de `pages/` respondem 200.
  - Não foi feito o teste completo do item 9 do checklist.
  - A faixa nova não foi aberta no navegador.
- **Requisitos:** atendidos, segundo a revisão geral de 01/12 (`2026-12-01-revisao-geral-dos-requisitos.md`).
  - RF01–RF07, RN01–RN02 e RNF01–RNF04 cumpridos.
  - Lighthouse 100 de Acessibilidade nas 6 páginas.
  - O R4 (modularização) foi conferido na produção depois do merge.

## Decisões tomadas
- **Apresentação sem slides:** em 08/12 a dupla vai apresentar o próprio site, na produção.
  - **Por quê:** decisão do Alexandre. O site mostra os requisitos funcionando melhor que slides.
  - **Alternativa descartada:** os slides da apresentação, que estavam no plano (`docs/plano.md`, calendário) para a Liliane até 04/12.

## Erros e rejeições da IA
- **Rejeição:** ao listar o que faltava, o Claude citou os slides da Liliane, porque estavam no calendário do plano. O Alexandre avisou que não vai ter slides.

## Pendências
- **Liliane:** saber que os slides saíram do plano e que a apresentação é a demonstração do site.
- **Na demonstração, explicar dois pontos:**
  - a dupla usou a tvd-api, feita por ela mesma no formato da SWAPI, e não a SWAPI nem a Hogwarts API do enunciado;
  - a inicial não tem busca porque não tem lista (o RF06 fala em "cada página").

## Próximos passos
1. Opcional: conferir a faixa de temporadas da inicial na produção, no celular e no desktop.
2. Opcional: montar um roteiro curto da demonstração, com a ordem das páginas e o que mostrar em cada uma.
   - Busca: "éléna" para a busca sem acento e "xyzabc" para a mensagem do RF07.
   - Cache: recarregar com a aba Rede aberta e mostrar 0 requisições (RN02).
   - Modal: abrir pelo teclado (RF05 e RNF02).
   - Os dois pontos das Pendências.

   O plano já tem a explicação do `normalize('NFD')` e da faixa de acentos (`docs/plano.md`, ponto 6).
3. Ensaio da demonstração juntos em 05–06/12.
4. Entrega e apresentação em 08/12.
