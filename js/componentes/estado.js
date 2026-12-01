// js/componentes/estado.js: o carregando e o erro no #estado (RF03) e o aviso de erro dentro do modal ou do destaque.
// Veio do ui.js. Dono: Alexandre (PR A2).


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


// aviso de erro no modal ou no destaque, quando uma lista da página (personagens, episódios) não chega
function criarAvisoErro(mensagem){

    const alerta = document.createElement('div');
    alerta.className = 'alert alert-danger mb-0';
    alerta.setAttribute('role', 'alert');
    alerta.textContent = mensagem;

    return alerta;
}
