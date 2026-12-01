// js/ui.js: lista, card, modal, carregando, erro e formatação, usados por todas as páginas (RF04 e RF05). Dono: Alexandre (PR A2).
// dentro do <button> dos cards só entram <span>, porque o HTML não permite <div> nem títulos dentro de botão


// ---------- carregando e erro (no #estado) ----------

// spinner do Bootstrap com o texto ao lado; role="status" faz o leitor de tela anunciar
function criarSpinner(texto){

    const caixa = document.createElement('div');
    caixa.className = 'd-flex align-items-center gap-2 my-3 carregando';
    caixa.setAttribute('role', 'status');

    const spinner = document.createElement('span');
    spinner.className = 'spinner-border spinner-border-sm';
    spinner.setAttribute('aria-hidden', 'true');

    const p = document.createElement('span');
    p.textContent = texto;

    caixa.appendChild(spinner);
    caixa.appendChild(p);

    return caixa;
}


function mostrarCarregando(texto){

    const estado = document.querySelector('#estado');

    estado.innerHTML = '';
    estado.appendChild(criarSpinner(texto));
}


function esconderCarregando(){

    const estado = document.querySelector('#estado');

    estado.innerHTML = '';
}


// aviso de erro com o botão que recarrega a página (RF03, quando a API falha)
function mostrarErro(mensagem){

    const estado = document.querySelector('#estado');

    estado.innerHTML = '';

    const alerta = document.createElement('div');
    alerta.className = 'alert alert-danger d-flex flex-wrap align-items-center gap-3';
    alerta.setAttribute('role', 'alert');

    const p = document.createElement('p');
    p.className = 'mb-0';
    p.textContent = mensagem;

    const botTentar = document.createElement('button');
    botTentar.type = 'button';
    botTentar.className = 'btn btn-outline-danger btn-sm';
    botTentar.textContent = 'Tentar novamente';

    botTentar.onclick = function(){
        location.reload();
    };

    alerta.appendChild(p);
    alerta.appendChild(botTentar);

    estado.appendChild(alerta);
}


// ---------- lista e card (RF04) ----------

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


// iniciais do nome no lugar da foto: 'Elijah Mikaelson' → 'EM', 'Silas' → 'S' (D5)
function criarIniciais(nome){

    const palavras = [];

    for (let palavra of nome.split(' ')){

        if (palavra !== ''){
            palavras.push(palavra);
        }
    }

    let iniciais = palavras[0].charAt(0);

    if (palavras.length > 1){
        iniciais = iniciais + palavras[palavras.length - 1].charAt(0);
    }

    const caixa = document.createElement('span');
    caixa.className = 'iniciais';
    caixa.setAttribute('role', 'img');
    caixa.setAttribute('aria-label', `Sem foto de ${nome}`);
    caixa.textContent = iniciais.toUpperCase();

    return caixa;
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


// ---------- modal de detalhes (RF05) ----------

// conta as aberturas, para um preenchimento atrasado não cair no modal de outro item
let aberturaModal = 0;
let modalAberto = false;

// o card que abriu o modal, para devolver o foco a ele quando o modal fechar
let focoAntesDoModal = null;


// cria o modal uma vez só, no fim do <body>
function criarModal(){

    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'modal-detalhes';
    modal.tabIndex = -1;
    modal.setAttribute('aria-labelledby', 'modal-titulo');
    modal.setAttribute('aria-hidden', 'true');

    const dialogo = document.createElement('div');
    dialogo.className = 'modal-dialog modal-lg modal-dialog-scrollable';

    const conteudo = document.createElement('div');
    conteudo.className = 'modal-content';

    const cabecalho = document.createElement('div');
    cabecalho.className = 'modal-header';

    const titulo = document.createElement('h2');
    titulo.className = 'modal-title h4';
    titulo.id = 'modal-titulo';

    const botFechar = document.createElement('button');
    botFechar.type = 'button';
    botFechar.className = 'btn-close';
    botFechar.setAttribute('data-bs-dismiss', 'modal');
    botFechar.setAttribute('aria-label', 'Fechar');

    cabecalho.appendChild(titulo);
    cabecalho.appendChild(botFechar);

    const corpo = document.createElement('div');
    corpo.className = 'modal-body';
    corpo.id = 'modal-corpo';

    conteudo.appendChild(cabecalho);
    conteudo.appendChild(corpo);
    dialogo.appendChild(conteudo);
    modal.appendChild(dialogo);

    // o Bootstrap avisa quando o modal termina de fechar (Esc, X ou clique fora)
    modal.addEventListener('hidden.bs.modal', function(){

        modalAberto = false;

        // o Bootstrap só devolve o foco quando o modal abre por data-bs-toggle;
        // aqui ele abre pelo JavaScript, então quem devolve é o ui.js (o teclado continua no card)
        if (focoAntesDoModal !== null){
            focoAntesDoModal.focus();
            focoAntesDoModal = null;
        }
    });

    document.body.appendChild(modal);

    return modal;
}


// abre o modal com o título e o conteúdo; com o modal já aberto, só troca o conteúdo
// devolve o número da abertura, usado no preencherModal
function abrirModal(titulo, conteudo){

    let modal = document.querySelector('#modal-detalhes');

    if (modal === null){
        modal = criarModal();
    }

    document.querySelector('#modal-titulo').textContent = titulo;

    const corpo = document.querySelector('#modal-corpo');
    corpo.innerHTML = '';
    corpo.appendChild(conteudo);

    // guarda o card só na primeira abertura; com o modal já aberto, o foco está dentro dele
    if (!modalAberto){
        focoAntesDoModal = document.activeElement;
    }

    aberturaModal++;
    modalAberto = true;

    bootstrap.Modal.getOrCreateInstance(modal).show();

    return aberturaModal;
}


// troca o conteúdo depois que os nomes relacionados chegam
// se a pessoa fechou o modal ou abriu outro item enquanto carregava, não faz nada
function preencherModal(abertura, conteudo){

    if (!modalAberto || abertura !== aberturaModal){
        return;
    }

    const corpo = document.querySelector('#modal-corpo');
    corpo.innerHTML = '';
    corpo.appendChild(conteudo);
}


// aviso de erro dentro do modal, quando os nomes relacionados não chegam
function criarAvisoErro(mensagem){

    const alerta = document.createElement('div');
    alerta.className = 'alert alert-danger mb-0';
    alerta.setAttribute('role', 'alert');
    alerta.textContent = mensagem;

    return alerta;
}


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


// pares [rótulo, valor] em duas colunas; o valor pode ser um elemento, um texto ou um número
function criarListaDetalhes(pares){

    const dl = document.createElement('dl');
    dl.className = 'row mb-0';

    for (let [rotulo, valor] of pares){

        const dt = document.createElement('dt');
        dt.className = 'col-sm-4';
        dt.textContent = rotulo;

        const dd = document.createElement('dd');
        dd.className = 'col-sm-8';

        // só elemento entra com appendChild; número (como o episodeCount) e texto entram como texto
        if (valor instanceof Node){
            dd.appendChild(valor);
        }
        else{
            dd.textContent = valor;
        }

        dl.appendChild(dt);
        dl.appendChild(dd);
    }

    return dl;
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


// ---------- ficha do modal (Personagens e Episódios) ----------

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


// rodapé do modal com o item anterior e o próximo da lista
// textoDoItem diz o nome que aparece no botão; abrirItem abre o modal do item escolhido
function criarNavegacaoModal(lista, item, rotulo, textoDoItem, abrirItem){

    const posicao = lista.indexOf(item);

    const nav = document.createElement('nav');
    nav.className = 'perfil-navegar';
    nav.setAttribute('aria-label', rotulo);

    // no primeiro da lista não há anterior, e no último não há próximo
    if (posicao > 0){
        nav.appendChild(criarBotaoNavegarModal(lista[posicao - 1], 'anterior', textoDoItem, abrirItem));
    }

    if (posicao !== -1 && posicao < lista.length - 1){
        nav.appendChild(criarBotaoNavegarModal(lista[posicao + 1], 'proximo', textoDoItem, abrirItem));
    }

    return nav;
}


// botão do rodapé: 'Anterior' + '← Elena Gilbert' ou 'Próximo' + 'Damon Salvatore →'
function criarBotaoNavegarModal(alvo, direcao, textoDoItem, abrirItem){

    const nomeAlvo = textoDoItem(alvo);

    let rotulo = 'Anterior';
    let nome = `← ${nomeAlvo}`;

    if (direcao === 'proximo'){
        rotulo = 'Próximo';
        nome = `${nomeAlvo} →`;
    }

    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = `perfil-${direcao}`;
    botao.setAttribute('aria-label', `${rotulo}: ${nomeAlvo}`);

    const spanRotulo = document.createElement('span');
    spanRotulo.className = 'perfil-rotulo';
    spanRotulo.textContent = rotulo;

    const spanNome = document.createElement('span');
    spanNome.className = 'perfil-nome';
    spanNome.textContent = nome;

    botao.appendChild(spanRotulo);
    botao.appendChild(spanNome);

    botao.onclick = function(){

        // com o modal aberto, o abrirModal só troca o título e o conteúdo
        abrirItem(alvo);

        // o botão clicado sumiu com o conteúdo antigo; o foco vai para o botão da mesma direção,
        // para quem usa o teclado continuar navegando
        const novoBotao = document.querySelector(`#modal-corpo .perfil-${direcao}`);

        if (novoBotao !== null){
            novoBotao.focus();
        }
    };

    return botao;
}


// ---------- personagens nas fichas (Personagens, Espécies e Famílias) ----------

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
// é a busca do buscarRelacionados, para quando a lista inteira já está na memória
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


// ---------- formatação ----------

// 4.91 → '4,91 milhões'; o replace troca o ponto decimal pela vírgula
function formatarAudiencia(milhoes){

    return `${String(milhoes).replace('.', ',')} milhões`;
}


// '2009-09-10' → '10/09/2009' só com split, sem new Date('2009-09-10'),
// que lê o texto como UTC e, no fuso do Brasil, mostraria 09/09
function formatarData(dataIso){

    if (!dataIso){
        return 'Não informado';
    }

    const [ano, mes, dia] = dataIso.split('-');

    return `${dia}/${mes}/${ano}`;
}
