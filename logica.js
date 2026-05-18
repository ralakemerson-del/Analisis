function mostrarMensaje() {

    alert("¡Las matemáticas son importantes!");

}
function mostrarDato() {

    let dato = document.getElementById("dato");

    if (dato.style.display == "block") {

        dato.style.display = "none";

    } else {

        dato.style.display = "block";

    }
}

function validarFormulario() {

    let nombre = document.getElementById("nombre").value;

    let correo = document.getElementById("correo").value;

    let mensaje = document.getElementById("mensaje").value;

    if (nombre == "" || correo == "" || mensaje == "") {

        alert("Por favor complete todos los campos");

        return false;

    } else {

        alert("Formulario enviado correctamente");

        return true;

    }

}