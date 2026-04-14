let numeroSecreto = Math.floor(Math.random() * 10) + 1;
let tentativas = 0;

function verificar() {
    let palpite = Number(document.getElementById("inputNumero").value);
    let mensagem = document.getElementById("mensagem");

    if (isNaN(palpite)) {
        mensagem.innerText = "Digite um número válido!";
        return;
    }

    tentativas++;

    if (palpite === numeroSecreto) {
        mensagem.innerText = "Parabéns! Você finalmente acertou em " + tentativas + " tentativas, melhore em adivinhação e como pessoa";
        
        numeroSecreto = Math.floor(Math.random() * 10) + 1;
        tentativas = 0;
    } else if (palpite < numeroSecreto) {
        mensagem.innerText = "Tente um número maior!";
    } else {
        mensagem.innerText = "Tente um número menor!";
    }
}