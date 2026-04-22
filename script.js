let senha = prompt("Digite a senha:");
let tentativa = prompt("Digite a senha novamente para confirmar:");

if (senha === tentativa) {
    alert(" Acesso permitido.");
} else {
    alert(" Acesso negado.");
}