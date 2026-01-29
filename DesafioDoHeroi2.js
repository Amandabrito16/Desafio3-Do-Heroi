function calcularRankeadas(vitorias, derrotas) {
    let saldo = vitorias - derrotas
    let nivel = ''

    if (vitorias <= 10) {
        nivel = 'Ferro'
    } else if (vitorias <= 20) {
        nivel = 'Bronze'
    } else if (vitorias <= 50) {
        nivel = 'Prata'
    } else if (vitorias <= 80) {
        nivel = 'Ouro'
    } else if (vitorias <= 90) {
        nivel = 'Diamante'
    } else if (vitorias <= 100) {
        nivel = 'Lendário'
    } else {
        nivel = 'Imortal'
    }

    return 'O Herói tem de saldo ' + saldo + ' e está no nível ' + nivel
}

let vitorias = 25
let derrotas = 10

console.log(calcularRankeadas(vitorias, derrotas))
