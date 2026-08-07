const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const correo = document.getElementById("correo").value;
    const password = document.getElementById("password").value;

    const correoGuardado = localStorage.getItem("correo");
    const passwordGuardada = localStorage.getItem("password");


    if (correo === correoGuardado && password === passwordGuardada) {

        alert("Inicio de sesión exitoso");

        window.location.href = "bienvenido.html";

    } else {

        alert("Correo o contraseña incorrectos");

    }

});