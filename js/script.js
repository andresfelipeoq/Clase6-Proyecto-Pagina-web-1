// ===== 1. Datos de los productos (un arreglo de objetos) =====
const cafes = [
  { nombre: "Huila Dulce",    tipo: "suave",   precio: 28000, nota: "Caramelo y panela. Ideal para el desayuno.", emoji: "☕" },
  { nombre: "Nariño Floral",  tipo: "suave",   precio: 32000, nota: "Jazmín y cítricos. Muy aromático.",          emoji: "🌼" },
  { nombre: "Tolima Cacao",   tipo: "intenso", precio: 30000, nota: "Chocolate oscuro y nueces.",                emoji: "🍫" },
  { nombre: "Cauca Volcán",   tipo: "intenso", precio: 34000, nota: "Cuerpo alto y final largo.",                emoji: "🌋" },
  { nombre: "Sierra Miel",    tipo: "suave",   precio: 29000, nota: "Miel y frutas amarillas.",                  emoji: "🍯" },
  { nombre: "Santander Roble",tipo: "intenso", precio: 31000, nota: "Notas de madera y especias.",               emoji: "🌰" }
];

// ===== 2. Referencias al HTML =====
const contenedor = document.getElementById("productos");
const contador = document.getElementById("contador");
let total = 0;

// ===== 3. Pintar los productos en pantalla =====
function mostrarCafes(lista) {
  contenedor.innerHTML = "";
  lista.forEach(function (c) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "card";
    tarjeta.innerHTML =
      '<span class="emoji">' + c.emoji + "</span>" +
      "<h3>" + c.nombre + "</h3>" +
      "<p>" + c.nota + "</p>" +
      '<span class="precio">$' + c.precio.toLocaleString("es-CO") + "</span>" +
      '<button class="btn">Agregar</button>';
    tarjeta.querySelector("button").addEventListener("click", function () {
      total++;
      contador.textContent = total;
    });
    contenedor.appendChild(tarjeta);
  });
}
mostrarCafes(cafes);

// ===== 4. Filtros =====
document.getElementById("filtros").addEventListener("click", function (e) {
  if (!e.target.matches(".filtro")) return;
  document.querySelectorAll(".filtro").forEach(function (b) { b.classList.remove("activo"); });
  e.target.classList.add("activo");
  const f = e.target.dataset.filtro;
  mostrarCafes(f === "todos" ? cafes : cafes.filter(function (c) { return c.tipo === f; }));
});

// ===== 5. Menú móvil =====
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", function () {
  const abierto = nav.classList.toggle("abierto");
  menuBtn.setAttribute("aria-expanded", abierto);
});
nav.addEventListener("click", function (e) {
  if (e.target.tagName === "A") nav.classList.remove("abierto");
});

// ===== 6. Tema claro/oscuro (se recuerda con localStorage) =====
const temaBtn = document.getElementById("temaBtn");
if (localStorage.getItem("tema") === "oscuro") {
  document.body.classList.add("oscuro");
  temaBtn.textContent = "☀️";
}
temaBtn.addEventListener("click", function () {
  const oscuro = document.body.classList.toggle("oscuro");
  temaBtn.textContent = oscuro ? "☀️" : "🌙";
  localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
});

// ===== 7. Validación del formulario =====
const form = document.getElementById("formulario");
function validar(idCampo, idError, mensaje, condicion) {
  const campo = document.getElementById(idCampo);
  const error = document.getElementById(idError);
  const valido = condicion(campo.value.trim());
  campo.classList.toggle("invalido", !valido);
  error.textContent = valido ? "" : mensaje;
  return valido;
}
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const a = validar("nombre", "errNombre", "Escribe tu nombre (mínimo 3 letras).", function (v) { return v.length >= 3; });
  const b = validar("correo", "errCorreo", "Escribe un correo válido.", function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); });
  const c = validar("mensaje", "errMensaje", "El mensaje debe tener al menos 10 caracteres.", function (v) { return v.length >= 10; });
  const exito = document.getElementById("exito");
  if (a && b && c) {
    exito.textContent = "¡Mensaje enviado! Te responderemos pronto.";
    form.reset();
  } else {
    exito.textContent = "";
  }
});

// ===== 8. Año automático en el pie =====
document.getElementById("anio").textContent = new Date().getFullYear();
