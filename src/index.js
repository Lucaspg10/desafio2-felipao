//Crie uma função que recebe como parâmetro a quantidade de vitórias e derrotas de um jogador,
//depois disso retorne o resultado para uma variável, o saldo de Rankeadas 
// deve ser feito através do calculo (vitórias - derrotas)

function calcularSaldoRankeadas(vitorias = 0, derrotas = 0){
    return vitorias - derrotas
}

function determinarNivel(saldo){
    if(saldo <= 10) return "Ferro"
    if(saldo <= 20) return "Bronze"
    if(saldo <= 50) return "Prata"
    if(saldo <= 80) return "Ouro"
    if(saldo <= 90) return "Diamante"
    if(saldo <= 100) return "Lendário"
    return "Imortal"
}

let meuSaldo = calcularSaldoRankeadas(100, 2)
let meuNivel = determinarNivel(meuSaldo)

console.log(`O Herói tem de saldo de ${meuSaldo} e está no nível ${meuNivel}`)