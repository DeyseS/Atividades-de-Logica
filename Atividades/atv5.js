function repetirEmelento(elemento, vezes){
    const arrayRepetido = [];
    for (let i = 0; i< vezes; i++){
        arrayRepetido.push (elemento);
    }
    return arrayRepetido;
}
console.log(repetirEmelento("code", 3)); 
