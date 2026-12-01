// js/utils/formatar.js: datas, audiência e textos de temporada no formato brasileiro. Veio do ui.js (Alexandre e Liliane).
// funções puras: recebem os dados da API e devolvem texto, sem mexer na página


// 4.91 → '4,91 milhões' e 1.4 → '1,4 milhão'; o replace troca o ponto decimal pela vírgula
// abaixo de 2, o certo é 'milhão', no singular
function formatarAudiencia(milhoes){

    let unidade = 'milhões';

    if (milhoes < 2){
        unidade = 'milhão';
    }

    return `${String(milhoes).replace('.', ',')} ${unidade}`;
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


// '2009-09-10' e '2010-05-13' → '2009–2010'; se começa e termina no mesmo ano, só '2009'
// usado no card de Temporadas e na faixa de temporadas da inicial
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
