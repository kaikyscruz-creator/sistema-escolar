if (localStorage.getItem("logado") != "sim") {
    window.location.href = "index.html";
}

function mostrarAlunos() {
    var alunos = JSON.parse(localStorage.getItem("alunos")) || [];

    var lista = document.getElementById("lista");
    var mensagem = document.getElementById("mensagemLista");

    lista.innerHTML = "";

    if (alunos.length == 0) {
        mensagem.textContent = "Nenhum aluno cadastrado.";
        return;
    }

    mensagem.textContent = "";

    for (var i = 0; i < alunos.length; i++) {
        var linha = document.createElement("tr");

        var nome = document.createElement("td");
        var email = document.createElement("td");
        var curso = document.createElement("td");
        var acao = document.createElement("td");
        var botao = document.createElement("button");

        nome.textContent = alunos[i].nome;
        email.textContent = alunos[i].email;
        curso.textContent = alunos[i].curso;

        botao.textContent = "Excluir";
        botao.setAttribute("data-indice", i);

        botao.addEventListener("click", function() {
            excluirAluno(Number(this.getAttribute("data-indice")));
        });

        acao.appendChild(botao);

        linha.appendChild(nome);
        linha.appendChild(email);
        linha.appendChild(curso);
        linha.appendChild(acao);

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
