
if (localStorage.getItem("logado") != "sim") {
    window.location.href = "index.html";
}

var alunos = JSON.parse(localStorage.getItem("alunos")) || [];

document.getElementById("totalAlunos").textContent = alunos.length;

document.getElementById("btnSair").addEventListener("click", function() {
    localStorage.removeItem("logado");
    window.location.href = "index.html";
});
