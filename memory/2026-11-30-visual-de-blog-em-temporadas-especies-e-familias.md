---
data: 2026-11-30
autor: lilianeperim-ifsp
assunto: visual de blog em Temporadas, Espécies e Famílias, cache com validade e PR #27
---

## Resumo
- **Atualização da branch:** o `git pull --ff-only origin dev` falhou, porque a `trabalho/lilianeperim-ifsp` e a `dev` tinham divergido. A `dev` tinha o PR #22 (`.vscode/` no `.gitignore`). A Liliane rodou `git pull --no-edit origin dev` (merge `967b311`) e deu o push.
- **Revisão do PR #23 (Alexandre, visual de blog na inicial, em Personagens e em Episódios):** o Claude leu o diff de `js/`, dos HTML e do CSS. Também passou os 6 arquivos de `js/` no `node --check`, consultou os 171 episódios (nenhum campo usado no modal vem `null`) e testou os 4 links de crédito das fotos (todos 200). A Liliane aprovou com três observações, postadas pelo `gh pr review 23 --approve`. O Alexandre fez o merge em 01/12, às 00:49 UTC (`d013ab5`).
- **Ajustes do PR #21 (README):**
  - o `.vscode/settings.json` saiu do Git com `git rm --cached` e continua no computador;
  - a frase da ordem dos scripts, na seção "Estrutura", virou o texto sugerido pelo Alexandre;
  - commit `850f8ee`; o Claude pediu a nova revisão do Alexandre (`gh pr edit 21 --add-reviewer`);
  - o Alexandre aprovou e fez o merge (`8ab1e8a`).
- **Preview da branch:** a Vercel já publica cada push da branch num link fixo, sem precisar de PR: https://projetofinalciwb-git-trabalho-lilianep-2cc96d-lilianeperim-ifsp.vercel.app
- **Temporadas, Espécies e Famílias no estilo de blog:**
  - o Claude propôs as ideias por texto e depois numa página de comparação (artefato privado no claude.ai), com três opções por página e os dados reais da tvd-api;
  - a Liliane escolheu **Temporadas C** (destaque e pôsteres com audiência), **Espécies C** (personagens com mais de uma espécie) e **Famílias B** (brasões);
  - depois do merge dos PRs #21 e #23, a branch avançou direto para `d013ab5`, e o Claude implementou as três páginas.
- **Fotos faltando:** a Liliane viu personagens sem foto, embora os 49 tenham foto na API. A causa era o cache, que nunca vencia. Ele ganhou validade de 24 horas.
- **Commits:** `6f17863` (funções no `ui.js`), `d14b3db` (as três páginas) e `be54444` (cache). A Liliane fez os commits e o push.
- **PR #27** ("feat: Temporadas, Espécies e Famílias em formato de blog e cache com validade", `trabalho/lilianeperim-ifsp` → `dev`): aberto pela Liliane em 01/12, às 01:19 UTC, com o Alexandre como revisor. Os checks da Vercel passaram e não há conflito.

## Decisões tomadas
- **As três observações da revisão do #23 ficaram para depois:**
  1. o laranja `#d9822b` do interruptor de tema, que não está em `docs/identidade-visual.md`;
  2. o `aria-label` "Temporada 1" das pílulas que mostram "T1" (WCAG 2.5.3);
  3. o foco do teclado, que se perde quando o "Próximo" leva ao último item do modal.

  Elas não entraram no PR #27.
- **Temporadas (`js/paginas/temporadas.js`):**
  - a temporada com a maior audiência média fica em destaque: hoje a T1, com 3,66 milhões, e o mais visto foi o Pilot, com 4,91;
  - os cards têm o pôster, o período, os episódios, a média e uma barra proporcional à maior média;
  - o modal tem estreia, final, audiência média, mais visto e os episódios numerados em duas colunas;
  - a média sai dos 171 episódios (18 páginas), com as mesmas chaves de cache de Episódios. A primeira visita faz 19 requisições, e depois tudo sai do cache.
- **Espécies (`js/paginas/especies.js`):**
  - o destaque mostra um personagem para cada uma das 10 combinações (21 personagens têm mais de uma espécie), o primeiro da API em cada combinação. Assim os nomes saem dos dados, e não de uma lista escrita à mão;
  - **sem setas entre as espécies, ao contrário da maquete:** a API não diz a ordem em que elas vieram. O Stefan aparece como Humano, Vampiro e Doppelgänger, mas já nasceu doppelgänger;
  - o destaque ficou em 2 colunas. Com 3, o Kai Parker sobrava sozinho na última linha; com 5, as etiquetas ficavam apertadas.
- **Famílias (`js/paginas/familias.js`):**
  - um brasão feito só com CSS (`clip-path`, com o `::before` como miolo), com borda dourada nas fundadoras (campo `founding`);
  - a família com mais membros fica em destaque: hoje os Mikaelson, com 7;
  - o brasão entra no card com `insertBefore`, porque o `criarCard` não tem lugar para um elemento acima do título.
- **Modais sem carregando:** os personagens e os episódios vêm na carga da página, como em Personagens e Episódios.
- **Carga em sequência:** primeiro o recurso da página (1 página), depois os personagens. Com as duas buscas ao mesmo tempo, o progresso dos personagens podia cobrir a mensagem de erro quando a primeira falhasse.
- **Código que foi para o `ui.js` (RNF03):**
  - o `criarMapaDeNomes`, que estava no `personagens.js`;
  - o `textoAudienciaEpisodio`, que estava no `episodios.js` e virou `formatarAudiencia`;
  - as funções novas `filtrarPorUrls`, `criarEtiquetas`, `criarRosto`, `criarRostoIniciais`, `criarFileiraRostos` e `criarItemPersonagem`.

  O `criarRosto` não usa a classe `.iniciais`, porque as regras `.card-recurso .iniciais`, `.modal .iniciais` e `.destaque .iniciais` mudariam o tamanho dele.
- **Títulos no celular:** a 375 px, "Salvatore" e "Temporada 1" quebravam no meio da palavra. A seta do `hover-seta` foi para o canto do card (Famílias) e para a linha da média (Temporadas), e o título ficou menor no celular.
- **Cache com validade (`js/cache.js`, do Alexandre):**
  - o `salvarCache` guarda `{ salvoEm, dados }`, e o `lerCache` só devolve dados com menos de 24 horas (`VALIDADE_CACHE`);
  - registros no formato antigo, sem `salvoEm`, contam como vencidos, então o cache de quem já visitou o site se atualiza sozinho;
  - **por quê:** em 24/11, 35 personagens vinham com `image: null`. A API ganhou as fotos depois, mas os navegadores continuavam com a resposta antiga;
  - **alternativa descartada:** pedir para cada pessoa clicar em "Limpar dados salvos";
  - **alternativa deixada para o Alexandre decidir no PR:** um número de versão do cache, trocado à mão quando a API mudar;
  - o README explica a validade nas seções "Funcionalidades" e "Dados e cache".
- **Testes:** no Chrome headless, controlado por um script do DevTools Protocol, com um servidor local (`python -m http.server`):
  - as três páginas, o modal pelo card e pelo destaque, o "Próximo" com o foco e a busca com e sem resultado;
  - 1280 e 375 px nos dois temas, sem erro no console;
  - o cache: formato antigo com fotos `null` → 49 fotos; recarregar → 0 requisições; data de 25 horas atrás → só a página vencida é buscada; o tema continua depois do "Limpar dados salvos".

## Erros e rejeições da IA
- **`git rm --cached` rodado pelo Claude:** o comando já deixa a remoção pronta para o commit, como um `git add`, e pelas regras do CLAUDE.md quem prepara o commit é a Liliane. O Claude avisou na hora e mostrou como desfazer (`git restore --staged`). A Liliane seguiu com o commit.
- **Frase sem fonte na página de comparação:** "Quem fundou a cidade em 1860" foi tirada antes de publicar, porque o ano não vem da API e não foi conferido.
- **Setas na maquete de Espécies:** a opção C da maquete mostrava setas entre as espécies, como se fosse uma sequência. O Claude percebeu, ao implementar, que a API não dá a ordem, e trocou por etiquetas lado a lado.
- **Erros pegos nos testes, antes do commit:**
  - a carga ao mesmo tempo que podia cobrir o erro;
  - o Kai Parker sozinho na última linha e as 5 colunas apertadas;
  - os nomes quebrando no meio da palavra no celular.
- **Falso alarme:** a consulta do Claude pelo Node (sem navegador) recebeu 403 no link da foto da Tatia Petrova. No Chrome, a foto carrega.

## Pendências
- **PR #27:** o Alexandre revisa, principalmente o `cache.js` (que é dele) e as funções novas do `ui.js`.
- **Sem internet com o cache vencido:** agora o site mostra o aviso de erro, em vez de usar a cópia antiga. Usar a cópia antiga quando a API não responder fica como ideia para o Alexandre avaliar.
- **As três observações da revisão do #23:** a cor do interruptor, o `aria-label` das pílulas e o foco no último item do modal.
- **README:** ainda descreve as páginas de antes do visual de blog (a inicial, Personagens, Episódios e agora também Temporadas, Espécies e Famílias).
- **Checklist, item 7:** o teclado, o leitor de tela e o Lighthouse de Acessibilidade nas seis páginas novas. O Claude não testou o leitor de tela nem o Lighthouse.
- **`dev`:** avançou para `d07dd4b` (PRs #25 e #26 do Alexandre: memória e D6 revista no `docs/plano.md`). Não conflita com o #27.

## Próximos passos
1. Depois do merge do PR #27, rodar `/atualizar-branch`.
2. Atualizar o README com as seis páginas no visual de blog e corrigir as três observações do #23, num PR só.
3. Refazer o item 7 do checklist na preview da `dev`, antes do PR final para a `main`.
4. Preparar os slides da apresentação (prazo do plano: 04/12).
