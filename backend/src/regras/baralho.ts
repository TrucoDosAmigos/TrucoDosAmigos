export type Naipe = 'ouros' | 'espadas' | 'copas' | 'paus'
export type Valor = '3'|'2'|'As'|'K'|'J'|'Q'|'7'|'6'|'5'|'4'

export interface Carta {
    naipe: Naipe
    valor: Valor
}
//objeto da carta criado

export interface mao1v1 {
    mao1: Carta[]
    mao2: Carta[]
    vira: Carta
} //objeto da mao do 1 vs 1

export interface mao2v2{
    mao1: Carta[]
    mao2: Carta[]
    mao3: Carta[]
    mao4: Carta[]
    vira: Carta
}

const naipes: Naipe[] = ['ouros','espadas','copas','paus']
const valores: Valor[]= ['3','2','As','K','J','Q','7','6','5','4']
// as listas de valores para rodar no for

export function criar_baralho(): Carta[]{ // permito que a função exista fora do arquivo
    const Baralho: Carta[] = [] 
    for (const naipe of naipes){
        for(const valor of valores)
            Baralho.push({naipe: naipe, valor: valor})
    }
    return Baralho
}
// dois for rodando dentro das listas para criar o baralho todo

export function embaralhar(baralho: Carta[]): Carta[]{
// essa estrutura aqui é o seguinte
// o parametro tem nome barlaho e o tipo é carta e a funcao retorna o tipo carta

const copia = [...baralho] // funcao que copia lista

// para embaralhar 
// 1. for contando de trás para frente
for (let i = copia.length - 1; i > 0; i--) { 

    // 2. sortear um número de 0 até i
    const j = Math.floor(Math.random() * (i + 1))

    // 3. trocar dois itens de lugar
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
}

return copia // copia é o baralho embaralhado
}

export function distribuir_1v1 ( copia: Carta []): mao1v1{

    const mao1 = copia.slice(0,3) // pega uma fatia da lista de 0 a 2(3 cartas)
    const mao2= copia.slice(3,6) // pega de 3 a 5
    const vira = copia[6] // a 7 carta é o vira

    return { mao1: mao1, mao2: mao2, vira: vira}
}

export function distribuir_2v2( copia: Carta []): mao2v2{
    const mao1 = copia.slice(0,3) // pega uma fatia da lista de 0 a 2(3 cartas)
    const mao2= copia.slice(3,6) // pega de 3 a 5
    const mao3 = copia.slice(6,9) // pega uma fatia da lista de 0 a 2(3 cartas)
    const mao4= copia.slice(9,12) // pega de 3 a 5
    const vira = copia[12] // a 7 carta é o vira

    return { mao1: mao1, mao2: mao2, mao3: mao3, mao4: mao4, vira: vira}
}
