const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function calcularMDC(a, b) {
    let numeroMenor = Math.min(a, b)

    for(let i = numeroMenor; i > 0; i--) {
        if(a % i === 0 && b % i === 0) {
            return i
        }
    }
}

rl.question('Digite o primeiro número para calcular o MDC: ', (numero1) => {
    rl.question('Digite o segundo número: ', (numero2) => {
        const num1 = parseInt(numero1)
        const num2 = parseInt(numero2)
        const resultado = calcularMDC(num1, num2)
        console.log(`O Máximo Divisor Comum entre ${num1} e ${num2} é: ${resultado}`)

        rl.close()
    })
})
