import {describe, it, expect} from 'vitest'
import {mao_vencedora} from '../src/regras/partida.js'

// teste sobre quem vence

describe('mao_vencedora', () =>{
    it('quem ganha as duas primeiras leva a mão', () => {
        expect(mao_vencedora(['carta1', 'carta1'])).toBe('carta1')
    })

    it('uma vitória para cada lado nao decide nada', () =>{
        expect(mao_vencedora(['carta1', 'carta2'])).toBe('indefinido')
    })
})