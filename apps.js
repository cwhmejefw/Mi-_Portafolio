// app.js: interactividad del portafolio

// 1. Prueba de conexión
console.log("apps.js conectado");

// 2. Año automático en el pie
const anio = new Date().getFullYear();
document.querySelector("#anio").textContent = anio;

// 3. Saludo según la hora
const hora = new Date().getHours();
let saludo = "Buenas noches";
if (hora >= 5 && hora < 12) {
  saludo = "Buenos días";
} else if (hora >= 12 && hora < 19) {
  saludo = "Buenas tardes";
}
const mensaje = `${saludo}, gracias por tu visita`;
document.querySelector("#saludo").textContent = mensaje;

// 4. Modo oscuro
const botonTema = document.querySelector("#boton-tema");
botonTema.addEventListener("click", function () {
document.body.classList.toggle("oscuro");
if (document.body.classList.contains("oscuro")) {
botonTema.textContent = "Modo claro";
localStorage.setItem("tema", "oscuro");
} else {
botonTema.textContent = "Modo oscuro";
localStorage.setItem("tema", "claro");
}
});

// 5. Habilidades desde un arreglo
const habilidades = [
  "HTML5 semántico",
  "CSS3 y diseño responsive",
  "JavaScript básico",
  "Trabajo en equipo",
  "Comunicación efectiva"
];
const lista = document.querySelector("#lista-habilidades");
for (const habilidad of habilidades) {
  lista.innerHTML += `<li>${habilidad}</li>`;
}




// 6. Proyectos: arreglo de objetos
const proyectos = [
  {
    titulo: "Restaurante El Ají",
    descripcion: "Página con carta y contacto.",
    imagen: "images/proyecto1.jpg.jpeg",
    nuevo: true
  },
  {
    titulo: "Tienda de café",
    descripcion: "Catálogo de productos con tarjetas.",
    imagen: "images/proyecto2.jpg.jpeg",
    nuevo: false
  },
  {
    titulo: "Mi portafolio",
    descripcion: "Este sitio, construido en el curso.",
    imagen: "images/proyecto3.jpg.jpeg",
    nuevo: false
  }
];

// 7. Función que crea una tarjeta de proyecto
function crearTarjeta(proyecto) {
  let etiqueta = "";
  if (proyecto.nuevo) {
    etiqueta = `<span class="etiqueta">Nuevo</span>`;
  }
  return `<article class="proyecto">${etiqueta}
    <img src="${proyecto.imagen}" alt="Captura de ${proyecto.titulo}">
    <h3>${proyecto.titulo}</h3>
    <p>${proyecto.descripcion}</p>
  </article>`;
}

// 8. Mostrar los proyectos y el total
const galeria = document.querySelector("#galeria");
for (const proyecto of proyectos) {
  galeria.innerHTML += crearTarjeta(proyecto);
}
const total = document.querySelector("#total-proyectos");
total.textContent = `Total: ${proyectos.length} proyectos`;

const botonLeerMas = document.getElementById("leer-mas");
const textoExtra = document.getElementById("texto-extra");

botonLeerMas.addEventListener("click", () => {
    textoExtra.classList.toggle("oculto");

    if (textoExtra.classList.contains("oculto")) {
        botonLeerMas.textContent = "Leer más";
    } else {
        botonLeerMas.textContent = "Leer menos";
    }
});

///9.



// 9. Servicios desde un arreglo
const servicios = [
    {
        titulo: "Páginas web",
        texto: "Sitios informativos claros y ordenados."
    },
    {
        titulo: "Diseño adaptable",
        texto: "Páginas que se ven bien en el celular."
    },
    {
        titulo: "Mantenimiento",
        texto: "Actualización de textos e imágenes."
    }
];

// Función para crear una tarjeta de servicio
function crearServicio(servicio) {
    return `
        <article class="mini-tarjeta">
            <h3>${servicio.titulo}</h3>
            <p>${servicio.texto}</p>
        </article>
    `;
}

// Mostrar los servicios
const listaServicios = document.querySelector("#servicios-lista");

for (const servicio of servicios) {
    listaServicios.innerHTML += crearServicio(servicio);
}

// Mostrar el total de servicios
const totalServicios = document.querySelector("#total-servicios");
totalServicios.textContent = `Total: ${servicios.length} servicios`;


// 10. Formulario: referencias y mensajes
const formulario = document.querySelector("#formulario");
const exito = document.querySelector("#mensaje-exito");
function mostrarError(id, texto) {
document.querySelector(`#error-${id}`).textContent = texto;
}
function limpiarErrores() {
for (const error of document.querySelectorAll(".error")) {
error.textContent = "";
}
exito.textContent = "";
}


// 11. Funciones de validación
function validarNombre(nombre) {
if (nombre.length < 3) {
mostrarError("nombre", "Escribe al menos 4 letras.");
return false;
}
return true;
}
function validarMensaje(mensaje) {
if (mensaje.length < 10) {
mostrarError("mensaje", "Escribe al menos 10 caracteres.");
return false;
}
return true;
}


function validarCorreo(correo) {
if (!correo.includes("@") || !correo.includes(".")) {
mostrarError("correo", "Escribe un correo válido.");
return false;
}
return true;
}

// 12. Contador de caracteres del mensaje
const campoMensaje = document.querySelector("#mensaje");
const contador = document.querySelector("#contador");
campoMensaje.addEventListener("input", function () {
contador.textContent = `${campoMensaje.value.length} / 300`;
 localStorage.setItem("borrador", campoMensaje.value);
});


// 13. Enviar el formulario
formulario.addEventListener("submit", function (evento) {
evento.preventDefault();
limpiarErrores();
const nombre = document.querySelector("#nombre").value.trim();
const correo = document.querySelector("#correo").value.trim();
const mensaje = campoMensaje.value.trim();
const okNombre = validarNombre(nombre);
const okCorreo = validarCorreo(correo);
const okMensaje = validarMensaje(mensaje);

if (okNombre && okCorreo && okMensaje) {
exito.textContent = `Gracias, ${nombre}. Tu mensaje fue enviado.`;
formulario.reset();
contador.textContent = "0 / 300";
 localStorage.removeItem("borrador");
}
});


// 14. Aplicar el tema guardado al cargar la página
if (localStorage.getItem("tema") === "oscuro") {
document.body.classList.add("oscuro");
botonTema.textContent = "Modo claro";
}

// 15. Guardar mensaje 
const borradorGuardado = localStorage.getItem("borrador")
if (borradorGuardado && campoMensaje && contador) {
    campoMensaje.value = borradorGuardado;
  contador.textContent = `${campoMensaje.value.length} / 300`;
}
