import { describe, it, expect } from 'vitest'
import { comparar } from '../src/regras/forca.js'
import type { Carta } from '../src/regras/baralho.js'

describe('comparar', () => {
    const vira: Carta = { naipe: 'ouros', valor: '5' }   // a manilha é o 6

    it('manilha ganha do 3', () => {
        const seis: Carta = { naipe: 'ouros', valor: '6' }
        const tres: Carta = { naipe: 'paus', valor: '3' }

        expect(comparar(seis, tres, vira)).toBe('carta1')
    })

    it('entre manilhas, paus ganha de copas', () => {
        const paus: Carta = { naipe: 'paus', valor: '6' }
        const copas: Carta = { naipe: 'copas', valor: '6' }

        expect(comparar(paus, copas, vira)).toBe('carta1')
    })

    it('mesmo valor sem manilha da empate', () => {
        const tresOuros: Carta = { naipe: 'ouros', valor: '3' }
        const tresPaus: Carta = { naipe: 'paus', valor: '3' }

        expect(comparar(tresOuros, tresPaus, vira)).toBe('empate')
    })

    it('com a vira 3, o 4 é manilha e ganha do 3', () => {
        const vira3: Carta = { naipe: 'ouros', valor: '3' }
        const quatro: Carta = { naipe: 'ouros', valor: '4' }
        const tres: Carta = { naipe: 'paus', valor: '3' }

        expect(comparar(quatro, tres, vira3)).toBe('carta1')
    })

    it('a carta mais forte na segunda posicao ganha', () => {
        const quatro: Carta = { naipe: 'paus', valor: '4' }
        const tres: Carta = { naipe: 'ouros', valor: '3' }

        expect(comparar(quatro, tres, vira)).toBe('carta2')
    })
})