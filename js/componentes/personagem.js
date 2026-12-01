// js/componentes/personagem.js: os personagens nas fichas de Espécies e Famílias (rostos, etiquetas e item).
// Veio do ui.js. Dona: Liliane (PR #27).


// etiquetas com contorno dourado: ['Humano', 'Vampiro'] → <span class="etiquetas">…</span>
function criarEtiquetas(nomes){

    const caixa = document.createElement('span');
    caixa.className = 'etiquetas';

    for (let nome of nomes){

        const etiqueta = document.createElement('span');
        etiqueta.className = 'etiqueta';
        etiqueta.textContent = nome;
        caixa.appendChild(etiqueta);
    }

    return caixa;
}


// foto redonda e pequena do personagem, ou as iniciais quando ele não tem foto (D5)
// fica sempre ao lado do nome, então é só decoração para o leitor de tela (alt vazio e aria-hidden)
function criarRosto(personagem){

    if (personagem.image === null){
        return criarRostoIniciais(personagem.name);
    }

    const img = document.createElement('img');
    img.className = 'rosto';
    img.src = personagem.image;
    img.alt = '';
    img.loading = 'lazy';

    img.onerror = function(){
        img.parentNode.replaceChild(criarRostoIniciais(personagem.name), img);
    };

    return img;
}


// as iniciais do criarIniciais, sem o role="img": o nome já aparece do lado
function criarRostoIniciais(nome){

    const iniciais = criarIniciais(nome);

    iniciais.className = 'rosto rosto-iniciais';
    iniciais.removeAttribute('role');
    iniciais.removeAttribute('aria-label');
    iniciais.setAttribute('aria-hidden', 'true');

    return iniciais;
}


// até maximo rostos sobrepostos e um '+N' com o resto; o número de personagens aparece em texto ao lado
function criarFileiraRostos(personagens, maximo){

    const fileira = document.createElement('span');
    fileira.className = 'rostos';
    fileira.setAttribute('aria-hidden', 'true');

    for (let personagem of personagens.slice(0, maximo)){
        fileira.appendChild(criarRosto(personagem));
    }

    if (personagens.length > maximo){

        const resto = document.createElement('span');
        resto.className = 'rosto rosto-resto';
        resto.textContent = `+${personagens.length - maximo}`;
        fileira.appendChild(resto);
    }

    return fileira;
}


// personagem na ficha do modal: o rosto, o nome e as etiquetas (espécies, por exemplo)
function criarItemPersonagem(personagem, etiquetas){

    const item = document.createElement('div');
    item.className = 'membro';

    const texto = document.createElement('div');

    const nome = document.createElement('span');
    nome.className = 'membro-nome';
    nome.textContent = personagem.name;
    texto.appendChild(nome);

    if (etiquetas.length > 0){
        texto.appendChild(criarEtiquetas(etiquetas));
    }

    item.appendChild(criarRosto(personagem));
    item.appendChild(texto);

    return item;
}
