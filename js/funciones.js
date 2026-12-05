import { combinaciones, TrailerPorDefecto } from "./trailer.js"

export function $(selector) {
    return document.querySelector(selector)
}

export function evaluarTráiler(favoritos) {
    const encontrada = combinaciones.find(function (combinacion) {
        return combinacion.ids.every(function (id) {
            return favoritos.includes(id)
        })
    })

    return encontrada ? encontrada.video : TrailerPorDefecto
}

export function mostrarCine (mostrarTráiler) {
    Swal.fire({
        title: "Mira el tráiler secreto que depende de tus Héroes",
        html: `<lite-youtube videoid="${mostrarTráiler}"></lite-youtube>`,
        showCloseButton: true,
        showCancelButton: true,
        focusConfirm: false,
        confirmButtonText: `👍 Me gusta!`,
        confirmButtonAriaLabel: "Thumbs up, great!",
        cancelButtonText: `👎`,
        cancelButtonAriaLabel: "Thumbs down"
    });
}


export function crearTarjeta(heroe, favoritos) {
        return `<article id="${heroe.id}" class="${favoritos.includes(heroe.id) 
            ? 'favorito' : ''}" >
            <div>
            <img src="${heroe.imagen}" alt="${heroe.nombre}">
            </div>
            <h3>${heroe.nombre}</h3>
            <ul>
                <li>${heroe.raza}</li>
                <li>${heroe.ciudad}</li>
                <li>${heroe.planeta}</li>
                <li>${heroe.fuerza}</li>
            </ul>
        </article>`
    }

    export function hablar(texto) {
    if (!("speechSynthesis" in window)) return

    window.speechSynthesis.cancel()

    const voz = new SpeechSynthesisUtterance(texto)
    voz.lang = "es-ES"
    window.speechSynthesis.speak(voz)
}

function normalizar(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
}

export function filtrarTarjetas(texto) {
    const buscado = normalizar(texto.trim())
    const tarjetas = document.querySelectorAll("article")
    let visibles = 0

    tarjetas.forEach(function (tarjeta) {
        const nombre = normalizar(tarjeta.querySelector("h3").textContent)
        const coincide = nombre.includes(buscado)
        tarjeta.hidden = !coincide
        if (coincide) visibles++
    })

    return visibles
}