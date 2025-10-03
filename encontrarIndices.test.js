const encontrarIndices = require('./encontrarIndices')

describe('encontrarIndices', () => {
    it('Deve encontrar o índice do menor e do maior valor em um array padrão', () => {
        const numeros = [50, 10, 80, 20, 90, 30]
        const indices = encontrarIndices(numeros)
        expect(indices.indiceMenor).toBe(1)
        expect(indices.indiceMaior).toBe(4)
    })

    it('Deve lidar com arrays com valores negativos', () => {
        const numeros = [-5, 10, -2, 8]
        const indices = encontrarIndices(numeros)
        expect(indices.indiceMenor).toBe(0)
        expect(indices.indiceMaior).toBe(1)
    })

    it('Deve retornar -1 para um array vazio', () => {
        const indices = encontrarIndices([])
        expect(indices.indiceMenor).toBe(-1)
        expect(indices.indiceMaior).toBe(-1)
    })
})