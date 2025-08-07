function fatorial(num){
    if (num === 0 || num === 1 ){
        return 1;
    }else if (num < 0 ){
        return "Numero invalido:"
    } else {
        let resultado = 1;
        for (let i = num; i >= 1; i--){
            resultado *= i;
        }
        return resultado;
    }
}
console.log(fatorial(5));
