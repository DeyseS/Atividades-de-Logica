function tudoPar (arr){
    const resultado = [];
    for (let i = 0; i < arr.length; i++){
        if (arr[i] % 2 === 0 && i % 2 === 0){
            resultado.push(arr[i]);
        }
    }
    return resultado;
}
console.log(tudoPar ([11, 19, 22, 45]));
