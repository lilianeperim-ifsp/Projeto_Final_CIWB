// js/paginas/familias.js: página de famílias em formato de blog. Mínimo: Liliane (PR L1). Visual de blog: Liliane.
// cada família ganha um brasão com a inicial (as fundadoras com a borda dourada); a maior família fica em destaque;
// no modal, o brasão, a descrição e os membros com as espécies, com anterior e próximo

// as 10 famílias, guardadas para a busca filtrar sem nova requisição (RN02)
let familias = [];

// os 49 personagens, para os rostos e o modal; null se a API não respondeu
let personagens = null;

// URL → nome da espécie, para as etiquetas dos membros; null se a API não respondeu
let especiesPorUrl = null;

// a lista que está na tela (inteira ou filtrada pela busca), para o anterior e o próximo do modal
let listaMostrada = [];


window.onload = async function(){

    montarLayout('familias', '../');

    mostrarCarregando('Carregando famílias…');

    // as 10 famílias vêm numa página só
    const jsonFamilias = await buscarTodos('families');

    // null quando a API não respondeu e a lista não estava no cache
    if (jsonFamilias === null){
        mostrarErro('Não foi possível carregar as famílias. Confira a sua conexão e tente novamente.');
        return;
    }

    familias = jsonFamilias;

    // depois, os personagens (5 páginas) e as espécies (1 página), com as mesmas chaves de cache
    // das outras páginas (RN02); vêm depois das famílias para o progresso não cobrir uma mensagem de erro
    personagens = await buscarTodos('characters', function(pagina, totalPaginas){
        mostrarCarregando(`Carregando os membros das famílias… página ${pagina} de ${totalPaginas}`);
    });

    especiesPorUrl = criarMapaDeNomes(await buscarTodos('species'));

    esconderCarregando();

    mostrarDestaqueFamilia(maiorFamilia());
    mostrarFamilias(familias);
    configurarBusca(familias, 'name', mostrarFamilias);
};


// desenha os cards; a busca chama esta mesma função com a lista filtrada
function mostrarFamilias(lista){

    listaMostrada = lista;

    mostrarLista(lista, montarCardFamilia, abrirDetalhesFamilia);
}


// a família com mais personagens (hoje, os Mikaelson, com 7)
function maiorFamilia(){

    let maior = null;

    for (let familia of familias){

        if (maior === null || familia.characters.length > maior.characters.length){
            maior = familia;
        }
    }

    return maior;
}


// '7 membros', ou '1 membro'
function textoMembrosFamilia(quantidade){

    if (quantidade === 1){
        return '1 membro';
    }
    else{
        return `${quantidade} membros`;
    }
}


// brasão em forma de escudo, feito só com CSS, com a inicial da família; as fundadoras têm a borda dourada
// é decoração: o nome da família sempre aparece do lado
function criarBrasao(familia){

    const brasao = document.createElement('span');
    brasao.className = 'brasao';
    brasao.setAttribute('aria-hidden', 'true');
    brasao.textContent = familia.name.charAt(0);

    if (familia.founding){
        brasao.classList.add('brasao-fundadora');
    }

    return brasao;
}


// selo "Fundadora", o mesmo do card e do destaque
function criarSeloFundadora(){

    const selo = document.createElement('span');
    selo.className = 'selo-fundadora';
    selo.textContent = 'Fundadora';

    return selo;
}


// destaque: o brasão à esquerda e, à direita, o número de membros, o nome, a descrição, os rostos e o botão
// que abre o modal; o artigo inteiro é clicável, como os destaques das outras páginas
function mostrarDestaqueFamilia(familia){

    const destaque = document.querySelector('#destaque');

    destaque.innerHTML = '';

    if (familia === null){
        return;
    }

    const artigo = document.createElement('article');
    artigo.className = 'destaque destaque-familia';

    const texto = document.createElement('div');
    texto.className = 'destaque-texto';

    const meta = document.createElement('p');
    meta.className = 'meta mb-0';
    meta.textContent = `A maior família · ${textoMembrosFamilia(familia.characters.length)}`;

    const titulo = document.createElement('h3');
    titulo.className = 'h4 mb-0';
    titulo.textContent = familia.name;

    const descricao = document.createElement('p');
    descricao.className = 'mb-1';
    descricao.textContent = familia.description;

    // botão com cara de link, para o teclado; o clique sobe para o artigo, que abre o modal (RF05)
    const botVer = document.createElement('button');
    botVer.type = 'button';
    botVer.className = 'mais';
    botVer.textContent = 'Ver a família →';
    botVer.setAttribute('aria-label', `Ver a família ${familia.name}`);

    artigo.onclick = function(){
        abrirDetalhesFamilia(familia);
    };

    texto.appendChild(meta);
    texto.appendChild(titulo);

    if (familia.founding){
        texto.appendChild(criarSeloFundadora());
    }

    texto.appendChild(descricao);

    if (personagens !== null){
        texto.appendChild(criarFileiraRostos(filtrarPorUrls(personagens, familia.characters), 8));
    }

    texto.appendChild(botVer);

    artigo.appendChild(criarBrasao(familia));
    artigo.appendChild(texto);

    destaque.appendChild(artigo);
}


// card com o brasão em cima, o nome, o selo das fundadoras e o número de membros (RF04)
function montarCardFamilia(familia){

    const linhas = [];

    if (familia.founding){
        linhas.push(criarSeloFundadora());
    }

    linhas.push(textoMembrosFamilia(familia.characters.length));

    const card = criarCard(familia.name, linhas);

    // o criarCard não tem lugar para um elemento acima do título, então o brasão entra
    // como primeiro filho do .card, antes do .card-body
    const caixaCard = card.querySelector('.card');
    caixaCard.insertBefore(criarBrasao(familia), caixaCard.firstChild);

    return card;
}


// ficha do modal: o brasão à esquerda; à direita a descrição em destaque, a linha com fundadora e membros
// e os membros com as espécies; embaixo, o anterior e o próximo da lista (RF05)
function montarDetalhesFamilia(familia){

    const info = document.createElement('div');
    info.className = 'perfil-info';

    const descricao = document.createElement('p');
    descricao.className = 'perfil-descricao';
    descricao.textContent = familia.description;
    info.appendChild(descricao);

    let fundadora = 'Não';

    if (familia.founding){
        fundadora = 'Sim';
    }

    info.appendChild(criarLinhaDados([
        ['Fundadora de Mystic Falls', fundadora],
        ['Membros', familia.characters.length]
    ]));

    // os personagens e as espécies vêm na carga da página; sem eles, um aviso no lugar dos membros
    if (personagens === null || especiesPorUrl === null){
        info.appendChild(criarAvisoErro('Não foi possível carregar os membros desta família. Confira a sua conexão e tente novamente.'));
    }
    else if (familia.characters.length === 0){

        const vazio = document.createElement('p');
        vazio.className = 'mb-0';
        vazio.textContent = 'Nenhum personagem registrado';
        info.appendChild(vazio);
    }
    else{

        const grade = document.createElement('div');
        grade.className = 'grade-membros';

        for (let personagem of filtrarPorUrls(personagens, familia.characters)){

            const nomesEspecies = [];

            for (let url of personagem.species){

                if (especiesPorUrl[url] !== undefined){
                    nomesEspecies.push(especiesPorUrl[url]);
                }
            }

            grade.appendChild(criarItemPersonagem(personagem, nomesEspecies));
        }

        info.appendChild(grade);
    }

    // a lista da tela; o destaque pode abrir uma família que a busca escondeu, e aí segue a lista inteira
    let lista = listaMostrada;

    if (!lista.includes(familia)){
        lista = familias;
    }

    const conteudo = document.createElement('div');
    conteudo.appendChild(criarDetalhesComFoto(criarBrasao(familia), info));
    conteudo.appendChild(criarNavegacaoModal(lista, familia, 'Outras famílias', (f) => f.name, abrirDetalhesFamilia));

    return conteudo;
}


// os membros já vêm na carga da página, então o modal abre completo, sem o carregando (RF05)
function abrirDetalhesFamilia(familia){

    abrirModal(familia.name, montarDetalhesFamilia(familia));
}
