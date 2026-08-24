const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const campoOperacao = document.getElementById('op');
const campoResultado = document.getElementById('resultado');
const botao = document.getElementById('botao-calcular');

botao.addEventListener('click', function() {
    
    const n1 = num1.valueAsNumber;
    const n2 = num2.valueAsNumber;
    const op = campoOperacao.value;

    let valorCalculado = 0;

    switch(op){
        case '+':
            valorCalculado = n1 + n2;
            break;
        case '-':
            valorCalculado = n1 - n2;
            break;
        case '/':
            valorCalculado = n1 / n2;
            break;
        case '*':
            valorCalculado = n1 * n2;
            break;
        default:
            valorCalculado = "Selecione uma operação";
            break;
    }
    campoResultado.textContent = valorCalculado;
});