// js/componentes/layout.js: monta o menu e o rodapé em todas as páginas (RF01 e RF02). Dona: Liliane (PR L1).
// O menu está no menu.js e o rodapé no rodape.js.


const NOME_SITE = 'Diários de Mystic Falls';


// monta o menu e o rodapé; raiz é '' no index.html e '../' nas páginas de pages/
function montarLayout(paginaAtual, raiz){

    montarMenu(paginaAtual, raiz);
    montarRodape();
}
