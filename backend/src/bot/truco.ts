export type Resposta = 'aceitar' | 'correr' | 'aumentar'

export function pedir_truco(): boolean{ // algoritmo pra aleatorizar a pedida do truco
    if (Math.random()<0.2){
        return true
    }
    return false
}

//export function aceitar_truco(): boolean{ // algoritmo para aleatorizar se aceita ou nao truco
//  if(Math.random()>0.3){
//        return true
//    }
//    return false
//}

export function responder_truco(): Resposta{ // algoritmo que agora adiciona para aumentar, mas ainda é aleatorio   
    if(Math.random()>0.3){
        if (Math.random()>0.7)
            return "aumentar"
        return "aceitar"
    }
    return "correr"
}