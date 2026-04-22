let altura = Number (prompt("Digite a sua sen altura:"));

if (isNaN(altura)) {
    alert("Valor inválido,por favor digite um numero válido.")
} else {
    if (altura <=1.40) {
        alert("Você pode entrar no brinquedo")
    } else {
        alert("Você não pode entrar no brinquedo")
    }
}