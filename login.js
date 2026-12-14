document.getElementById("formLogin").addEventListener("submit", function(event) {
    event.preventDefault();

    var usuario = document.getElementById("usuario").value;
    var senha = document.getElementById("senha").value;

    if (usuario == "admin" && senha == "1234") {
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("mensagemErro").textContent = "Usuário ou senha incorretos!";
    }
});
