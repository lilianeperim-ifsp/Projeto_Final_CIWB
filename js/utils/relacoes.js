// js/utils/relacoes.js: as relações da API (URLs) resolvidas com as listas que já estão na memória (RN02).
// Veio do ui.js. Dona: Liliane (PR #27).


// lista da API → objeto URL → nome ('https://tvd-api.vercel.app/api/species/2' → 'Vampiro');
// lista null (a API não respondeu) → null
function criarMapaDeNomes(lista){

    if (lista === null){
        return null;
    }

    const mapa = {};

    for (let item of lista){
        mapa[item.url] = item.name;
    }

    return mapa;
}


// os itens da lista cujas URLs estão em urls, na ordem das urls
// (os membros de uma família, por exemplo); a lista inteira já está na memória, então não há requisição
function filtrarPorUrls(lista, urls){

    const encontrados = [];

    for (let url of urls){

        for (let item of lista){

            if (item.url === url){
                encontrados.push(item);
                break;
            }
        }
    }

    return encontrados;
}
