document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault()

    const user = document.getElementById("username").value
    const pass = document.getElementById("password").value

    if(user === "admin" && pass === "1234") {
        document.getElementById("message").textContent = "Login realizado com sucesso!"
    } else {
        document.getElementById("message").textContent = "Usuario ou senha incorretos!"
    }
})

const showPasswordCheckbox = document.getElementById("showPassword")
const passwordField = document.getElementById("password")

showPasswordCheckbox.addEventListener("change", () => {
    passwordField.type = showPasswordCheckbox.checked ? "text" : "password"
})