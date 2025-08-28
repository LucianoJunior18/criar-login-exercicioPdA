document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault()

    const user = document.getElementById("username").value
    const pass = document.getElementById("password").value

    if(user === "" && pass === "") {
        document.getElementById("message").textContent = "Login realizado com sucesso!"
    } else {
        document.getElementById("message").textContent = "Usuario ou senha incorretos!"
    }
})