// js/componentes/busca.js: o campo de busca de cada página e a mensagem do resultado (RF06 e RF07). Veio do busca.js.
// Dono: Alexandre (PR A2). Usa o filtrarPorNome do utils/filtro.js.


// o Enter no campo de busca não recarrega a página, nem enquanto a lista carrega nem depois de um erro
// fica fora do configurarBusca, que só roda depois que a lista chega
// o busca.js é carregado no fim do <body>, então o formulário já existe aqui
const formBusca = document.querySelector('#form-busca');

if (formBusca !== null){

    formBusca.onsubmit = function(e){

        // interrompe o comportamento padrão do evento
        e.preventDefault();
    };
}


// liga o campo de busca à lista da página; mostrar é a função que desenha os cards
function configurarBusca(itens, campo, mostrar){

    const campoBusca = document.querySelector('#campo-busca');

    // filtra enquanto a pessoa digita (RF06)
    campoBusca.oninput = function(){

        const filtrados = filtrarPorNome(itens, campoBusca.value, campo);

        mostrar(filtrados);
        atualizarMensagemBusca(filtrados.length, campoBusca.value);
    };

    // se o navegador devolveu um termo ao voltar para a página, a lista já sai filtrada
    if (campoBusca.value.trim() !== ''){
        campoBusca.oninput();
    }
}


// escreve no #mensagem-busca (aria-live), que o leitor de tela anuncia sozinho
function atualizarMensagemBusca(quantidade, termo){

    const mensagem = document.querySelector('#mensagem-busca');
    const termoLimpo = termo.trim();

    if (termoLimpo === ''){
        mensagem.textContent = '';
    }
    else if (quantidade === 0){
        // resultado vazio (RF07)
        mensagem.textContent = `Nenhum resultado para "${termoLimpo}".`;
    }
    else if (quantidade === 1){
        mensagem.textContent = '1 resultado';
    }
    else{
        mensagem.textContent = `${quantidade} resultados`;
    }
}
