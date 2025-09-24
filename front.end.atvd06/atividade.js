function calcularTotal(precoUnitario, quantidade) {
    return precoUnitario * quantidade;
}

function aplicarDesconto(valorTotal) {
    if (valorTotal > 100) {
        return valorTotal * 0.9;
    } else {
        return valorTotal;
    }
}

function mostrarResultado() {
    let preco = parseFloat(document.getElementById("preco").value);
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let total = calcularTotal(preco, quantidade);
    let totalComDesconto = aplicarDesconto(total);
    document.getElementById("resultado").textContent = "Total: R$ " + totalComDesconto.toFixed(2);
}
