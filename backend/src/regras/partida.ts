import {vencedora } from "./forca.js"
import { Carta, Naipe, Valor, criar_baralho, distribuir_1v1, embaralhar, mao1v1} from "./baralho.js"

// codigo que define a logica de quem vence a mao
export function mao_vencedora(rodadas: vencedora[]): vencedora | 'indefinido'{ // define o vencedor da rodada
    if(rodadas.length <2){
        return 'indefinido'
    } // rodada nao acabou ainda

    if(rodadas[0] === rodadas[1] && rodadas[0] != 'empate') // ganhou as duas primeiras
        return rodadas[1]
    if (rodadas[2] === rodadas[1] && rodadas[2] != 'empate' ||rodadas[2] === rodadas[0] && rodadas[2] != 'empate' ) // ganhou as duas ultimas ou a primeira e a ultima
        return rodadas[2]
    if (rodadas[2] !=rodadas[1] && rodadas[0] != 'empate' && rodadas[1] != 'empate' && rodadas[2] === 'empate') // empatou a terceira, entao a primeira é desempate
        return rodadas[0]
    if (rodadas[0] != 'empate' && rodadas[1] === 'empate')
        return rodadas[0]
    if(rodadas[0] === 'empate'){ // empatou a primeira, vencedor é qm leva a segunda
        if(rodadas[1]!= 'empate'){
            return rodadas[1]
        }
        if(rodadas.length === 2){
            return 'indefinido'
        }
        return rodadas[2]
    }
    return 'indefinido'
    
}
//classe da partida, aplica ponto a cada vez que chamar mao vencedora e so termina quando chegar no 20
export class Partida{
    private pontos1 = 0
    private pontos2 = 0 

    marcar_ponto(vencedor: vencedora){
        if(vencedor === 'carta1')
            this.pontos1 +=1
        if(vencedor ==='carta2')
            this.pontos2 +=1
    }

    jogar_mao(rodadas: vencedora[]){
        const resultado = mao_vencedora(rodadas)
        if(resultado!='indefinido'){
            this.marcar_ponto(resultado)
        }
    }

    terminou(): boolean{
        if(this.pontos1>=12 || this.pontos2>=12){
            return true
        }
        return false
    }

}

// algoritmo da partida

export function partida_completa(){
    const partida = new Partida()
    while(!partida.terminou()){
        const {mao1, mao2, vira} = distribuir_1v1(embaralhar(criar_baralho()))
    
    // terminar a logica da partida perae
       
    }
}