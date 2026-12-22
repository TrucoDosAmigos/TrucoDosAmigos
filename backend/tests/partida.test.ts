import {describe, it, expect} from 'vitest'
import {mao_vencedora, proximo_numero, Partida} from '../src/regras/partida.js'

// teste sobre quem vence

describe('mao_vencedora', () =>{
    it('quem ganha as duas primeiras leva a mão', () => {
        expect(mao_vencedora(['carta1', 'carta1'])).toBe('carta1')
    })

    it('uma vitória para cada lado nao decide nada', () =>{
        expect(mao_vencedora(['carta1', 'carta2'])).toBe('indefinido')
    })
    
})

// sequencia das apostas do truco
describe('proximo_numero', () => {
    it('sobe na ordem 1, 3, 6, 9, 12', () => {
        expect(proximo_numero(1)).toBe(3)
        expect(proximo_numero(3)).toBe(6)
        expect(proximo_numero(6)).toBe(9)
        expect(proximo_numero(9)).toBe(12)
    })

    it('nao passa de 12', () => {
        expect(proximo_numero(12)).toBe(12)
    })
})

// placar e fim de jogo (os pontos sao privados, entao conferimos pelo terminou)
describe('Partida', () => {
    it('comeca sem ter terminado', () => {
        const partida = new Partida()
        expect(partida.terminou()).toBe(false)
    })

    it('termina quando um lado chega a 12', () => {
        const partida = new Partida()
        partida.marcar_ponto('carta1', 11)
        expect(partida.terminou()).toBe(false)

        partida.marcar_ponto('carta1', 1)
        expect(partida.terminou()).toBe(true)
    })

    it('os pontos de um lado nao somam com os do outro', () => {
        const partida = new Partida()
        partida.marcar_ponto('carta1', 6)
        partida.marcar_ponto('carta2', 6)
        expect(partida.terminou()).toBe(false)
    })

    it('mao empatada ou sem vencedor nao da ponto', () => {
        const partida = new Partida()
        partida.jogar_mao(['empate', 'empate', 'empate'], 12)
        partida.jogar_mao(['carta1', 'carta2'], 12)
        expect(partida.terminou()).toBe(false)
    })

    it('jogar_mao marca o valor da mao para quem venceu', () => {
        const partida = new Partida()
        partida.jogar_mao(['carta2', 'carta2'], 12)
        expect(partida.terminou()).toBe(true)
    })
})
