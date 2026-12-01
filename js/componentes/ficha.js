// js/componentes/ficha.js: as peças do conteúdo do modal (foto, dados em linha e lista de nomes) (RF05).
// Veio do ui.js. Dono: Alexandre (PR A2).


// foto do modal, ou as iniciais quando o item não tem foto ou a foto não carrega
function criarFotoDetalhe(imagem, alt, nome){

    if (imagem === null){
        return criarIniciais(nome);
    }

    const img = document.createElement('img');
    img.className = 'foto-detalhe';
    img.src = imagem;
    img.alt = alt;

    // o mesmo do card: link quebrado ou bloqueado vira as iniciais (D5)
    img.onerror = function(){
        img.parentNode.replaceChild(criarIniciais(nome), img);
    };

    return img;
}


// foto à esquerda e detalhes à direita; abaixo de 768px a foto fica em cima
function criarDetalhesComFoto(foto, detalhes){

    const linha = document.createElement('div');
    linha.className = 'row g-4';

    const colFoto = document.createElement('div');
    colFoto.className = 'col-md-auto';
    colFoto.appendChild(foto);

    const colDetalhes = document.createElement('div');
    colDetalhes.className = 'col-md';
    colDetalhes.appendChild(detalhes);

    linha.appendChild(colFoto);
    linha.appendChild(colDetalhes);

    return linha;
}


// lista de nomes: <ol> quando a ordem importa (episódios da temporada), <ul> no resto
function criarListaDeNomes(nomes, numerada){

    let lista;

    if (numerada){
        lista = document.createElement('ol');
    }
    else{
        lista = document.createElement('ul');
    }

    lista.className = 'mb-0';

    for (let nome of nomes){

        const li = document.createElement('li');
        li.textContent = nome;
        lista.appendChild(li);
    }

    return lista;
}


// linha com pares [rótulo, valor]: 'Direção: Marcos Siega   Roteiro: Kevin Williamson'
// o espaço depois dos dois-pontos fica no texto, para o leitor de tela não juntar rótulo e valor
function criarLinhaDados(pares){

    const dados = document.createElement('p');
    dados.className = 'perfil-dados';

    for (let [rotulo, valor] of pares){

        const item = document.createElement('span');

        const b = document.createElement('b');
        b.textContent = `${rotulo}:`;

        item.appendChild(b);
        item.appendChild(document.createTextNode(` ${valor}`));

        dados.appendChild(item);
    }

    return dados;
}
