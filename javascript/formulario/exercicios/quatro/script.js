let inputAceite = document.getElementById('aceite')

inputAceite.addEventListener('change', function(event){
    let botao = document.getElementById('botao')
    if (inputAceite.checked === true) {
        botao.disabled = false
    } else {
        botao.disabled = true
    }
})

//DESAFIO: Fazer com .onchange() do atributo meuFormulario!
// const meuFormulario = document.getElementById('meuFormulario')
//DICA: Usar event.target