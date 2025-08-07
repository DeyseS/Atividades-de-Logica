function calcularTotalDespesas(produtos){
    let total = 0;
    for (const produto of produtos){
        total += produto.preço;
    }
    return total;
}
console.log(calcularTotalDespesas(produtos));
