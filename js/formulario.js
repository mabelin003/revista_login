const formulario = document.querySelector("form");

formulario.addEventListener("submit", async (event) => {

    event.preventDefault();

    const datos = new FormData(formulario);

    try {

        const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts", {

            method: "POST",

            body: datos

        });

        const resultado = await respuesta.json();

        alert("Formulario enviado correctamente");

        console.log(resultado);

    } catch (error) {

        console.log(error);

    }
    formulario.reset();

});