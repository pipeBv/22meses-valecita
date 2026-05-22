const contenedor = document.getElementById('contenedor-animacion');

const simbolos = ['♥', '🌸', '❤️', '🌹', '💗','💕']

function crearElementoFlotante() {
    const elemento = document.createElement('div');
    elemento.classList.add('elemento-flotante');


    elemento.innerText = simbolos[Math.floor(Math.random() * simbolos.length)];


    elemento.style.left = Math.random() * 100 + 'vw';


    const tamano = Math.random() * 20 + 15;
    elemento.style.fontSize = tamano + 'px';


    const duracion = Math.random() * 4 + 4;
    elemento.style.animationDuration = duracion + 's';


    contenedor.appendChild(elemento);


    setTimeout(() => {
        elemento.remove();
    }, duracion * 1000);
}


setInterval(crearElementoFlotante, 400);


function mostrarMensajeOculto() {
    const mensaje = document.getElementById('mensaje-oculto');
    const boton = document.getElementById('boton-sorpresa');
    const musica = document.getElementById('musica');

    if (mensaje) {

        mensaje.classList.remove('oculto');
    }

    if (boton) {
        boton.innerText = '¡Te amo!';
    }

    if (musica) {
        musica.play().catch(error => {
            console.log("El navegador bloqueó el audio temporalmente: ", error);
        });
    }
}
}