const formulario = document.querySelector('#formularioRegistro');

const inputNombre = document.querySelector('#nombre');
const inputCorreo = document.querySelector('#correo');
const inputEdad = document.querySelector('#edad');
const inputFecha = document.querySelector('#fecha');
const selecTipo = document.querySelector('#tipoEntrada');
const inputMotivacion = document.querySelector('#motivacion');
const checkCondiciones = document.querySelector('#condiciones');

const errorNombre = document.querySelector('#errorNombre');
const errorCorreo = document.querySelector('#errorCorreo');
const errorEdad = document.querySelector('#errorEdad');
const errorFecha = document.querySelector('#errorFecha');
const errorTipo = document.querySelector('#errorTipoEntrada');
const errorMotivacion = document.querySelector('#errorMotivacion');
const errorCondiciones = document.querySelector('#errorCondiciones');

const mensajes = document.querySelector('#mensajes');
const listaInscripciones = document.querySelector('#listaInscripciones');

function limpiarMensajesGenerales() {
    mensajes.textContent = '';
    mensajes.className = '';
}

function mostrarMensajeGeneral(texto, tipo) {
    limpiarMensajesGenerales();
    mensajes.textContent = texto;
    mensajes.classList.add(tipo);
}

function marcarError(campo, contenedorError, texto) {
    campo.classList.remove('input-ok');
    campo.classList.add('input-error');
    contenedorError.textContent = texto;
}

function marcarOK(campo, contenedorError) {
    campo.classList.remove('input-error');
    campo.classList.add('input-ok');
    contenedorError.textContent = '';
}

function validarCampoHTML5(campo, contenedorError) {
    if (campo.checkValidity()) {
        marcarOK(campo, contenedorError);
        return true;
    }

    let mensaje = 'Valor incorrecto';
    if (campo.validity.valueMissing) mensaje = 'Este campo es obligatorio.';
    else if (campo.validity.typeMismatch) mensaje = 'El formato no es válido.';
    else if (campo.validity.tooShort) mensaje = `Demasiado corto (mínimo ${campo.minLength} caracteres).`;
    else if (campo.validity.rangeUnderflow) mensaje = `El valor mínimo es ${campo.min}.`;
    else if (campo.validity.rangeOverflow) mensaje = `El valor máximo es ${campo.max}.`;
    else if (campo.validity.patternMismatch) mensaje = 'El formato contiene caracteres no permitidos.';

    marcarError(campo, contenedorError, mensaje);
    return false;
}

function validarLogicaCruzada() {
    let logicaValida = true;
    const edad = Number(inputEdad.value);
    const tipo = selecTipo.value;
    
    if (tipo === "ESTUDIANTE" && edad > 25) {
        marcarError(inputEdad, errorEdad, "Para entrada ESTUDIANTE, la edad máxima es 25 años.");
        logicaValida = false;
    }
    
    if (tipo === "VIP" && inputMotivacion.value.trim().length < 20) {
        marcarError(inputMotivacion, errorMotivacion, "Los VIP deben escribir al menos 20 caracteres de motivación.");
        logicaValida = false;
    }

    if (inputFecha.value) {
        const fechaElegida = new Date(inputFecha.value);
        const hoy = new Date();
        hoy.setHours(0,0,0,0);
        
        if (fechaElegida <= hoy) {
            marcarError(inputFecha, errorFecha, "La fecha debe ser posterior a hoy.");
            logicaValida = false;
        }
    }

    return logicaValida;
}

function validarFormularioCompleto() {
    let valido = true;

    if (!validarCampoHTML5(inputNombre, errorNombre)) valido = false;
    if (!validarCampoHTML5(inputCorreo, errorCorreo)) valido = false;
    if (!validarCampoHTML5(inputEdad, errorEdad)) valido = false;
    if (!validarCampoHTML5(inputFecha, errorFecha)) valido = false;
    if (!validarCampoHTML5(selecTipo, errorTipo)) valido = false;
    if (!validarCampoHTML5(inputMotivacion, errorMotivacion)) valido = false;

    if (!checkCondiciones.checked) {
        errorCondiciones.textContent = 'Debes aceptar las normas del evento.';
        valido = false;
    } else {
        errorCondiciones.textContent = '';
    }

    if (valido) {
        if (!validarLogicaCruzada()) valido = false;
    }

    return valido;
}

function añadirInscripcion() {
    const nombre = inputNombre.value.trim();
    const tipoTexto = selecTipo.options[selecTipo.selectedIndex].textContent;

    const li = document.createElement('li');
    const texto = document.createElement('span');
    texto.textContent = `${nombre} - ${tipoTexto}`;

    const botonEliminar = document.createElement('button');
    botonEliminar.type = 'button';
    botonEliminar.textContent = 'Eliminar';
    botonEliminar.addEventListener('click', () => {
        li.remove();
        mostrarMensajeGeneral('Inscripción eliminada.', 'mensaje-ok');
    });

    li.appendChild(texto);
    li.appendChild(botonEliminar);
    listaInscripciones.appendChild(li);
}

function limpiarEstados() {
    const campos = [inputNombre, inputCorreo, inputEdad, inputFecha, selecTipo, inputMotivacion];
    const errores = [errorNombre, errorCorreo, errorEdad, errorFecha, errorTipo, errorMotivacion, errorCondiciones];

    for (const campo of campos) campo.classList.remove('input-ok', 'input-error');
    for (const contenedor of errores) contenedor.textContent = '';
}

formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    limpiarMensajesGenerales();
    
    if (!validarFormularioCompleto()) {
        mostrarMensajeGeneral('Hay errores. Revisa los campos marcados en rojo.', 'mensaje-error');
        
        const primerError = document.querySelector('.input-error');
        if (primerError) primerError.focus();
        return;
    }
    
    añadirInscripcion();
    mostrarMensajeGeneral('¡Inscripción completada con éxito!', 'mensaje-ok');
    
    formulario.reset();
    limpiarEstados();
});