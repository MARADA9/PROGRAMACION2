// Botón "Mostrar mensaje"
document.getElementById("btnAccion").addEventListener("click", () => {
    alert("¡Hola! JavaScript está funcionando perfectamente.")

});

// Botón "Salir"
document.getElementById("btnSalir").addEventListener("dblclick", () => {
    alert("Gracias por visitar el sitio. ¡Hasta pronto!");
});


/*
 document.addEventListener("DOMContentLoaded", () => {

    const btnAccion = document.getElementById("btnAccion");
    const btnSalir = document.getElementById("btnSalir");
    const txtUsuario = document.getElementById("txtUsuario");

    btnAccion.addEventListener("click", () => {
        const texto = txtUsuario.value;

        if (texto.trim() === "") {
            alert("Por favor escribe algo antes de continuar.");
            return;
        }

        alert("Ingresaste: " + texto);
    });

    btnSalir.addEventListener("click", () => {
        alert("Gracias por visitar el sitio. ¡Hasta pronto!");
    });

});
*/