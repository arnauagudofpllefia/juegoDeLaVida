const univers = document.querySelector("#divGeneral");
const matriz = []

dibuixaUnivers(50, 35)
renderMatriz(50, 35)
console.log(contarVecinos(matriz, 0, 0))

function dibuixaUnivers(numColumnes, numFiles) {

    for (let fila = 0; fila < numFiles; fila++) {
        matriz[fila] = []

        for (let col = 0; col < numColumnes; col++) {
            matriz[fila][col] = aleatorio()
        }

    }
    console.log(matriz)
}

function renderMatriz(numColumnes, numFiles) {
    let divMatriz = " "
    for (let fila = 0; fila < numFiles; fila++) {
        divMatriz += `<div class="fila">`

        for (let col = 0; col < numColumnes; col++) {
            const clase = matriz[fila][col] ? 'viva' : 'morta'
            divMatriz += `<div class="celula ${clase}"></div>`
        }
        divMatriz += `</div>`
    }
    univers.innerHTML = divMatriz
}

function aleatorio() {

    const valor = Math.floor(Math.random() * 2)
    return Boolean(valor)


}

let t = 0
let f = 0


for (let i = 0; i < 10000; i++) {
    aleatorio() ? t++ : f++
}
console.log("True: " + t + " False: " + f)


function contarVecinos(matriz, x, y) {
    let contador = 0;

    for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
            
            if (!(i === 0 && j === 0)) {
                let fila = x + i
                let col = y + j

                
                if (fila >= 0 && fila < matriz.length && col >= 0 && col < matriz[0].length) {
                    if (matriz[fila][col]){
                        contador++
                    } 
                }
            }
        }
    }

    return contador
}

function evolucionarCelula(matriz, x, y) {

    const vecinosVivos = contarVecinos(matriz, x, y)

    const viva = matriz[x][y]

    if (viva) {

        if (vecinosVivos < 2) return false    
        if (vecinosVivos === 2 || vecinosVivos === 3) return true;  
        if (vecinosVivos > 3) return false   
    } else {
       
        if (vecinosVivos === 3) return true
    }

    return false
}

function crearMatriuEvolucionada(matriuActual) {
    
    const nuevaMatriz = []

    for (let fila = 0; fila < matriuActual.length; fila++) {
        nuevaMatriz[fila] = []

        for (let col = 0; col < matriuActual[fila].length; col++) {
            
            nuevaMatriz[fila][col] = evolucionarCelula(matriuActual, fila, col)
        }
    }

    return nuevaMatriz;
}

function copiarMatriu(matriuOrigen, matriuDestino) {
    for (let fila = 0; fila < matriuOrigen.length; fila++) {
        for (let col = 0; col < matriuOrigen[fila].length; col++) {
            matriuDestino[fila][col] = matriuOrigen[fila][col]
        }
    }
}


dibuixaUnivers(50, 35)
let matrizActual = matriz
renderMatriz(matrizActual[0].length, matrizActual.length)

setInterval(function() {
    const nuevaMatriz = crearMatriuEvolucionada(matrizActual)
    copiarMatriu(nuevaMatriz, matrizActual)
    renderMatriz(matrizActual[0].length, matrizActual.length)
}, 400)