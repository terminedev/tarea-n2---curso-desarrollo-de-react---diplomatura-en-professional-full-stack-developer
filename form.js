const inputNombre = document.querySelector('#nombre');
const inputEdad = document.querySelector('#edad');

const mensaje = document.createElement('p');
mensaje.classList.add('mensajeAlert')

function validarMayorEdad(e) {
    e.preventDefault();

    const nombreObtenido = inputNombre.value;
    const edadObtenida = inputEdad.value;

    if (Number(edadObtenida) >= 18) {
        mensaje.classList.add('passed')
        mensaje.classList.remove('notPassed')
        mensaje.textContent = `✅ Bienvenido, ${nombreObtenido}, tienes acceso al evento.`
    } else {
        mensaje.classList.add('notPassed')
        mensaje.classList.remove('passed')
        mensaje.textContent = `❌ Lo sentimos, ${nombreObtenido}, debes ser mayor de edad.`
    }

    document.body.append(mensaje);
}

const formularioRef = document.querySelector('#formulario');
formularioRef.addEventListener('submit', (e) => validarMayorEdad(e));
