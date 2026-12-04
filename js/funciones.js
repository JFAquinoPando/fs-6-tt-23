export function $(selector) {
    return document.querySelector(selector)
}

export function mostrarCine (mostrarTriller) {
    Swal.fire({
        title: "Mira el triller secreto que depende de tus Héroes",
        html: `<lite-youtube videoid="${mostrarTriller}"></lite-youtube>`,
        showCloseButton: true,
        showCancelButton: true,
        focusConfirm: false,
        confirmButtonText: `👍 Me gusta!`,
        confirmButtonAriaLabel: "Thumbs up, great!",
        cancelButtonText: `👎`,
        cancelButtonAriaLabel: "Thumbs down"
    });
}

export function evaluarTriller(favoritos) {
    if (
        favoritos.includes("ironman") &&
        favoritos.includes("capitanamerica")
    ) {
        return "LuOLcuKVFwY"
    }
    else if (
        favoritos.includes("deadpool") &&
        favoritos.includes("wolverine")
    ) {
        return "UzFZR2dRsSY"
    }
    else if (
        favoritos.includes("thething") &&
        favoritos.includes("humantorch") &&
        favoritos.includes("invisiblewoman") &&
        favoritos.includes("mrfantastic") &&
        favoritos.includes("silversurfer")
    ) {
        return "__HpR01p3UY"
    }
    else {
        return "ygcH16d4v2w"
    }

   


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