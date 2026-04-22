let valor =Number (prompt("Escreva um valor da compra"));
let compra =valor * 0.02
let final =valor - desconto

if (isNaN(valor)){
    alert (`Você não digitou um número`);
}else {
     if (valor>=150){
        alert (`o valor com desconto de 2% é ${compra}`);
     }else {
        alert (`o valor da compra é ${final}`);
   }

}
