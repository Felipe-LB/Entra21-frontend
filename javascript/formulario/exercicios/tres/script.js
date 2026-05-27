const form = document.getElementById('meuForm')

form.addEventListener('submit', function(event){
    event.preventDefault();

    let email = form.email;

    if (email.value.includes('@') && email.value.includes('.')) {
        email.classList.add('input-valido')
        email.classList.remove('input-invalido')
    } else {
        email.classList.remove('input-valido')
        email.classList.add('input-invalido')
        alert("email inválido!")
    }
})