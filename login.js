
document.getElementById("formLogin").addEventListener("submit", function(event) {
    event.preventDefault();

    var usuario = document.getElementById("usuario").value;
    var senha = document.getElementById("senha").value;

    if (usuario == "admin" && senha == "123456") {
        localStorage.setItem("logado", "sim");
        window.location.href = "painel.html";
    } else {
        document.getElementById("mensagemErro").textContent = "Usuário ou senha incorretos!";
    }
});
