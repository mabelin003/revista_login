const formulario = document.querySelector("form");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const password = document.getElementById("password").value;

    if (nombre === "" || correo === "" || password === "") {
        alert("Todos los campos son obligatorios");
        return;
    }

    alert("Tus datos han sido registrados");

    localStorage.setItem("correo", correo);
    localStorage.setItem("password", password);

    formulario.reset();
});