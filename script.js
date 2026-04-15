let numero = Number(prompt("Insira o número"));

if (isNaN(numero)) {
    alert ("você não digitou um número")
}else{

    if (numero % 2 == 0) {
        alert(`${numero}o número é par`);
    } else {
        alert(`${numero} o número é impar`);
    }
}




