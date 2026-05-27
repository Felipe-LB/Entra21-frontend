const formulario = document.getElementById("meuForm");

formulario.addEventListener('submit', function(event) {
    event.preventDefault()
    alert("Formulário interceptado com sucesso!")
});