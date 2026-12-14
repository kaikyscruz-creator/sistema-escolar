
if (localStorage.getItem("logado") != "sim") {
    window.location.href = "index.html";
}

function mostrarAlunos() {
    var alunos = JSON.parse(localStorage.getItem("alunos")) || [];

    var lista = document.getElementById("lista");

    lista.innerHTML = "";

    for (var i = 0; i < alunos.length; i++) {
        var linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${alunos[i].nome}</td>
            <td>${alunos[i].ra}</td>
            <td>${alunos[i].curso}</td>
            <td><button onclick="excluirAluno(${i})">Excluir</button></td>
        `;

        lista.appendChild(linha);
    }
}

function excluirAluno(posicao) {
    var alunos = JSON.parse(localStorage.getItem("alunos")) || [];

    alunos.splice(posicao, 1);

    localStorage.setItem("alunos", JSON.stringify(alunos));

    mostrarAlunos();
}

mostrarAlunos();
