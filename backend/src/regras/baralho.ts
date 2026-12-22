type Naipe = 'ouros' | 'espadas' | 'copas' | 'paus'
type Valor = '3'|'2'|'As'|'K'|'J'|'Q'|'7'|'6'|'5'|'4'

export interface Carta {
    naipe: Naipe
    valor: Valor
}
//padrao da carta criado


const naipes: Naipe[] = ['ouros','espadas','copas','paus']
const valores: Valor[]= ['3','2','As','K','J','Q','7','6','5','4']
// as listas de valores para rodar no for

export function criar_baralho(): Carta[]{
    const Baralho: Carta[] = [] 
    for (const naipe of naipes){
        for(const valor of valores)
            Baralho.push({naipe: naipe, valor: valor})
    }
    return Baralho
}
// dois for rodando dentro das listas para criar o baralho todo