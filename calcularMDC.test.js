const calcularMDC = require('./calcularMDC')

describe('calcularMDC', () => {
    it('Deve calcular o MDC corretamente para 12 e 18', () => {
        expect(calcularMDC(12, 18)).toBe(6)
    })

    it('Deve calcular o MDC corretamente para 48 e 18', () => {
        expect(calcularMDC(48, 18)).toBe(6)
    })

    it('Deve calcular o MDC corretamente para 100 e 75', () => {
        expect(calcularMDC(100, 75)).toBe(25)
    })

    it('Deve retornar o próprio número quando o MDC é ele mesmo', () => {
        expect(calcularMDC(10, 20)).toBe(10)
    })
})