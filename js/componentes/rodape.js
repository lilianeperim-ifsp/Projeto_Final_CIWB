// js/componentes/rodape.js: o rodapé com a dupla, a fonte dos dados e o "Limpar dados salvos" (RF01). Veio do layout.js.
// Dona: Liliane (PR L1). Usa o NOME_SITE do layout.js e, só no clique, o limparCache() do servicos/cache.js.


// preenche o <footer id="rodape"> com a dupla, a disciplina, a fonte dos dados e o botão de limpar o cache
function montarRodape(){

    const rodape = document.querySelector('#rodape');

    rodape.innerHTML = '';

    const container = document.createElement('div');
    container.className = 'container py-4 text-center';

    const pDupla = document.createElement('p');
    pDupla.className = 'mb-1';
    pDupla.textContent = `${NOME_SITE} · Alexandre Santos e Liliane Perim`;
    container.appendChild(pDupla);

    const pDisciplina = document.createElement('p');
    pDisciplina.className = 'mb-1';
    pDisciplina.textContent = 'Projeto Prático de CIWB · IFSP Araraquara · 2026';
    container.appendChild(pDisciplina);

    const pFonte = document.createElement('p');
    pFonte.className = 'mb-3';
    pFonte.textContent = 'Dados da ';

    const linkApi = document.createElement('a');
    linkApi.href = 'https://tvd-api.vercel.app';
    linkApi.textContent = 'tvd-api';
    pFonte.appendChild(linkApi);

    container.appendChild(pFonte);

    // apaga só os dados da API guardados no localStorage (o tema continua) e recarrega a página
    const botLimpar = document.createElement('button');
    botLimpar.className = 'btn btn-outline-primary btn-sm';
    botLimpar.type = 'button';
    botLimpar.textContent = 'Limpar dados salvos';

    botLimpar.onclick = function(){

        limparCache();
        location.reload();
    };

    container.appendChild(botLimpar);

    rodape.appendChild(container);
}
