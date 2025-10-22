function login() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    if(usuario === "Admin" && senha === "40028922") {
        alert ("Você está logado!")
        window.location.href = "http://127.0.0.1:5500/index.html"
    } else{
        alert ("Usuário ou senha incorretos. Tente novamente!")
    }

}