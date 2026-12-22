import type { Carta, Valor, Naipe} from './baralho.js'

const ordemValores: Valor[] = ['4', '5', '6', '7', 'Q', 'J', 'K', 'As', '2', '3'] // definir a força dos valores

const ordemNaipes: Naipe[] = ['ouros', 'espadas', 'copas', 'paus'] // definir a força dos naipes

export type vencedora = 'carta1' | 'carta2' | 'empate'

export function eh_manilha(carta: Carta, vira: Carta): boolean{
    const posicaovira = ordemValores.indexOf(vira.valor)
    if (posicaovira === 9){
        if (carta.valor === ordemValores[0])
            return true
        return false
    }
    if( carta.valor === ordemValores[posicaovira + 1])
        return true
    return false
} // verifica se é manilha, minha lógica foi meio burra, tem como deixar melhor no futuro

export function forca_paulista(carta: Carta, vira: Carta): number{
    if (eh_manilha(carta, vira)){
        return 100 + ordemNaipes.indexOf(carta.naipe) // se é manilha eu somo mais 100 e coloco a ordem do naipe
    }   
    return ordemValores.indexOf(carta.valor) // se é carta coloco só a ordem na lista
     
}

export function comparar(carta1: Carta, carta2: Carta, vira: Carta): vencedora { // criei um tipo vencedora que retorna qm ganhou ou se empatou
    const forca1 = forca_paulista(carta1, vira)
    const forca2 = forca_paulista(carta2, vira) // chama as funcoes de força
    if ( forca1 === forca2 )
        return 'empate' // empate
    if (forca1 > forca2)
        return 'carta1' // vitoria da primeira carta
    return 'carta2' // vitoria da segunda carta
}
