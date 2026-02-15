let n1, n2, n3, n4, calculo;
let p1, p2;
let resultado;
n1 = 1;
n2 = 2;
n3 = 3;
n4 = 4;
calculo = prompt("Qual operação deseja realizar? 1 - Soma, 2 - Subtração, 3 - Multiplicação, 4 - Divisão: ");
if (calculo == 1) {
    p1 = Number(prompt("Digite o primeiro número: "));
    p2 = Number(prompt("Digite o segundo número: "));
    resultado = (p1 + p2);
    console.log("a soma e:", resultado)
} else if (calculo == 2) {
    p1 = Number(prompt("Digite o primeiro número: "));
    p2 = Number(prompt("Digite o segundo número: "));
    resultado = (p1 - p2);
    console.log("a subtração e:", resultado)
} else if (calculo == 3) {
    p1 = Number(prompt("Digite o primeiro número: "));
    p2 = Number(prompt("Digite o segundo número: "));
    resultado = (p1 * p2);
    console.log("a multiplicação e:", resultado)
} else if (calculo == 4) {
    p1 = Number(prompt("Digite o primeiro número: "));
    p2 = Number(prompt("Digite o segundo número: "));
    resultado = (p1 / p2);
    console.log("a divisão e:", resultado.toFixed(2));  
}
// "Codando hoje para construir o amanhã. - MecTosh"