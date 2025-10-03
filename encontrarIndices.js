function encontrarIndices(arr) {
    if(arr.length === 0) {
        return {
            indiceMenor: -1,
            indiceMaior: -1
        }
    }

    let indiceMenor = 0
    let indiceMaior = 0
    
    for(let i = 1; i < arr.length; i++) {
        if(arr[i] < arr[indiceMenor]) {
            indiceMenor = i
        }
        if(arr[i] > arr[indiceMaior]) {
            indiceMaior = i
        }
    }

    return {
        indiceMenor,
        indiceMaior
    }
}

const numeros = [50, 10, 80, 20, 90, 30]
const indices = encontrarIndices(numeros)
console.log(indices)