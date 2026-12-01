---
data: 2026-12-01
autor: Alexandre Santos
assunto: R3, site completo na produção
---

## Resumo
Esta sessão continua a de `2026-12-01-revisao-geral-dos-requisitos.md`.

- **PR #30** (comentário do `inicio.js` e a memória da revisão geral): mergeado na `dev` pelo Alexandre às 23:21 (`0e4bb50`). A `dev` local e a `trabalho/alexsant22` avançaram por fast-forward até `0e4bb50`.
- **PR #31 "release: site completo (R3)"** (`dev` → `main`): leva os PRs #25 a #30, com 21 arquivos.
  - Antes de abrir, o `git merge-tree` não mostrou conflito.
  - A descrição resume o que muda no site e os testes da revisão geral.
  - Abriu `CLEAN`, com os checks da Vercel passando e sem revisor marcado.
  - Mergeado às 23:23 (`d3a72a3`).
- **Item 9 do checklist (produção, https://projetofinalciwb.vercel.app/):** passou.
  - O deploy da `main` na Vercel ficou com status `success`.
  - Os 28 arquivos do site respondem 200.
  - Os 19 arquivos de texto servidos são idênticos aos da `main` no Git.
  - Com o cache vazio, a inicial mostrou 49/171/8/9/10, a faixa com 8 temporadas e os 6 links do menu certos.
  - As 5 páginas de recurso mostraram 49/171/8/9/10 cards, o modal abriu no primeiro card e a busca "xyzabc" mostrou a mensagem do RF07.
  - Nenhum aviso de erro nem erro no console, e 26 chaves no cache no fim.
- **Branches locais:** a `main` local estava 118 commits atrás e avançou com `--ff-only` até `d3a72a3`. `dev`, `main` e `trabalho/alexsant22` ficaram iguais às do GitHub.

## Decisões tomadas
- **Título "release: site completo (R3)":** segue o "R1" (#15) e o "R2" (#24) dos releases anteriores.
- **Conferir a produção comparando o arquivo servido com o da `main` no Git (`git show origin/main:arquivo`):**
  - **Por quê:** a comparação com a pasta local acusou os 19 arquivos de texto como diferentes, por causa do fim de linha do Windows (CRLF) na cópia de trabalho.
  - **Alternativa descartada:** comparar com a cópia de trabalho.

## Erros e rejeições da IA
- **Cache e tema apagados no Chrome do Alexandre:** para testar a produção com o cache vazio, o Claude rodou `localStorage.clear()` no endereço de produção. Isso também apagou a escolha de tema do Alexandre nesse endereço. O Claude avisou depois do teste. O `limparCache()` do site, que mantém o tema, teria sido o certo.
- **Comparação com CRLF:** a primeira comparação de arquivos foi feita com a cópia de trabalho e deu falso positivo (ver Decisões).

## Pendências
- **PRs #30 e #31 mergeados sem revisão da Liliane:** pelo plano, quem não abriu o PR revisa e faz o merge. Ela pode conferir a produção quando quiser.
- **Para a apresentação (da memória anterior):**
  - a inicial não tem busca porque não tem lista (RF06);
  - a dupla usou a tvd-api no lugar das APIs citadas no enunciado.

## Próximos passos
1. Preparar os slides da apresentação (prazo do plano: 04/12).
2. Ensaio da apresentação com a Liliane (05 e 06/12).
3. Em 07/12, última conferência na produção, sem funcionalidade nova. Entrega e apresentação em 08/12.
