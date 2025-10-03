function calcularMDC(a, b) {
    let numeroMenor = Math.min(a, b)

    for(let i = numeroMenor; i > 0; i--) {
        if(a % i === 0 && b % i === 0) {
            return i
        }
    }
}

module.exports = calcularMDC