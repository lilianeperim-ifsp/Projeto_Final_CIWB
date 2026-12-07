// js/paginas/inicio.js: página inicial em formato de blog. Dona: Liliane (PRs L1 e L2).
// atalhos com a contagem de cada recurso, vinda do count da primeira página (D1),
// as imagens dos posts que vêm da tvd-api (cena do Pilot e foto da Elena)
// e a faixa com os pôsteres das oito temporadas, no post de Temporadas

// recursos da tvd-api, na ordem do menu; o arquivo é relativo à raiz do site
const ATALHOS = [
    { recurso: 'characters', titulo: 'Personagens', arquivo: 'pages/personagens.html' },
    { recurso: 'episodes', titulo: 'Episódios', arquivo: 'pages/episodios.html' },
    { recurso: 'seasons', titulo: 'Temporadas', arquivo: 'pages/temporadas.html' },
    { recurso: 'species', titulo: 'Espécies', arquivo: 'pages/especies.html' },
    { recurso: 'families', titulo: 'Famílias', arquivo: 'pages/familias.html' }
];


window.onload = async function(){

    montarLayout('inicio', '');

    // os atalhos aparecem na hora, porque os links funcionam mesmo sem a contagem
    const lista = document.querySelector('#atalhos');

    lista.innerHTML = '';

    for (let atalho of ATALHOS){

        const li = document.createElement('li');
        li.appendChild(criarAtalho(atalho));

        lista.appendChild(li);
    }

    configurarSetasFaixa();

    mostrarCarregando('Carregando contagens…');

    // dispara as cinco requisições juntas; cada uma é uma Promise
    // a mesma URL e a mesma chave de cache que a página do recurso usa depois (RN02)
    const pedidos = [];

    for (let atalho of ATALHOS){
        pedidos.push(buscarComCache(`${URL_API}/${atalho.recurso}`));
    }

    let houveErro = false;

    for (let i = 0; i < ATALHOS.length; i++){

        // espera cada resposta, na ordem dos atalhos
        const jsonPagina = await pedidos[i];

        const contagem = document.querySelector(`#contagem-${ATALHOS[i].recurso}`);

        // null quando a API não respondeu e a página não estava no cache
        if (jsonPagina === null){
            houveErro = true;
            contagem.textContent = '—';
        }
        else{
            contagem.textContent = jsonPagina.count;

            // o primeiro item da página ilustra o post do recurso, quando ele tem imagem da API
            montarMidiaPost(ATALHOS[i].recurso, jsonPagina.results[0]);

            // as oito temporadas vêm todas nesta resposta; viram a faixa do post, sem requisição nova (RN02)
            if (ATALHOS[i].recurso === 'seasons'){
                montarFaixaTemporadas(jsonPagina.results);
            }
        }
    }

    if (houveErro){
        mostrarErro('Não foi possível carregar todas as contagens. Confira a sua conexão e tente novamente.');
    }
    else{
        esconderCarregando();
    }
};


// atalho compacto: a contagem em cima e o nome do recurso embaixo, com link para a página
function criarAtalho(atalho){

    const link = document.createElement('a');
    link.className = 'atalho';
    link.href = atalho.arquivo;

    // começa com reticências e recebe o count quando a resposta chega
    const contagem = document.createElement('span');
    contagem.className = 'contagem';
    contagem.id = `contagem-${atalho.recurso}`;
    contagem.textContent = '…';

    const titulo = document.createElement('span');
    titulo.className = 'atalho-nome';
    titulo.textContent = atalho.titulo;

    link.appendChild(contagem);
    link.appendChild(titulo);

    return link;
}


// coloca a imagem do primeiro item no <figure id="midia-recurso"> do post
// characters → foto da Elena (post de Espécies), episodes → cena do Pilot
function montarMidiaPost(recurso, item){

    const figura = document.querySelector(`#midia-${recurso}`);

    // espécies e famílias não têm imagem na API, e os posts delas usam fotos fixas no HTML;
    // o post de Temporadas também não tem figura, porque mostra a faixa (montarFaixaTemporadas)
    if (figura === null || item === undefined){
        return;
    }

    let nome = item.name;
    let alt = `Foto de ${item.name}`;
    let formato = 'vertical';

    if (recurso === 'episodes'){
        nome = item.title;
        alt = `Cena do episódio ${item.title}`;
        formato = 'cena';
    }

    // o criarFotoDetalhe do componentes/ficha.js já troca a foto pelas iniciais quando ela falta ou não carrega (D5)
    const foto = criarFotoDetalhe(imagemOriginal(item.image), alt, nome);

    // a foto é em pé ('vertical'); a cena do episódio é deitada ('cena')
    // sem imagem, o que volta são as iniciais, que já têm o tamanho certo no css/paginas/inicio.css
    if (item.image !== null){
        foto.classList.add('post-foto');
        foto.classList.add(formato);
    }

    figura.innerHTML = '';
    figura.appendChild(foto);
}


// a API traz o link da miniatura do TVmaze (.../medium_portrait/0/1494.jpg), que fica borrada nos posts;
// trocando a pasta do tamanho, o link passa a ser o da mesma imagem no tamanho original
function imagemOriginal(imagem){

    if (imagem === null){
        return null;
    }

    return imagem.replace(/medium_(portrait|landscape)/, 'original_untouched');
}


// faixa do post de Temporadas: um pôster por temporada, com o nome, o período e o número de episódios;
// cada pôster leva para a página de Temporadas
function montarFaixaTemporadas(temporadas){

    const faixa = document.querySelector('#faixa-temporadas');

    faixa.innerHTML = '';

    for (let temporada of temporadas){

        const link = document.createElement('a');
        link.className = 'faixa-item';
        link.href = 'pages/temporadas.html';

        // pôster ou, se faltar ou não carregar, as iniciais (D5);
        // alt vazio: o nome da temporada já está escrito no link, e o leitor de tela não o repete
        const poster = criarFotoDetalhe(temporada.image, '', temporada.name);

        const nome = document.createElement('span');
        nome.className = 'faixa-nome';
        nome.textContent = temporada.name;

        // período e episódios em linhas separadas, porque o pôster da faixa é estreito;
        // formatarPeriodoTemporada e textoEpisodiosTemporada são do utils/formatar.js, as mesmas do card de Temporadas,
        // que junta os dois numa linha só ('2009–2010 · 22 episódios')
        const periodo = document.createElement('span');
        periodo.className = 'faixa-dados';
        periodo.textContent = formatarPeriodoTemporada(temporada.premiereDate, temporada.endDate);

        const episodios = document.createElement('span');
        episodios.className = 'faixa-dados';
        episodios.textContent = textoEpisodiosTemporada(temporada.episodeCount);

        link.appendChild(poster);
        link.appendChild(nome);
        link.appendChild(periodo);
        link.appendChild(episodios);

        const li = document.createElement('li');
        li.appendChild(link);

        faixa.appendChild(li);
    }

    atualizarSetasFaixa();
}


// as setas rolam a faixa a largura visível, que é um grupo de 4 temporadas (2 abaixo de 768px);
// o encaixe do CSS (scroll-snap) para no primeiro pôster do grupo; no celular, o dedo já basta
// a rolagem suave vem do CSS (scroll-behavior), que a desliga quando o sistema pede menos movimento
function configurarSetasFaixa(){

    const faixa = document.querySelector('#faixa-temporadas');
    const botAnterior = document.querySelector('#faixa-anterior');
    const botProxima = document.querySelector('#faixa-proxima');

    // seta desligada (aria-disabled) não faz nada
    botAnterior.onclick = function(){
        if (botAnterior.getAttribute('aria-disabled') === 'true'){
            return;
        }
        faixa.scrollBy({ left: -faixa.clientWidth });
    };

    botProxima.onclick = function(){
        if (botProxima.getAttribute('aria-disabled') === 'true'){
            return;
        }
        faixa.scrollBy({ left: faixa.clientWidth });
    };

    // a seta fica desligada quando não há mais para onde rolar daquele lado
    faixa.onscroll = atualizarSetasFaixa;
    window.onresize = atualizarSetasFaixa;
}


// desliga a seta do começo quando a faixa está no início, e a do fim quando chegou ao último pôster;
// a folga de 2px cobre o arredondamento da rolagem em telas com zoom.
// Usa aria-disabled em vez de disabled: um botão disabled perde o foco, e quem usa o teclado
// ficaria sem saber onde está depois de chegar à ponta da faixa
function atualizarSetasFaixa(){

    const faixa = document.querySelector('#faixa-temporadas');

    const noComeco = faixa.scrollLeft <= 2;
    const noFim = faixa.scrollLeft + faixa.clientWidth >= faixa.scrollWidth - 2;

    document.querySelector('#faixa-anterior').setAttribute('aria-disabled', String(noComeco));
    document.querySelector('#faixa-proxima').setAttribute('aria-disabled', String(noFim));
}
