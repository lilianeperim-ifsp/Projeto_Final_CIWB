// js/paginas/temporadas.js: página de temporadas em formato de blog. Mínimo: Liliane (PR L1). Visual de blog: Liliane.
// a temporada mais assistida em destaque e a grade de pôsteres, cada um com a barra da audiência média;
// no modal, o pôster e a ficha da temporada, com a lista dos episódios e o anterior e o próximo

// as 8 temporadas, guardadas para a busca filtrar sem nova requisição (RN02)
let temporadas = [];

// os 171 episódios, para a audiência e a lista do modal; null se a API não respondeu
let episodios = null;

// URL da temporada → { media, maisVisto }, calculado com os episódios
const audienciaPorUrl = {};

// a maior média entre as temporadas, para a barra do card ser proporcional a ela
let maiorMedia = 0;

// a lista que está na tela (inteira ou filtrada pela busca), para o anterior e o próximo do modal
let listaMostrada = [];


window.onload = async function(){

    montarLayout('temporadas', '../');

    mostrarCarregando('Carregando temporadas…');

    // as 8 temporadas vêm numa página só
    const jsonTemporadas = await buscarTodos('seasons');

    // null quando a API não respondeu e a lista não estava no cache
    if (jsonTemporadas === null){
        mostrarErro('Não foi possível carregar as temporadas. Confira a sua conexão e tente novamente.');
        return;
    }

    temporadas = jsonTemporadas;

    // são 18 páginas de episódios, as mesmas da página de Episódios; depois saem do cache (RN02)
    episodios = await buscarTodos('episodes', function(pagina, totalPaginas){
        mostrarCarregando(`Carregando a audiência dos episódios… página ${pagina} de ${totalPaginas}`);
    });

    esconderCarregando();

    // sem os episódios, a página mostra as temporadas sem a audiência, e o destaque avisa o erro
    if (episodios === null){
        document.querySelector('#destaque').appendChild(criarAvisoErro('Não foi possível carregar a audiência dos episódios. Confira a sua conexão e tente novamente.'));
    }
    else{
        calcularAudiencia();
        mostrarDestaqueTemporada(temporadaMaisAssistida());
    }

    mostrarTemporadas(temporadas);
    configurarBusca(temporadas, 'name', mostrarTemporadas);
};


// desenha os cards; a busca chama esta mesma função com a lista filtrada
function mostrarTemporadas(lista){

    listaMostrada = lista;

    mostrarLista(lista, montarCardTemporada, abrirDetalhesTemporada);
}


// os episódios de uma temporada, na ordem do número do episódio
function episodiosDaTemporada(temporada){

    const lista = [];

    for (let episodio of episodios){

        if (episodio.season === temporada.url){
            lista.push(episodio);
        }
    }

    lista.sort((a, b) => a.number - b.number);

    return lista;
}


// média de espectadores por episódio (usViewers, em milhões) e o episódio mais visto de cada temporada
function calcularAudiencia(){

    for (let temporada of temporadas){

        let soma = 0;
        let quantidade = 0;
        let maisVisto = null;

        for (let episodio of episodiosDaTemporada(temporada)){

            if (episodio.usViewers !== null){

                soma = soma + episodio.usViewers;
                quantidade++;

                if (maisVisto === null || episodio.usViewers > maisVisto.usViewers){
                    maisVisto = episodio;
                }
            }
        }

        // temporada sem audiência registrada fica fora do mapa
        if (quantidade > 0){

            // 3.6618… → 3.66
            const media = Number((soma / quantidade).toFixed(2));

            audienciaPorUrl[temporada.url] = { media: media, maisVisto: maisVisto };

            if (media > maiorMedia){
                maiorMedia = media;
            }
        }
    }
}


// a temporada com a maior média de audiência (hoje, a primeira, com 3,66 milhões)
function temporadaMaisAssistida(){

    let maior = null;

    for (let temporada of temporadas){

        const audiencia = audienciaPorUrl[temporada.url];

        if (audiencia !== undefined && (maior === null || audiencia.media > audienciaPorUrl[maior.url].media)){
            maior = temporada;
        }
    }

    return maior;
}


// '2009-09-10' e '2010-05-13' → '2009–2010'; se começa e termina no mesmo ano, só '2009'
function formatarPeriodoTemporada(inicio, fim){

    if (!inicio){
        return 'Período não informado';
    }

    const anoInicio = inicio.split('-')[0];

    if (!fim){
        return anoInicio;
    }

    const anoFim = fim.split('-')[0];

    if (anoInicio === anoFim){
        return anoInicio;
    }
    else{
        return `${anoInicio}–${anoFim}`;
    }
}


// '22 episódios', ou '1 episódio'
function textoEpisodiosTemporada(quantidade){

    if (quantidade === 1){
        return '1 episódio';
    }
    else{
        return `${quantidade} episódios`;
    }
}


// destaque: o pôster à esquerda e, à direita, o período, a média, o episódio mais visto e o botão que abre o modal;
// o artigo inteiro é clicável, como os destaques de Personagens e de Episódios
function mostrarDestaqueTemporada(temporada){

    const destaque = document.querySelector('#destaque');

    destaque.innerHTML = '';

    if (temporada === null){
        return;
    }

    const audiencia = audienciaPorUrl[temporada.url];

    const artigo = document.createElement('article');
    artigo.className = 'destaque destaque-temporada';

    const poster = criarFotoDetalhe(temporada.image, `Pôster da ${temporada.name}`, temporada.name);
    poster.classList.add('poster');

    const texto = document.createElement('div');
    texto.className = 'destaque-texto';

    const meta = document.createElement('p');
    meta.className = 'meta mb-0';
    meta.textContent = `A mais assistida · ${formatarPeriodoTemporada(temporada.premiereDate, temporada.endDate)}`;

    const titulo = document.createElement('h3');
    titulo.className = 'h4 mb-0';
    titulo.textContent = temporada.name;

    const dados = document.createElement('p');
    dados.className = 'text-body-secondary mb-1';
    dados.textContent = `${textoEpisodiosTemporada(temporada.episodeCount)} · média de ${formatarAudiencia(audiencia.media)} de espectadores por episódio`;

    const maisVisto = document.createElement('p');
    maisVisto.className = 'mb-2';
    maisVisto.textContent = `O episódio mais visto foi ${audiencia.maisVisto.title}, com ${formatarAudiencia(audiencia.maisVisto.usViewers)}.`;

    // botão com cara de link, para o teclado; o clique sobe para o artigo, que abre o modal (RF05)
    const botVer = document.createElement('button');
    botVer.type = 'button';
    botVer.className = 'mais';
    botVer.textContent = 'Ver a temporada →';
    botVer.setAttribute('aria-label', `Ver a ${temporada.name}`);

    artigo.onclick = function(){
        abrirDetalhesTemporada(temporada);
    };

    texto.appendChild(meta);
    texto.appendChild(titulo);
    texto.appendChild(dados);
    texto.appendChild(maisVisto);
    texto.appendChild(botVer);

    artigo.appendChild(poster);
    artigo.appendChild(texto);

    destaque.appendChild(artigo);
}


// barra com a média da temporada, proporcional à maior média; a média também aparece em texto, na linha de cima
function criarBarraAudiencia(media){

    const barra = document.createElement('span');
    barra.className = 'barra-audiencia';
    barra.setAttribute('aria-hidden', 'true');

    const preenchimento = document.createElement('span');
    preenchimento.style.width = `${Math.round(media / maiorMedia * 100)}%`;

    barra.appendChild(preenchimento);

    return barra;
}


// card com o pôster 2:3: nome, período, número de episódios e a média com a barra (RF04)
function montarCardTemporada(temporada){

    const linhas = [
        `${formatarPeriodoTemporada(temporada.premiereDate, temporada.endDate)} · ${textoEpisodiosTemporada(temporada.episodeCount)}`
    ];

    const audiencia = audienciaPorUrl[temporada.url];

    if (audiencia !== undefined){
        linhas.push(`Média de ${formatarAudiencia(audiencia.media)}`);
        linhas.push(criarBarraAudiencia(audiencia.media));
    }

    return criarCard(temporada.name, linhas, temporada.image, `Pôster da ${temporada.name}`, true);
}


// ficha do modal, no desenho de Personagens e Episódios: o pôster à esquerda; à direita o período,
// a linha com estreia, final, audiência e o mais visto, e a lista numerada dos episódios;
// embaixo, o anterior e o próximo da lista (RF05)
function montarDetalhesTemporada(temporada){

    const poster = criarFotoDetalhe(temporada.image, `Pôster da ${temporada.name}`, temporada.name);

    // o .poster deixa o pôster inteiro em 2:3 no modal, como no card (regra no style.css)
    poster.classList.add('poster');

    const info = document.createElement('div');
    info.className = 'perfil-info';

    const meta = document.createElement('p');
    meta.className = 'meta mb-0';
    meta.textContent = `${formatarPeriodoTemporada(temporada.premiereDate, temporada.endDate)} · ${textoEpisodiosTemporada(temporada.episodeCount)}`;
    info.appendChild(meta);

    const pares = [
        ['Estreia', formatarData(temporada.premiereDate)],
        ['Final', formatarData(temporada.endDate)]
    ];

    const audiencia = audienciaPorUrl[temporada.url];

    if (audiencia !== undefined){
        pares.push(['Audiência média', formatarAudiencia(audiencia.media)]);
        pares.push(['Mais visto', `${audiencia.maisVisto.title} (${formatarAudiencia(audiencia.maisVisto.usViewers)})`]);
    }

    info.appendChild(criarLinhaDados(pares));

    const tituloEpisodios = document.createElement('h3');
    tituloEpisodios.className = 'h6 mb-0';
    tituloEpisodios.textContent = 'Episódios';
    info.appendChild(tituloEpisodios);

    // os episódios vêm na carga da página; sem eles, um aviso no lugar da lista
    if (episodios === null){
        info.appendChild(criarAvisoErro('Não foi possível carregar os episódios desta temporada. Confira a sua conexão e tente novamente.'));
    }
    else{

        const titulos = [];

        for (let episodio of episodiosDaTemporada(temporada)){
            titulos.push(episodio.title);
        }

        if (titulos.length === 0){

            const vazio = document.createElement('p');
            vazio.className = 'mb-0';
            vazio.textContent = 'Nenhum episódio registrado';
            info.appendChild(vazio);
        }
        else{

            const lista = criarListaDeNomes(titulos, true);
            lista.classList.add('lista-episodios');
            info.appendChild(lista);
        }
    }

    // a lista da tela; o destaque pode abrir uma temporada que a busca escondeu, e aí segue a lista inteira
    let lista = listaMostrada;

    if (!lista.includes(temporada)){
        lista = temporadas;
    }

    const conteudo = document.createElement('div');
    conteudo.appendChild(criarDetalhesComFoto(poster, info));
    conteudo.appendChild(criarNavegacaoModal(lista, temporada, 'Outras temporadas', (t) => t.name, abrirDetalhesTemporada));

    return conteudo;
}


// os episódios já vêm na carga da página, então o modal abre completo, sem o carregando (RF05)
function abrirDetalhesTemporada(temporada){

    abrirModal(temporada.name, montarDetalhesTemporada(temporada));
}
