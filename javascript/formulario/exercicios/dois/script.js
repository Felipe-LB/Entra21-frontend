const formulario = document.getElementById("meuForm")

formulario.addEventListener('submit', function(evento){
    evento.preventDefault();
    let spanDeErro = document.getElementById("erroNome")

    if (formulario.nome.value === "") {
        console.log("erro")
        formulario.nome.classList.add('borda-vermelha')
        spanDeErro.innerHTML = "Campo obrigatório"
    } else {
        console.log("certo!")
        formulario.nome.classList.remove('borda-vermelha')
        spanDeErro.innerHTML = ""
    }
})