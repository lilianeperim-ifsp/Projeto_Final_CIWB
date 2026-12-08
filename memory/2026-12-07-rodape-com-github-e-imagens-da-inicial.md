---
data: 2026-12-07
autor: lilianeperim-ifsp
assunto: rodapé com botões do GitHub e imagens nítidas na inicial
---

## Resumo
- **Começo da sessão:** o `/atualizar-branch` não conseguiu avançar direto, porque a `trabalho/lilianeperim-ifsp` tinha a memória `e3b1836` e a `dev` tinha os PRs #34 e #36. A Liliane rodou `git pull --no-edit origin dev` (`f9b29a1`), sem conflito, e fez o push.
- **Rodapé (`454989b`, RF01):** a Liliane pediu um rodapé mais bonito, com três botões com a logo do GitHub: o perfil dela, o do Alexandre e o repositório.
  - Em `js/componentes/rodape.js` entraram a lista `LINKS_GITHUB`, o SVG `LOGO_GITHUB` e a função `criarLinksGithub`. Cada botão tem um `aria-label` ("Liliane Perim no GitHub") para o leitor de tela (RNF02).
  - O nome do site virou o título do rodapé, com a fonte do menu. Os nomes da dupla saíram da linha de texto e ficaram só nos botões.
  - O "Limpar dados salvos" faz a mesma coisa, mas agora tem cara de link (`btn-link`).
  - Em `css/componentes/rodape.css` entraram `.rodape-nome` e `.rodape-github`.
- **Imagens da inicial (`4e53dc8`):** a Liliane achou a cena do Pilot e a foto da Elena muito pixelizadas.
  - **Causa:** o campo `image` da tvd-api traz o link da miniatura do TVmaze (`medium_portrait` e `medium_landscape`).
  - **Correção:** a função `imagemOriginal`, em `js/paginas/inicio.js`, troca essa pasta por `original_untouched` com `replace()` e regex. A cena passou de 250×140 para 853×480, e a foto, de 210×295 para 300×450.
  - **CSS (`css/paginas/inicio.css`):** a cena perdeu o limite de 375px de largura e ficou do tamanho das outras fotos. A foto da Elena passou a ter a mesma altura das outras (em 1280px, 301×338 ao lado de 451×338) e, a partir de 768px, encosta na direita.
- **PRs:** a Liliane abriu o #38 (`trabalho/lilianeperim-ifsp` → `dev`). O Alexandre fez o merge dele (`4cfc7a2`) e o do #39 (`dev` → `main`, `546cf63`), os dois em 07/12.
- **Produção (`projetofinalciwb.vercel.app`) conferida no Chrome depois do #39:**
  - os 4 arquivos alterados são iguais aos da branch;
  - os três botões aparecem nas 6 páginas, com os links certos;
  - as duas imagens carregam no tamanho original, em 1280 e em 375px;
  - as listas têm 49/171/8/9/10 itens, sem erro no console e sem nada passando da borda.

  A busca e os modais não foram testados de novo, porque não mudaram.

## Decisões tomadas
- **Logo do GitHub como SVG dentro do botão:** com `fill="currentColor"`, ela usa a cor do texto e acompanha o tema e o hover.
  - **Alternativa descartada:** um arquivo em `img/`, como o sol e a lua do menu, que teria cor fixa.
- **Mesmas imagens em tamanho original, em vez de imagens novas:** o problema era só o tamanho, e assim a inicial continua usando os dados da API.
  - **Alternativas descartadas:** escolher outro episódio e outro personagem da API, ou usar fotos fixas em `img/`.
  - **Alcance:** só os dois posts da inicial mudaram. As outras páginas e os pôsteres da faixa de temporadas continuam com as miniaturas.
- **Foto da Elena com 2/3 da largura da coluna, em 8:9:** ela fica com a mesma altura das imagens em 4:3 em qualquer tela.
  - **Alternativa descartada:** a largura toda da coluna. O original só tem 300px de largura, e no teste a foto voltou a borrar e o rosto ficou cortado.
- **Linha acima de Espécies sem mudança:** ela é mais curta que as outras porque é a borda do bloco de Temporadas, que o Alexandre centralizou de propósito.
- **PR aberto pela Liliane:** ela pediu para o Claude abrir o #38, mas o `CLAUDE.md` e a lista `deny` do `.claude/settings.json` não permitem. O Claude mandou o comando, e ela abriu.

## Erros e rejeições da IA
- **Foto da Elena pequena:** ao trocar as imagens pelas originais, o Claude aumentou a cena do Pilot, mas deixou a foto da Elena com os 280px de altura de antes. A Liliane percebeu que ela estava desproporcional, e o tamanho foi corrigido antes do commit.

## Pendências
- **Apresentação sem slides:** a memória do Alexandre de 02/12 diz que a dupla vai mostrar o próprio site. A Liliane foi avisada nesta sessão e falta confirmar com ele.
- **Linha acima de Espécies:** se a Liliane quiser igualar às outras, precisa combinar com o Alexandre.
- **Respostas para a apresentação:** por que a dupla usou a tvd-api no lugar das APIs do enunciado, e por que a inicial não tem busca (RF06: ela não tem lista para filtrar).
- **Esta memória:** vai para a `dev` no próximo PR da `trabalho/lilianeperim-ifsp`.

## Próximos passos
1. Antes da apresentação, abrir o site no computador que vai ser usado e recarregar com Ctrl+F5 se aparecer o rodapé antigo.
2. No ensaio, passar também pela busca e pelos modais.
3. Entrega e apresentação em 08/12.
