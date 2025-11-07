let saldo = 0;

function depositar() {
    const valor = Number(document.getElementById("valor").value);
    
    if (valor <= 0) {
        document.getElementById("resultado").innerHTML = "Digite um valor válido para depósito.";
        return;
    }

    saldo += valor;
    document.getElementById("resultado").innerHTML = "Depósito realizado com sucesso! Saldo atual: R$ " + saldo.toFixed(2);
}

function sacar() {
    const valor = Number(document.getElementById("valor").value);

    if (valor <= 0) {
        document.getElementById("resultado").innerHTML = "Digite um valor válido para saque.";
        return;
    }

    if (valor > saldo) {
        document.getElementById("resultado").innerHTML = "Saldo insuficiente!";
        return;
    }

    saldo -= valor;
    document.getElementById("resultado").innerHTML = "Saque realizado! Saldo atual: R$ " + saldo.toFixed(2);
}

function consultar() {
    document.getElementById("resultado").innerHTML = "Seu saldo atual é: R$ " + saldo.toFixed(2);
}
