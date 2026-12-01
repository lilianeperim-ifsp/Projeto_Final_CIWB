// js/componentes/card.js: o card clicável e a grade de cards no #lista (RF04). Veio do ui.js. Dono: Alexandre (PR A2).
// dentro do <button> dos cards só entram <span>, porque o HTML não permite <div> nem títulos dentro de botão


// desenha um card por item no #lista; montarCard cria o card e aoClicar abre os detalhes
function mostrarLista(itens, montarCard, aoClicar){

    const lista = document.querySelector('#lista');

    lista.innerHTML = '';

    for (let item of itens){

        const li = document.createElement('li');
        li.className = 'col';

        const card = montarCard(item);

        card.onclick = function(){
            aoClicar(item);
        };

        li.appendChild(card);
        lista.appendChild(li);
    }
}


// card clicável: titulo, linhas (textos ou elementos) e a mídia opcional
// imagem com URL → foto; imagem null → iniciais; imagem não passada → card sem mídia
function criarCard(titulo, linhas, imagem, alt, ehPoster){

    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'card-recurso';

    const card = document.createElement('span');
    card.className = 'card';

    if (imagem){

        const img = document.createElement('img');
        img.className = 'card-img-top foto-recurso';
        img.src = imagem;
        img.alt = alt;
        img.loading = 'lazy';

        if (ehPoster){
            img.classList.add('poster');
        }

        // se a foto não carregar (link quebrado ou bloqueado), as iniciais entram no lugar dela (D5)
        img.onerror = function(){
            img.parentNode.replaceChild(criarIniciais(titulo), img);
        };

        card.appendChild(img);
    }
    else if (imagem === null){
        card.appendChild(criarIniciais(titulo));
    }

    const corpo = document.createElement('span');
    corpo.className = 'card-body d-block';

    const spanTitulo = document.createElement('span');
    spanTitulo.className = 'card-title h5 d-block';
    spanTitulo.textContent = titulo;
    corpo.appendChild(spanTitulo);

    for (let linha of linhas){

        const spanLinha = document.createElement('span');
        spanLinha.className = 'card-text d-block text-body-secondary';

        // a linha pode ser um elemento pronto (como o selo de fundadora), um texto ou um número
        if (linha instanceof Node){
            spanLinha.appendChild(linha);
        }
        else{
            spanLinha.textContent = linha;
        }

        corpo.appendChild(spanLinha);
    }

    card.appendChild(corpo);
    botao.appendChild(card);

    return botao;
}
