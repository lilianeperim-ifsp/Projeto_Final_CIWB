// js/componentes/modal.js: o modal do Bootstrap com os detalhes do item, criado uma vez e reaproveitado (RF05).
// Veio do ui.js. Dono: Alexandre (PR A2).


// se o modal está na tela, para guardar o foco só na primeira abertura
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
        // aqui ele abre pelo JavaScript, então quem devolve é o modal.js (o teclado continua no card)
        if (focoAntesDoModal !== null){
            focoAntesDoModal.focus();
            focoAntesDoModal = null;
        }
    });

    document.body.appendChild(modal);

    return modal;
}


// abre o modal com o título e o conteúdo; com o modal já aberto (anterior e próximo), só troca o conteúdo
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

    modalAberto = true;

    bootstrap.Modal.getOrCreateInstance(modal).show();
}
