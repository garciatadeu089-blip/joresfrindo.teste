function calcularPedido() {
    let nome = document.getElementById("nome").value;
    let rosca = parseInt(document.getElementById("rosca").value);
    let preco = 2.50;
    let subtotal = (rosca +roscacobertura)*preco;
    let taxa = (subtotal * 10)/100;
    let total = subtotal + taxa;

    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("taxa").innerText = taxa.toFixed(2);
    document.getElementById("total").innerText = total.toFixed(2);
}