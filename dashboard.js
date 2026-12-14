
if (localStorage.getItem("logado") != "sim") {
    window.location.href = "index.html";
}

var alunos = JSON.parse(localStorage.getItem("alunos")) || [];

var total = document.getElementById("totalAlunos");

if (total) {
    total.textContent = alunos.length;
}

var botaoSair = document.getElementById("btnSair");

if (botaoSair) {
    botaoSair.addEventListener("click", function() {
        localStorage.removeItem("logado");
        window.location.href = "index.html";
    });
}
