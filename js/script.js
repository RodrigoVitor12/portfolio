function enviarMensagem (event) {
    // Impede o envio do formulário
    event.preventDefault();

    var inputNome = document.getElementById('nome')
    var inputEmail = document.getElementById('email')
    var inputDescricao = document.getElementById('descricao')
    var error = document.getElementsByClassName('error')[0]
    
    if (!inputNome.value || !inputEmail.value || !inputDescricao.value) {
        error.style.visibility = "visible"
        return false
    } else {
        error.style.backgroundColor = 'green'
        error.innerHTML = "Enviado com sucesso"
        inputDescricao.value = ""
        inputEmail.value = ""
        inputNome.value = ""
    }

}