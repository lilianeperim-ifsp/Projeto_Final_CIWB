// js/componentes/iniciais.js: as iniciais do nome no lugar da foto, no card, no modal e nos rostos (D5).
// Veio do ui.js. Dono: Alexandre (PR A2).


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
