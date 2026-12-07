// js/componentes/rodape.js: o rodapé com os links do GitHub, a fonte dos dados e o "Limpar dados salvos" (RF01). Veio do layout.js.
// Dona: Liliane (PR L1). Usa o NOME_SITE do layout.js e, só no clique, o limparCache() do servicos/cache.js.


// botões do GitHub, na ordem em que aparecem; o rótulo é o que o leitor de tela anuncia
const LINKS_GITHUB = [
    { texto: 'Liliane Perim', rotulo: 'Liliane Perim no GitHub', url: 'https://github.com/lilianeperim-ifsp' },
    { texto: 'Alexandre Santos', rotulo: 'Alexandre Santos no GitHub', url: 'https://github.com/alexsant22' },
    { texto: 'Repositório', rotulo: 'Repositório do projeto no GitHub', url: 'https://github.com/lilianeperim-ifsp/Projeto_Final_CIWB' }
];

// logo do GitHub em SVG; o currentColor usa a cor do texto do botão, que muda com o tema e no hover
const LOGO_GITHUB = '<svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/></svg>';


// preenche o <footer id="rodape"> com o nome do site, os botões do GitHub, a disciplina, a fonte dos dados e o botão de limpar o cache
function montarRodape(){

    const rodape = document.querySelector('#rodape');

    rodape.innerHTML = '';

    const container = document.createElement('div');
    container.className = 'container py-4 text-center';

    const pNome = document.createElement('p');
    pNome.className = 'rodape-nome mb-3';
    pNome.textContent = NOME_SITE;
    container.appendChild(pNome);

    container.appendChild(criarLinksGithub());

    const pDisciplina = document.createElement('p');
    pDisciplina.className = 'small mb-1';
    pDisciplina.textContent = 'Projeto Prático de CIWB · IFSP Araraquara · 2026';
    container.appendChild(pDisciplina);

    const pFonte = document.createElement('p');
    pFonte.className = 'small mb-2';
    pFonte.textContent = 'Dados da ';

    const linkApi = document.createElement('a');
    linkApi.href = 'https://tvd-api.vercel.app';
    linkApi.textContent = 'tvd-api';
    pFonte.appendChild(linkApi);

    container.appendChild(pFonte);

    // apaga só os dados da API guardados no localStorage (o tema continua) e recarrega a página
    const botLimpar = document.createElement('button');
    botLimpar.className = 'btn btn-link btn-sm';
    botLimpar.type = 'button';
    botLimpar.textContent = 'Limpar dados salvos';

    botLimpar.onclick = function(){

        limparCache();
        location.reload();
    };

    container.appendChild(botLimpar);

    rodape.appendChild(container);
}


// lista com os botões do GitHub: a logo e o texto de cada link
function criarLinksGithub(){

    const lista = document.createElement('ul');
    lista.className = 'rodape-github list-unstyled d-flex flex-wrap justify-content-center gap-2 mb-3';

    for (let dados of LINKS_GITHUB){

        const item = document.createElement('li');

        const link = document.createElement('a');
        link.className = 'btn btn-outline-primary d-inline-flex align-items-center gap-2';
        link.href = dados.url;
        link.setAttribute('aria-label', dados.rotulo);
        link.innerHTML = LOGO_GITHUB;

        const texto = document.createElement('span');
        texto.textContent = dados.texto;
        link.appendChild(texto);

        item.appendChild(link);
        lista.appendChild(item);
    }

    return lista;
}
