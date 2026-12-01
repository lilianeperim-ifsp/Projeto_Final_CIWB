# Diários de Mystic Falls

Site multipágina sobre a série **The Vampire Diaries**, com personagens, episódios, temporadas, espécies e famílias. Os dados vêm da **tvd-api** e ficam guardados no navegador, para não repetir consultas.

Projeto Prático de **ARQCIWB**, IFSP Araraquara, 2026.

## Links

| | |
|---|---|
| Site publicado (branch `main`) | https://projetofinalciwb.vercel.app/ |
| Versão em teste (branch `dev`) | https://projetofinalciwb-git-dev-lilianeperim-ifsp.vercel.app/ |
| API usada | https://tvd-api.vercel.app/api |
| Código da API | https://github.com/alexsant22/tvd-api |

## A API: tvd-api

O enunciado sugere a SWAPI (Star Wars) ou a Hogwarts API (Harry Potter). A dupla escolheu The Vampire Diaries e criou a **tvd-api** no mesmo formato da SWAPI:

- toda lista é **paginada**, com 10 itens por página, e traz `count`, `next` e `previous`;
- as **relações entre recursos vêm como URL** (por exemplo, a espécie de um personagem é `.../api/species/2`), então o site precisa buscar essas URLs para mostrar os nomes;
- CORS liberado e publicada na Vercel.

Os desafios do enunciado continuam os mesmos: buscar todas as páginas (RF03), resolver as relações para mostrar os detalhes (RF05) e guardar tudo em cache (RN01 e RN02).

| Recurso | Itens | Páginas | Página do site |
|---|---|---|---|
| `characters` | 49 | 5 | Personagens |
| `episodes` | 171 | 18 | Episódios |
| `seasons` | 8 | 1 | Temporadas |
| `species` | 9 | 1 | Espécies |
| `families` | 10 | 1 | Famílias |

## O que o site faz

- **Página inicial** com uma apresentação e cinco atalhos, cada um com a quantidade de itens do recurso.
- **Uma página por recurso**, com menu, cabeçalho e rodapé em todas.
- **Lista completa ao abrir a página:** o site busca todas as páginas da API e mostra o progresso ("página 3 de 18").
- **Cards com o resumo:** foto (ou pôster), nome e um ou dois dados de cada item.
- **Modal com todos os dados** ao clicar num card, com as relações em nomes ("Humano, Doppelgänger, Vampiro" em vez de URLs).
- **Busca por nome enquanto se digita**, sem diferenciar maiúsculas nem acentos ("elena" acha "Elena", "hibrido" acha "Híbrido"), com aviso quando nada é encontrado.
- **Cache no `localStorage`:** depois da primeira visita, as páginas abrem sem nenhuma requisição à API, inclusive sem internet. O botão **Limpar dados salvos**, no rodapé, apaga esse cache.
- **Modo claro e modo escuro:** a primeira visita segue o tema do sistema, e o botão no menu troca e guarda a escolha.
- **Aviso de erro** com o botão "Tentar novamente" quando a API não responde.
- Quando a foto de um personagem não existe ou não carrega, aparecem as **iniciais** do nome no lugar dela.

## Requisitos do enunciado

| Requisito | Onde está |
|---|---|
| RF01 Cabeçalho, menu e rodapé | `montarLayout` em `js/componentes/layout.js` monta o menu (`menu.js`) e o rodapé (`rodape.js`) de todas as páginas |
| RF02 Uma página por recurso | `pages/`, com o menu ligando todas |
| RF03 Lista inicial completa | `buscarTodos` em `js/servicos/api.js` segue o `next` até a última página |
| RF04 Informações resumidas | Cards de `criarCard` em `js/componentes/card.js` |
| RF05 Detalhes em modal do Bootstrap | `abrirModal` em `js/componentes/modal.js` e `criarNavegacaoModal` em `js/componentes/navegacao-modal.js`, com o conteúdo montado por cada página |
| RF06 Busca por nome | `configurarBusca` em `js/componentes/busca.js`, com o `filtrarPorNome` de `js/utils/filtro.js` |
| RF07 Resultado vazio | `Nenhum resultado para "..."` em `js/componentes/busca.js` |
| RN01 Dados no `localStorage` em JSON | `salvarCache` em `js/servicos/cache.js` |
| RN02 Consultar o cache antes de cada requisição | `buscarComCache` em `js/servicos/api.js` |
| RNF01 Responsividade | Grade do Bootstrap e menu sanduíche, testados em 375, 768 e 1280 px |
| RNF02 Acessibilidade básica | `header`, `nav`, `main` e `footer`; `label` na busca; `alt` nas fotos; cards como `<button>`; Lighthouse com 100 em Acessibilidade |
| RNF03 Organização do código | HTML, CSS e JS em pastas separadas; o JS dividido em serviços (API, cache e tema), utilitários e componentes, um arquivo cada, usados por todas as páginas |
| RNF04 Tecnologias | HTML5, CSS3, JavaScript e Bootstrap 5.3.3; `fetch` com `async/await` |

## Como o site funciona por dentro

### Dados e cache

Só o `js/servicos/api.js` chama `fetch`. Toda requisição passa por `buscarComCache(url)`:

1. procura a URL no `localStorage` (a chave é a própria URL);
2. se achar, devolve o JSON guardado, sem ir à API (RN02);
3. se não achar, faz o `fetch`, guarda a resposta com `JSON.stringify` (RN01) e devolve os dados;
4. se a API não responder, devolve `null`, e a página mostra o aviso de erro.

Cada resposta é guardada junto com a versão do cache (`VERSAO_CACHE`, em `js/servicos/cache.js`), e o cache vale sem prazo. Quando os dados da API mudam (como as fotos que chegaram depois de 24/11), a dupla troca esse número. As respostas guardadas com outra versão contam como ausentes, então quem já visitou o site recebe os dados novos na próxima visita.

`buscarTodos(recurso)` chama `buscarComCache` página por página, seguindo o campo `next` até ele vir `null` (RF03). Como cada página da API fica guardada separadamente, a página inicial e as páginas de recurso aproveitam o mesmo cache: abrir Episódios na primeira vez faz 18 requisições de episódios e 1 de temporadas, e recarregar não faz nenhuma.

O botão **Limpar dados salvos** apaga só as chaves que começam com o endereço da API, então a escolha do tema continua guardada.

### Relações em nomes

As relações chegam como URL. Para mostrar "Vampiro" no lugar de `.../species/2`, cada página busca com `buscarTodos`, na própria carga, as outras listas de que precisa: Personagens busca as espécies e as famílias; Episódios, as temporadas; Temporadas, os episódios; Espécies e Famílias, os personagens. São as mesmas chaves de cache das outras páginas, então depois da primeira vez tudo sai do `localStorage`.

Com as listas na memória, `criarMapaDeNomes` (`js/utils/relacoes.js`) monta um objeto URL → nome, e `filtrarPorUrls` acha os itens de uma lista de URLs (os membros de uma família, por exemplo). Por isso o modal abre completo, sem indicador de carregamento, e abrir vários modais seguidos não gera requisições. Em Temporadas, Espécies e Famílias, se a lista de apoio não chegar, os cards aparecem mesmo assim, e o aviso de erro fica no lugar do que depende dela.

### Busca sem acento

A lista fica guardada numa variável da página, e a busca filtra essa lista, sem nova requisição. Antes de comparar, o termo e o nome passam por `normalizarTexto` (`js/utils/filtro.js`):

```js
texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
```

O `normalize('NFD')` separa cada letra do seu acento ("é" vira "e" + acento), e o `replace` apaga a faixa de U+0300 a U+036F, onde ficam esses acentos soltos. Por isso "Éléna", "ELENA" e "elena" encontram a mesma personagem. Em Episódios, a busca é pelo título.

### Componentes compartilhados (`js/componentes/`)

Cada página só diz o que mostrar; o desenho fica nos componentes, um arquivo para cada pedaço da tela. Cada componente cria os elementos com `createElement` e os devolve (ou já os coloca na página):

- `layout.js`, `menu.js` e `rodape.js`: o menu, com o link da página atual marcado, e o rodapé com o "Limpar dados salvos";
- `estado.js`: `mostrarCarregando`, `esconderCarregando` e `mostrarErro`, o estado da lista (indicador, aviso e botão "Tentar novamente"), e `criarAvisoErro`, o aviso dentro do modal ou do destaque;
- `card.js`: `mostrarLista` e `criarCard`, a grade de cards, cada um um `<button>` alcançável pelo teclado;
- `iniciais.js`: `criarIniciais`, as iniciais no lugar da foto ("EM" para Elijah Mikaelson);
- `modal.js`: `abrirModal`, um modal do Bootstrap só, criado na primeira abertura e reaproveitado; com o modal aberto, só troca o conteúdo;
- `ficha.js`: `criarFotoDetalhe`, `criarDetalhesComFoto`, `criarLinhaDados` e `criarListaDeNomes`, o conteúdo do modal;
- `navegacao-modal.js`: `criarNavegacaoModal`, o anterior e o próximo no rodapé do modal, seguindo a lista que está na tela;
- `personagem.js`: `criarRosto`, `criarFileiraRostos`, `criarEtiquetas` e `criarItemPersonagem`, os personagens nos cards e nos modais de Espécies e Famílias;
- `busca.js`: `configurarBusca` e `atualizarMensagemBusca`, o campo de busca e a mensagem do resultado.

As funções sem tela ficam em `js/utils/`: `formatar.js` (`formatarData` e `formatarAudiencia`, as datas da API, "2009-09-10", no formato brasileiro e a audiência em milhões, "4,91 milhões" e "1,4 milhão"), `filtro.js` (a busca sem acento) e `relacoes.js` (as relações em nomes, com as listas já na memória).

### Páginas

| Página | Card | Modal |
|---|---|---|
| Personagens | Foto, nome e ator | Ator, espécies, família, número de episódios e descrição |
| Episódios | Título, temporada, número e data (sem imagem) | Cena do episódio, direção, roteiro, audiência, duração e resumo |
| Temporadas | Pôster, período, número de episódios e a audiência média com a barra | Pôster, estreia, final, audiência média, episódio mais visto e a lista numerada dos episódios |
| Espécies | Nome, número de personagens, até 4 rostos e o começo da descrição | Descrição e todos os personagens, cada um com as outras espécies dele |
| Famílias | Brasão, nome, selo "Fundadora" e número de membros | Brasão, descrição, se é fundadora de Mystic Falls e os membros com as espécies |

## Estrutura

```
Projeto_Final_CIWB/
├── index.html              página inicial
├── pages/                  uma página por recurso
│   ├── personagens.html
│   ├── episodios.html
│   ├── temporadas.html
│   ├── especies.html
│   └── familias.html
├── css/
│   ├── base.css            paleta claro/escuro, tipografia, foco e botões
│   ├── componentes/        um arquivo para cada componente do js/componentes/
│   │                       (menu, rodape, card, modal, ficha, navegacao-modal, personagem...)
│   └── paginas/            o que é só de uma página (inicio, episodios, temporadas...)
├── js/
│   ├── servicos/           dados e estado fora da tela
│   │   ├── tema.js         modo claro/escuro (carregado no <head>)
│   │   ├── cache.js        localStorage (RN01 e RN02)
│   │   └── api.js          o único fetch do projeto
│   ├── utils/              funções sem tela
│   │   ├── formatar.js     datas, audiência e textos de temporada
│   │   ├── filtro.js       comparação sem acento (RF06)
│   │   └── relacoes.js     relações da API em nomes
│   ├── componentes/        um pedaço da tela por arquivo
│   │   ├── layout.js       menu e rodapé em todas as páginas (RF01)
│   │   ├── menu.js
│   │   ├── rodape.js
│   │   ├── estado.js       carregando e erro
│   │   ├── busca.js        busca por nome (RF06 e RF07)
│   │   ├── card.js         cards e grade (RF04)
│   │   ├── iniciais.js
│   │   ├── modal.js        modal do Bootstrap (RF05)
│   │   ├── ficha.js        conteúdo do modal
│   │   ├── navegacao-modal.js
│   │   └── personagem.js   rostos e etiquetas
│   └── paginas/            um arquivo por página
├── img/                    logo, favicon e fotos dos posts
└── docs/                   plano do projeto e identidade visual
```

O JavaScript segue a ideia de componentes do React: cada arquivo de `componentes/` cuida de um pedaço da tela, e as páginas juntam esses pedaços. Os scripts continuam comuns (`<script src>` no fim do `<body>`, sem `import`/`export`, como nos exemplos da disciplina), então o site também abre com duplo clique no `index.html`. A ordem dos `<script>` segue as dependências: depois do Bootstrap entram `servicos/`, `utils/` e `componentes/`, e o script da página vem por último, porque usa as funções de todos. A página inicial não carrega o `utils/filtro.js` nem o `componentes/busca.js`.

O CSS segue a mesma divisão. Cada página carrega, depois do Bootstrap, o `base.css`, os arquivos de `css/componentes/` e, por último, o seu arquivo de `css/paginas/` (Personagens não precisa de um). Como as regras de página vêm depois, elas ajustam os componentes sem precisar de seletores mais fortes.

## Como rodar

Não precisa instalar nada.

- **Pelo navegador:** acesse https://projetofinalciwb.vercel.app/.
- **No computador:** baixe o repositório e abra o `index.html` no navegador (ou use a extensão Live Server do VS Code). É preciso estar com internet, para carregar o Bootstrap, as fontes e os dados da API.

## Tecnologias

- HTML5, CSS3 e JavaScript
- Bootstrap 5.3.3 (via CDN)
- Fontes Cinzel e Lato (Google Fonts)
- Publicação na Vercel

## Dupla

| Nome | GitHub | Parte principal |
|---|---|---|
| Alexandre Santos | [@alexsant22](https://github.com/alexsant22) | tvd-api; cache, acesso à API, busca e componentes compartilhados (`servicos/cache.js`, `servicos/api.js`, `utils/filtro.js` e os componentes de card, modal e busca); páginas de Temporadas, Espécies e Famílias |
| Liliane Perim | [@lilianeperim-ifsp](https://github.com/lilianeperim-ifsp) | Identidade visual, logo e estilo (o CSS de `css/`); menu, rodapé e tema (`componentes/layout.js`, `menu.js`, `rodape.js` e `servicos/tema.js`); página inicial e páginas de Personagens e Episódios; publicação na Vercel |

Cada pessoa trabalha na sua branch (`trabalho/<usuario>`), que vai para a `dev` por pull request com revisão da outra. Depois dos testes na `dev`, ela vai para a `main`, que é a versão publicada.
