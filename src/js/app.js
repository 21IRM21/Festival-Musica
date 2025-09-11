
document.addEventListener('DOMContentLoaded', function () {
    navegacionFija()
    crearGaleria();
    resaltarEnlace();
    scrollNav();
});

function navegacionFija() {
    const header = document.querySelector('.header'); // Encabezado de la página
    const sobreFestival = document.querySelector('.sobre-festival'); // Sección de referencia

    // Detecta el scroll de la página
    document.addEventListener('scroll', function () {
        // Si la parte inferior de la sección está por encima del viewport
        if (sobreFestival.getBoundingClientRect().bottom < 1) {
            header.classList.add('fixed'); // Fija el header arriba
        } else {
            header.classList.remove('fixed'); // Lo devuelve a su posición normal
        }
    })
}

function crearGaleria() {
    const imagenesGaleria = 16; // Número total de imágenes
    const galeria_imagenes = document.querySelector('.galeria-imagenes'); // Contenedor de la galería

    // Genera las imágenes del 1 al 16
    for (let i = 1; i <= imagenesGaleria; i++) {
        const imagen = document.createElement('PICTURE');
        imagen.innerHTML = `
        <source srcset="build/img/gallery/thumb/${i}.avif" type="image/avif">
        <source srcset="build/img/gallery/thumb/${i}.webp" type="image/webp">
        <img loading="lazy" width="200" height="300" src="build/img/gallery/thumb/${i}.jpg" alt="imagen galeria">`;

        // Al hacer clic en la imagen, abre el modal con esa imagen
        imagen.onclick = function () {
            mostrarImagen(i);
        }

        // Añade la imagen al contenedor de la galería
        galeria_imagenes.appendChild(imagen);
    }
}

function mostrarImagen(i) {
    // Crea el elemento <img> con la ruta y texto alternativo
    const imagen = document.createElement('PICTURE');
    imagen.innerHTML = `
    <source srcset="build/img/gallery/full/${i}.avif" type="image/avif">
    <source srcset="build/img/gallery/full/${i}.webp" type="image/webp">
    <img loading="lazy" width="200" height="300" src="build/img/gallery/full/${i}.jpg" alt="imagen galeria">
`;

    // Crea el contenedor del modal y le asigna la clase
    const modal = document.createElement('DIV');
    modal.classList.add('modal');
    modal.onclick = cerrarModal; // Cierra el modal si se hace clic fuera de la imagen
    modal.appendChild(imagen);   // Inserta la imagen en el modal

    // Crea el botón de cerrar y lo añade al modal
    const cerrarModalbtn = document.createElement('BUTTON');
    cerrarModalbtn.classList.add('btn-cerrar');
    cerrarModalbtn.textContent = 'X';
    cerrarModalbtn.onclick = cerrarModal;
    modal.appendChild(cerrarModalbtn);

    // Inserta el modal en el <body> y bloquea el scroll de la página
    const body = document.querySelector('body');
    body.appendChild(modal);
    body.classList.add('overflow-hidden');

    console.log(modal); // Muestra el modal en consola (opcional, para depuración)
}

function cerrarModal() {
    // Selecciona el modal en pantalla
    const modal = document.querySelector('.modal');

    // Añade la clase para animar la salida/desvanecimiento
    modal.classList.add('fadeOut');

    // Espera 500 ms (duración de la animación) antes de quitarlo del DOM
    setTimeout(() => {
        modal?.remove(); // Elimina el modal si existe
        const body = document.querySelector('body');
        body.classList.remove('overflow-hidden'); // Restaura el scroll del body
    }, 500);
}

function resaltarEnlace() {
    // Escucha el evento de scroll en toda la página
    document.addEventListener('scroll', function () {
        // Selecciona todas las secciones y todos los enlaces del menú
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.navegacion-principal a');

        let actual = ''; // Guardará el id de la sección visible actualmente

        // Recorre cada sección
        sections.forEach(section => {
            const sectionTop = section.offsetTop;      // Posición superior de la sección
            const sectionHeight = section.clientHeight; // Altura de la sección

            // Si el scroll actual está dentro del rango de esta sección
            if (window.scrollY >= (sectionTop - sectionHeight / 3))
                actual = section.id; // Guarda el id de la sección actual
        })

        // Recorre todos los enlaces y marca como "active" el que coincida
        navLinks.forEach(link => {
            link.classList.remove('active'); // Quita el resaltado de todos
            if (link.getAttribute('href') === "#" + actual) {
                link.classList.add('active'); // Resalta el enlace de la sección visible
            }
        })
    })
}

function scrollNav() {
    // Selecciona todos los enlaces dentro del menú de navegación principal
    const navLinks = document.querySelectorAll('.navegacion-principal a');

    // Recorre cada enlace
    navLinks.forEach(link => {
        // Escucha el clic en el enlace
        link.addEventListener('click', e => {
            e.preventDefault(); // Evita que el enlace cargue otra página

            // Obtiene el valor del atributo href (ej: "#contacto")
            const sectionScroll = e.target.getAttribute('href');

            // Selecciona la sección correspondiente en el DOM
            const section = document.querySelector(sectionScroll);

            // Hace scroll suave hasta la sección
            section.scrollIntoView({
                behavior: 'smooth'
            })
        })
    })
}

