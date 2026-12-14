if (localStorage.getItem("logado") != "sim") {
    window.location.href = "index.html";
}

document.getElementById("formAluno").addEventListener("submit", function(event) {
    event.preventDefault();

    var alunos = JSON.parse(localStorage.getItem("alunos")) || [];

    var aluno = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        curso: document.getElementById("curso").value
    };

    alunos.push(aluno);

    localStorage.setItem("alunos", JSON.stringify(alunos));

    document.getElementById("mensagem").textContent = "Aluno cadastrado com sucesso!";

    document.getElementById("formAluno").reset();
});
