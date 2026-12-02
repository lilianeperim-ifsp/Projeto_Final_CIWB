---
data: 2026-12-01
autor: Alexandre Santos
assunto: modularização do JavaScript e do CSS em componentes (R4)
---

## Resumo
Esta sessão continua a de `2026-12-01-r3-site-completo-na-producao.md`. Com o site completo na produção, o Alexandre pediu para separar os arquivos em pastas "estilo React, com o conceito de componentes". A Liliane concordou com a reorganização dos arquivos dela, segundo o Alexandre.

- **JavaScript (commit `f7f2efd`):**
  - `js/servicos/`: `cache.js`, `api.js` e `tema.js`, movidos inteiros.
  - `js/utils/`: `formatar.js` (`formatarData`, `formatarAudiencia`, `formatarPeriodoTemporada`, `textoEpisodiosTemporada`), `filtro.js` (`normalizarTexto`, `filtrarPorNome`) e `relacoes.js` (`criarMapaDeNomes`, `filtrarPorUrls`).
  - `js/componentes/`: `layout.js` (`NOME_SITE`, `montarLayout`), `menu.js` (`PAGINAS`, `montarMenu`), `rodape.js`, `estado.js` (carregando, erro e `criarAvisoErro`), `busca.js` (`configurarBusca`, `atualizarMensagemBusca` e o Enter sem recarregar), `card.js` (`mostrarLista`, `criarCard`), `iniciais.js`, `modal.js`, `ficha.js`, `navegacao-modal.js` e `personagem.js` (rostos e etiquetas).
  - O `ui.js`, o `busca.js` e o `layout.js` antigos deixaram de existir. Os `<script>` dos 6 HTMLs seguem a ordem `servicos/`, `utils/`, `componentes/` e a página. A inicial não carrega `utils/filtro.js` nem `componentes/busca.js`, como antes não carregava o `busca.js`.
- **CSS (commit `2275bc9`):** o `style.css` (1.362 linhas) virou:
  - `css/base.css`;
  - `css/componentes/` (`menu`, `rodape`, `estado`, `iniciais`, `card`, `capa`, `link-mais`, `destaque`, `modal`, `ficha`, `navegacao-modal`, `personagem`);
  - `css/paginas/` (`inicio`, `episodios`, `temporadas`, `especies`, `familias`).

  Cada página carrega o `base.css`, os componentes e, por último, a folha dela. Personagens não tem folha própria.
- **Documentação:** README (tabela de requisitos, "Componentes compartilhados", estrutura, um parágrafo sobre o CSS e a tabela da dupla), uma nota no `docs/plano.md` (seção 2) e no topo do `docs/identidade-visual.md`, e os comentários que citavam `ui.js` e `style.css`.
- **PRs:**
  - **#32** (`trabalho/alexsant22` → `dev`, merge `5e30df5`) levou a memória do R3 e os dois commits.
  - **#33** "release: JavaScript e CSS em componentes (R4)" (`dev` → `main`, merge `21b98d2`).

  Os dois foram mergeados pelo Alexandre, sem revisão registrada da Liliane, que estava marcada como revisora.
- **Produção conferida depois do R4:**
  - os 56 arquivos respondem 200 e são idênticos aos da `main`;
  - `css/style.css` e `js/ui.js` dão 404;
  - nas 6 páginas, 49/171/8/9/10 itens, a mensagem do RF07, 26 chaves de cache e nenhum erro no console;
  - o estilo calculado bate com o da produção de antes da modularização nas 12 combinações.
- **Como a mudança foi conferida antes dos PRs:**
  - **JS:** os 52 nomes globais carregados dos arquivos antigos (do Git) e dos novos são os mesmos, com o código de cada função idêntico, fora os comentários. Os 23 `.js` passam no `node --check`, todo `<script>` aponta para um arquivo que existe e, num servidor local, as 6 páginas rodaram sem 404 nem erro de console.
  - **CSS:** numa cópia do site no scratchpad, com a versão antiga e a nova de cada página lado a lado, o estilo calculado de todos os elementos (com `::before` e `::after`) ficou idêntico nas 6 páginas, em 1280 e 375 px, nos dois temas e com o modal aberto. Pela análise da ordem das regras no CSSOM, nenhum par de regras com a mesma força trocou de ordem num elemento em comum, o que cobre hover e foco.
  - **Preview da branch e produção:** o hash do estilo calculado (propriedades ordenadas) nas 6 páginas, em 1280 px claro e 375 px escuro com o modal aberto, é o mesmo na produção antiga, na preview e na produção nova.

## Decisões tomadas
- **Sem `import`/`export`:** a modularização ficou só nas pastas, e cada arquivo continua num `<script src>` ou `<link>` comum.
  - **Por quê:** o `codigos-exemplo.md` registra que o professor nunca usa `type="module"`, `import` nem `export`. A D3 do plano já tinha fechado o projeto sem módulos, e assim o site continua abrindo pelo `file://`.
  - **Alternativa descartada:** ES modules, mais perto do React.
- **JavaScript e CSS divididos:** o Alexandre escolheu dividir também o CSS.
  - **Alternativa descartada:** dividir só o JavaScript.
- **Assinaturas mantidas:** nenhuma função mudou de nome nem de parâmetros, só de arquivo.
  - **Alternativa descartada:** passar um objeto de props, como no React, que mudaria todas as chamadas e pediria um novo teste de tudo.
- **Código movido por script, não redigitado:** os scripts copiaram cada bloco do arquivo antigo para o novo, exatamente como estava, e conferiram que cada bloco ou linha foi para um destino só.
  - **Por quê:** evitar erro de transcrição e o problema dos caracteres invisíveis na regex `\u0300-\u036f` (memória de regex com `\u`). O `utils/filtro.js` ficou com 0 caracteres combinantes.
- **Ordem do CSS:** o CSS foi dividido por componente, mesmo mudando a ordem das regras. Os pares que disputam a mesma propriedade com a mesma força ficaram na ordem de antes:
  - `.destaque .poster` depois de `.destaque .foto-detalhe`;
  - `.membro .etiquetas` depois de `.perfil-info .etiquetas`;
  - as regras de `.pagina-familias` e `.pagina-temporadas` depois do `.hover-seta`.
- **Cabeçalho de cada arquivo novo:** diz de onde o código veio e quem é o dono. Pelo `git blame`, `relacoes.js` e `personagem.js` são da Liliane (PR #27), e o `formatar.js` é dos dois.

## Erros e rejeições da IA
Nenhuma rejeição. Os erros foram nos testes do Claude, não no site:
- o primeiro script de troca dos `<script>` nos HTMLs (um `node -e` com regex) falhou antes de gravar qualquer arquivo e foi refeito como arquivo `.js`;
- na comparação do estilo do modal, só o iframe que abria o modal por último ficava com o foco, e isso aparecia como diferença no `outline` do modal. Invertendo a ordem, a diferença trocava de lado, então ela foi ignorada;
- uma diferença de 1 ponto de cor em Temporadas era uma transição em andamento e sumiu ao repetir;
- a primeira comparação por hash entre produção e preview acusou diferença em tudo, porque o Chrome lista as variáveis de CSS numa ordem que muda com a divisão em arquivos. Com as propriedades ordenadas, os valores bateram;
- ao escrever esta memória, a regex do item "Código movido por script" ficou de novo com os acentos invisíveis no lugar dos códigos. O Claude percebeu contando os caracteres combinantes (deu 2) e corrigiu montando a barra invertida com `fromCharCode(92)`. Depois disso, a contagem deu 0;
- a regra `#botao-tema` apareceu como "faltando" na análise do CSSOM só por causa do CRLF dentro do valor do `background` na cópia de trabalho do Windows.

## Pendências
- **Liliane:** conhecer a estrutura nova de pastas e revisar o #32 e o #33, que entraram sem a revisão dela. Ela também vai explicar o código na apresentação.
- **Esta memória:** vai para a `dev` no próximo PR da `trabalho/alexsant22`.
- **Continua da revisão geral:** ter a resposta pronta sobre a inicial sem busca (RF06) e sobre o uso da tvd-api no lugar das APIs do enunciado.

## Próximos passos
1. Mostrar a estrutura nova à Liliane (README, seções "Componentes compartilhados" e "Estrutura").
2. Preparar os slides da apresentação (prazo do plano: 04/12), com a parte de organização do código (RNF03) usando as pastas novas.
3. Ensaio com a Liliane (05 e 06/12), conferência final na produção em 07/12, entrega e apresentação em 08/12.
