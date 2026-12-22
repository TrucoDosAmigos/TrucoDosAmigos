import { Carta } from "../regras/baralho.js"

// funcao que determina a escolha da carta do jogaodr ( hoje ela esta aleatoria)
export function escolher_carta(mao1: Carta[], vira: Carta): number{
    return Math.floor(Math.random() * mao1.length) // Math.random gera numeros entre 0-1
}
