import {vencedora, comparar} from "./forca.js"
import { Carta, Naipe, Valor, criar_baralho, distribuir_1v1, embaralhar, mao1v1} from "./baralho.js"
import { escolher_carta } from "../bot/escolher_carta.js"
import {pedir_truco, responder_truco } from "../bot/truco.js"

export type jogadores_1v1 = 'jogador1' | 'jogador2'

// funcao define o proximo valor da partida caso de truco, seis, 9 e 12
export function proximo_numero(valores:number):number{ 
    if (valores === 12) return 12
    const valores_truco = [1, 3 , 6, 9, 12]
    const indice = valores_truco.indexOf(valores)
    return valores_truco[indice+1]
}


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
    private mao1: Carta[] = []
    private mao2: Carta[] = []
    private vira!: Carta // nao tem carta vazia
    private rodadas: vencedora[] = []
    private valor = 1
    private vez!: jogadores_1v1 // nao tem jogadores vazio



    // funcao que marca os pontos
    marcar_ponto(vencedor: vencedora, valor: number){
        if(vencedor === 'carta1')
            this.pontos1 += valor
        if(vencedor ==='carta2')
            this.pontos2 += valor
    }
    // verifica quem venceu a mao e chama marcar os pontos pra quem venceu
    jogar_mao(rodadas: vencedora[], valor: number){
        const resultado = mao_vencedora(rodadas)
        if(resultado!='indefinido'){
            this.marcar_ponto(resultado, valor)
        }
    }

    iniciar_mao1v1(){ // funcao que determina como inicia uma mao
        const {mao1,mao2,vira} = distribuir_1v1(embaralhar(criar_baralho()))
        this.mao1 = mao1 // determina as maos
        this.mao2 = mao2
        this.vira = vira
        this.valor = 1
        this.vez = 'jogador1'
        this.rodadas = [] // nenhuma rodada foi jogada ne
    }

    jogar_carta(indice:number){ // para jogar a carta escolhida e mudar a vez logo em seguida
        if(this.vez === "jogador1"){
            const carta1: Carta[] = this.mao1.splice(indice,1)
            this.vez = 'jogador2'
        }
        else{
            const carta2: Carta[] = this.mao2.splice(indice,1)
            this.vez = "jogador1"
        }
    }

    // é pra verificar se a partida ja acabou, acaba quando alguem alcançar 12 pontos
    terminou(): boolean{
        if(this.pontos1>=12 || this.pontos2>=12){
            return true
        }
        return false
    }

}

// algoritmo da partida 1v1

export function partida_completa1v1(): Partida{
    const partida = new Partida()
    while(!partida.terminou()){
        const {mao1, mao2, vira} = distribuir_1v1(embaralhar(criar_baralho())) 
        // cria o baralho, embaralha e ja distribui para o 1v1

        const rodadas: vencedora[] = [] // cria uma lista vazia para ver qm venceu a mao
        let valor: number = 1
        let correu = false

// agora da pra aumentar um truco e ele primeiro aleatorizou quem pediu mas depois alternou qm pede 6, 9 e 12, 
        if(pedir_truco()){
            let quem_pede: vencedora = Math.floor(Math.random() *2) === 0? 'carta1' : "carta2"
            let pedindo = true 

            while(pedindo){ 

              const resposta = responder_truco()
              const pedido = proximo_numero(valor)

              if(resposta === 'aumentar' && pedido < 12){
                valor = pedido
                quem_pede = quem_pede === 'carta1' ? "carta2":"carta1"
              }  
              if(resposta === 'correr'){
                partida.marcar_ponto(quem_pede,valor)
                correu = true
                break
              }
              if(resposta === 'aceitar'){
                pedindo = false
                valor = pedido
              }
            }
        }

        if(correu) continue // se correr ele atribui ponto pra quem pediu

        while(mao_vencedora(rodadas) === 'indefinido'){ // enquanto n venceu continua
            const escolha1 = escolher_carta(mao1, vira)
            const escolha2 = escolher_carta(mao2, vira)
            const [carta1] = mao1.splice(escolha1,1) // splice literalmente tira da lista
            const[carta2] = mao2.splice(escolha2,1)// 0 é o ponto de partida e 1 é a quantidade
            // tem que colocar esse colchete em carta2 pq ele retorna a lista, assim carta2 = ao primeiro item da lista

            rodadas.push(comparar(carta1,carta2,vira)) // é o append do ts
        }
        partida.jogar_mao(rodadas, valor) // atribui o ponto
       
    }
    return partida
}