// js/paginas/especies.js: página de espécies em formato de blog. Mínimo: Liliane (PR L1). Visual de blog: Liliane.
// em destaque, os personagens com mais de uma espécie (um de cada combinação); na grade, cada espécie com os
// rostos de quem pertence a ela; no modal, a descrição e todos os personagens, com anterior e próximo

// as 9 espécies, guardadas para a busca filtrar sem nova requisição (RN02)
let especies = [];

// os 49 personagens, para os rostos e o modal; null se a API não respondeu
let personagens = null;

// URL → nome da espécie ('https://tvd-api.vercel.app/api/species/2' → 'Vampiro'), para as etiquetas
let especiesPorUrl = {};

// a lista que está na tela (inteira ou filtrada pela busca), para o anterior e o próximo do modal
let listaMostrada = [];


window.onload = async function(){

    montarLayout('especies', '../');

    mostrarCarregando('Carregando espécies…');

    // as 9 espécies vêm numa página só
    const jsonEspecies = await buscarTodos('species');

    // null quando a API não respondeu e a lista não estava no cache
    if (jsonEspecies === null){
        mostrarErro('Não foi possível carregar as espécies. Confira a sua conexão e tente novamente.');
        return;
    }

    especies = jsonEspecies;
    especiesPorUrl = criarMapaDeNomes(especies);

    // depois, os personagens (5 páginas), com as mesmas chaves de cache da página de Personagens (RN02);
    // vêm depois das espécies para o progresso não cobrir uma mensagem de erro
    personagens = await buscarTodos('characters', function(pagina, totalPaginas){
        mostrarCarregando(`Carregando personagens… página ${pagina} de ${totalPaginas}`);
    });

    esconderCarregando();

    // sem os personagens, as espécies aparecem sem os rostos, e o destaque avisa o erro
    if (personagens === null){
        document.querySelector('#destaque').appendChild(criarAvisoErro('Não foi possível carregar os personagens. Confira a sua conexão e tente novamente.'));
    }
    else{
        mostrarCombinacoes();
    }

    mostrarEspecies(especies);
    configurarBusca(especies, 'name', mostrarEspecies);
};


// desenha os cards; a busca chama esta mesma função com a lista filtrada
function mostrarEspecies(lista){

    listaMostrada = lista;

    mostrarLista(lista, montarCardEspecie, abrirDetalhesEspecie);
}


// ['url da espécie 1', 'url da espécie 2'] → ['Humano', 'Vampiro'], na ordem da API
function nomesDasEspecies(urls){

    const nomes = [];

    for (let url of urls){

        if (especiesPorUrl[url] !== undefined){
            nomes.push(especiesPorUrl[url]);
        }
    }

    return nomes;
}


// destaque: um personagem para cada combinação de espécies (o primeiro da API que tem aquela combinação)
// a API não diz em que ordem as espécies vieram, então as etiquetas aparecem lado a lado, sem setas
function mostrarCombinacoes(){

    const destaque = document.querySelector('#destaque');

    destaque.innerHTML = '';

    const comMaisDeUma = [];

    for (let personagem of personagens){

        if (personagem.species.length > 1){
            comMaisDeUma.push(personagem);
        }
    }

    // a combinação vira uma chave em ordem alfabética, para 'Humano, Vampiro' e 'Vampiro, Humano' serem a mesma
    const combinacoesVistas = [];
    const exemplos = [];

    for (let personagem of comMaisDeUma){

        const chave = nomesDasEspecies(personagem.species).sort().join(', ');

        if (!combinacoesVistas.includes(chave)){
            combinacoesVistas.push(chave);
            exemplos.push(personagem);
        }
    }

    const resumo = document.createElement('p');
    resumo.className = 'text-body-secondary';
    resumo.textContent = `${comMaisDeUma.length} personagens têm mais de uma espécie, em ${exemplos.length} combinações diferentes. Aqui está um exemplo de cada uma.`;
    destaque.appendChild(resumo);

    const grade = document.createElement('ul');
    grade.className = 'combinacoes row row-cols-1 row-cols-md-2 g-3 list-unstyled mb-0';

    for (let personagem of exemplos){

        const li = document.createElement('li');
        li.className = 'col';
        li.appendChild(criarItemPersonagem(personagem, nomesDasEspecies(personagem.species)));
        grade.appendChild(li);
    }

    destaque.appendChild(grade);
}


// '24 personagens', ou '1 personagem'
function textoPersonagensEspecie(quantidade){

    if (quantidade === 1){
        return '1 personagem';
    }
    else{
        return `${quantidade} personagens`;
    }
}


// card sem imagem: nome, número de personagens, até 4 rostos e duas linhas da descrição (RF04)
function montarCardEspecie(especie){

    const linhas = [textoPersonagensEspecie(especie.characters.length)];

    if (personagens !== null){
        linhas.push(criarFileiraRostos(filtrarPorUrls(personagens, especie.characters), 4));
    }

    // o trecho é cortado em duas linhas pelo CSS; a descrição inteira fica no modal
    const trecho = document.createElement('span');
    trecho.className = 'trecho';
    trecho.textContent = especie.description;
    linhas.push(trecho);

    return criarCard(especie.name, linhas);
}


// ficha do modal: a descrição em destaque, o número de personagens e a grade com todos eles;
// ao lado de cada nome, as outras espécies do personagem; embaixo, o anterior e o próximo (RF05)
function montarDetalhesEspecie(especie){

    const info = document.createElement('div');
    info.className = 'perfil-info';

    const descricao = document.createElement('p');
    descricao.className = 'perfil-descricao';
    descricao.textContent = especie.description;
    info.appendChild(descricao);

    info.appendChild(criarLinhaDados([['Personagens', especie.characters.length]]));

    // os personagens vêm na carga da página; sem eles, um aviso no lugar da grade
    if (personagens === null){
        info.appendChild(criarAvisoErro('Não foi possível carregar os personagens desta espécie. Confira a sua conexão e tente novamente.'));
    }
    else if (especie.characters.length === 0){

        const vazio = document.createElement('p');
        vazio.className = 'mb-0';
        vazio.textContent = 'Nenhum personagem registrado';
        info.appendChild(vazio);
    }
    else{

        const grade = document.createElement('div');
        grade.className = 'grade-membros';

        for (let personagem of filtrarPorUrls(personagens, especie.characters)){

            // as outras espécies do personagem: a desta ficha já está no título
            const outras = [];

            for (let url of personagem.species){

                if (url !== especie.url && especiesPorUrl[url] !== undefined){
                    outras.push(especiesPorUrl[url]);
                }
            }

            grade.appendChild(criarItemPersonagem(personagem, outras));
        }

        info.appendChild(grade);
    }

    const conteudo = document.createElement('div');
    conteudo.appendChild(info);
    conteudo.appendChild(criarNavegacaoModal(listaMostrada, especie, 'Outras espécies', (e) => e.name, abrirDetalhesEspecie));

    return conteudo;
}


// os personagens já vêm na carga da página, então o modal abre completo, sem o carregando (RF05)
function abrirDetalhesEspecie(especie){

    abrirModal(especie.name, montarDetalhesEspecie(especie));
}
