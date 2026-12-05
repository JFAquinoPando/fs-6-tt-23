import { guardar, obtener } from "./almacenamiento.js";
import { personajes } from "./personajes.js";
import { $, crearTarjeta, evaluarTriller, mostrarCine, hablar, filtrarTarjetas } from "./funciones.js";

const cuerpo = $("section")
let favoritos = obtener("favoritos") === null ? [] : JSON.parse(obtener("favoritos"))
let mostrarTriller = evaluarTriller(favoritos)

const bloques = personajes.map(
    function (item) {
        return crearTarjeta(item, favoritos)
    }
)

console.log(bloques, cuerpo, personajes);

cuerpo.insertAdjacentHTML("afterbegin", bloques.join(""))

cuerpo.addEventListener("click", function (evento) {
    const elementoPadre = evento.target.closest("article")
    if (!elementoPadre) return
    hablar(elementoPadre.querySelector("h3").textContent)
    console.log(elementoPadre);
    elementoPadre.classList.toggle("favorito")
    if (elementoPadre.classList.contains("favorito")) {
        favoritos.push(elementoPadre.id)
    } else {
        favoritos.splice(favoritos.indexOf(elementoPadre.id), 1);
    }
    console.log("mira el listado de favoritos:", favoritos);
    guardar("favoritos", JSON.stringify(favoritos))
    mostrarTriller = evaluarTriller(favoritos)
})


/* setInterval(function () {
}, 3000) */


const boton = $(".flotar")
boton.addEventListener("click", function () {
    mostrarCine(mostrarTriller)
})

const buscador = $("#buscador")
const mensajeVacio = $("#vacio")

buscador.addEventListener("input", function () {
    const visibles = filtrarTarjetas(buscador.value)
    mensajeVacio.hidden = visibles > 0
})