export function pedir_truco(): boolean{
    if (Math.random()<0.2){
        return true
    }
    return false
}

export function aceitar_truco(): boolean{
    if(Math.random()>0.3){
        return true
    }
    return false
}