// js/utils/filtro.js: compara nomes sem acento e sem maiúsculas, para a busca (RF06). Veio do busca.js. Dono: Alexandre (PR A2).
// funções puras: filtram a lista que já está na memória, sem nova requisição à API (RN02)


// deixa o texto pronto para comparar: sem acento, minúsculo e sem espaços nas pontas
function normalizarTexto(texto){

    // normalize('NFD') separa a letra do acento ('ä' vira 'a' + trema)
    // a faixa \u0300-\u036f (Combining Diacritical Marks) tem os acentos soltos, e o replace apaga todos
    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}


// devolve só os itens cujo campo ('name' ou 'title') contém o termo
function filtrarPorNome(itens, termo, campo){

    const termoNormalizado = normalizarTexto(termo);

    // campo vazio mostra a lista inteira
    if (termoNormalizado === ''){
        return itens;
    }

    const encontrados = [];

    for (let item of itens){

        if (normalizarTexto(item[campo]).includes(termoNormalizado)){
            encontrados.push(item);
        }
    }

    return encontrados;
}
