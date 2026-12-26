const tarjetas = document.querySelectorAll(".tarjeta");

const contenido = {
    "Carta para mi novia": `
        <h2>💌 Una carta especial</h2>
        <p>Quiero que esta página sea un recuerdo
        de todos los momentos bonitos que compartimos.</p>
        <p>Gracias por formar parte de esta historia. 💗</p>
    `,

    "Mis 101 Promesas": `
        <h2>💍 Mis promesas</h2>
        <ol>
            <li>Escucharte siempre.</li>
            <li>Respetar tus sentimientos.</li>
            <li>Apoyarte en tus metas.</li>
            <li>Compartir momentos especiales.</li>
            <li>Valorar cada pequeño detalle.</li>
            <li>Ser sincero contigo.</li>
            <li>Aprender y crecer juntos.</li>
            <li>Celebrar tus logros.</li>
            <li>Dedicarte tiempo de calidad.</li>
            <li>Cuidar nuestra confianza.</li>
            <li>Escucharte siempre.</li>
<li>Respetar tus sentimientos.</li>
<li>Apoyarte en todos tus sueños.</li>
<li>Valorar cada momento contigo.</li>
<li>Ser sincero contigo.</li>
<li>Cuidar nuestra confianza.</li>
<li>Compartir tiempo de calidad.</li>
<li>Celebrar todos tus logros.</li>
<li>Aprender de nuestros errores.</li>
<li>Recordarte lo especial que eres.</li>
<li>Respetar tus decisiones.</li>
<li>Acompañarte en los días difíciles.</li>
<li>Compartir nuevas aventuras.</li>
<li>Ser paciente contigo.</li>
<li>Hablar siempre con honestidad.</li>
<li>Cuidar los pequeños detalles.</li>
<li>Apoyar tus proyectos.</li>
<li>Respetar tu espacio personal.</li>
<li>Construir recuerdos bonitos.</li>
<li>Reír contigo muchas veces.</li>
<li>Valorar tus opiniones.</li>
<li>Escucharte sin juzgarte.</li>
<li>Ser comprensivo contigo.</li>
<li>Compartir mis alegrías contigo.</li>
<li>Celebrar tus éxitos.</li>
<li>Aprender cosas nuevas juntos.</li>
<li>Respetar nuestras diferencias.</li>
<li>Ser agradecido por tu compañía.</li>
<li>Dedicarte palabras bonitas.</li>
<li>Cuidar nuestra comunicación.</li>
<li>Ser leal contigo.</li>
<li>Compartir momentos especiales.</li>
<li>Animarte cuando lo necesites.</li>
<li>Respetar tus tiempos.</li>
<li>Recordar nuestras fechas importantes.</li>
<li>Ser detallista contigo.</li>
<li>Disfrutar los pequeños momentos.</li>
<li>Apoyarte en tus decisiones.</li>
<li>Hablar cuando algo nos preocupe.</li>
<li>Valorar tu cariño.</li>
<li>Compartir nuevas experiencias.</li>
<li>Ser amable contigo.</li>
<li>Respetar tus sueños.</li>
<li>Aprender a escucharte mejor.</li>
<li>Demostrarte mi cariño.</li>
<li>Ser tu compañero de aventuras.</li>
<li>Crear nuevas tradiciones.</li>
<li>Cuidar nuestra amistad.</li>
<li>Celebrar cada paso que demos.</li>
<li>Ser transparente contigo.</li>
<li>Compartir mis pensamientos.</li>
<li>Respetar tus sentimientos siempre.</li>
<li>Apoyarte en tus desafíos.</li>
<li>Disfrutar cada conversación.</li>
<li>Recordarte cuánto te valoro.</li>
<li>Ser responsable con mis palabras.</li>
<li>Construir confianza cada día.</li>
<li>Aprender a pedir perdón.</li>
<li>Reconocer mis errores.</li>
<li>Compartir momentos de tranquilidad.</li>
<li>Respetar tus opiniones.</li>
<li>Ser atento con los detalles.</li>
<li>Motivarte a seguir tus metas.</li>
<li>Disfrutar nuestras risas.</li>
<li>Ser un buen compañero.</li>
<li>Valorar nuestra historia.</li>
<li>Compartir nuevos lugares.</li>
<li>Escuchar todas tus historias.</li>
<li>Ser considerado contigo.</li>
<li>Respetar tus límites.</li>
<li>Aprender juntos cada día.</li>
<li>Crear recuerdos inolvidables.</li>
<li>Ser sincero incluso en momentos difíciles.</li>
<li>Cuidar lo que estamos construyendo.</li>
<li>Compartir nuestras ilusiones.</li>
<li>Ser paciente en los desacuerdos.</li>
<li>Valorar tu tiempo.</li>
<li>Disfrutar nuestras pequeñas aventuras.</li>
<li>Demostrarte respeto siempre.</li>
<li>Celebrar nuestras diferencias.</li>
<li>Ser alguien en quien puedas confiar.</li>
<li>Escuchar tus preocupaciones.</li>
<li>Respetar tu independencia.</li>
<li>Aprender a mejorar juntos.</li>
<li>Disfrutar cada nuevo comienzo.</li>
<li>Ser agradecido por conocerte.</li>
<li>Cuidar nuestros recuerdos.</li>
<li>Compartir momentos de felicidad.</li>
<li>Apoyarte cuando tengas nuevos retos.</li>
<li>Ser atento a tus necesidades.</li>
<li>Valorar cada abrazo.</li>

        </ol>
    `,

    "101 Razones": `
        <h2>💗 Razones especiales</h2>
        <ol>
            <li>Por tu forma de ser.</li>
            <li>Por tus ocurrencias.</li>
            <li>Por los momentos compartidos.</li>
            <li>Por tu alegría.</li>
            <li>Por tu manera de ver la vida.</li>
            <li>Por las conversaciones.</li>
            <li>Por los recuerdos que creamos.</li>
            <li>Por tu compañía.</li>
            <li>Por cada sonrisa.</li>
            <li>Por ser tú misma.</li>
            <li>Porque tu forma de ser es única.</li>
<li>Porque tu sonrisa alegra mis días.</li>
<li>Porque tus ocurrencias me hacen reír.</li>
<li>Porque me encanta escucharte hablar.</li>
<li>Porque tienes una personalidad especial.</li>
<li>Porque haces bonitos mis momentos.</li>
<li>Porque me gusta tu manera de pensar.</li>
<li>Porque disfruto cada conversación contigo.</li>
<li>Porque tus abrazos son especiales.</li>
<li>Porque eres parte de mis recuerdos favoritos.</li>
<li>Porque me encanta tu espontaneidad.</li>
<li>Porque sabes sacarme una sonrisa.</li>
<li>Porque tienes un corazón bonito.</li>
<li>Porque eres auténtica.</li>
<li>Porque me encanta tu sentido del humor.</li>
<li>Porque disfruto nuestras pequeñas aventuras.</li>
<li>Porque me gusta aprender de ti.</li>
<li>Porque haces especiales los días normales.</li>
<li>Porque tienes una forma bonita de expresarte.</li>
<li>Porque me encanta compartir tiempo contigo.</li>
<li>Porque tus ocurrencias nunca dejan de sorprenderme.</li>
<li>Porque eres una persona maravillosa.</li>
<li>Porque me gusta cómo ves la vida.</li>
<li>Porque puedo compartir mis pensamientos contigo.</li>
<li>Porque me encanta conocer más de ti.</li>
<li>Porque haces que cada recuerdo tenga valor.</li>
<li>Porque disfruto escuchar tus historias.</li>
<li>Porque tienes detalles que me encantan.</li>
<li>Porque admiro tu manera de ser.</li>
<li>Porque me gusta tu alegría.</li>
<li>Porque eres una persona especial para mí.</li>
<li>Porque me encanta hacerte reír.</li>
<li>Porque disfruto nuestras bromas.</li>
<li>Porque tienes sueños bonitos.</li>
<li>Porque admiro tus esfuerzos.</li>
<li>Porque me gusta tu sinceridad.</li>
<li>Porque cada conversación deja un recuerdo.</li>
<li>Porque me encanta tu compañía.</li>
<li>Porque haces que el tiempo pase rápido.</li>
<li>Porque tienes una manera única de sorprenderme.</li>
<li>Porque me gusta compartir mis logros contigo.</li>
<li>Porque disfruto conocer tus gustos.</li>
<li>Porque eres alguien a quien admiro.</li>
<li>Porque me encanta tu creatividad.</li>
<li>Porque haces especiales los pequeños detalles.</li>
<li>Porque disfruto nuestras risas.</li>
<li>Porque tienes una esencia maravillosa.</li>
<li>Porque me gusta cómo expresas tus sentimientos.</li>
<li>Porque eres parte de mi historia.</li>
<li>Porque me encanta descubrir cosas nuevas de ti.</li>
<li>Porque disfruto nuestros momentos tranquilos.</li>
<li>Porque me gusta tu manera de afrontar las cosas.</li>
<li>Porque eres una persona auténtica.</li>
<li>Porque me encanta cuando compartes tus alegrías.</li>
<li>Porque tienes una sonrisa inolvidable.</li>
<li>Porque admiro tu fortaleza.</li>
<li>Porque me gusta escucharte hablar de tus sueños.</li>
<li>Porque haces que los recuerdos sean especiales.</li>
<li>Porque disfruto cada instante compartido.</li>
<li>Porque tienes una forma bonita de demostrar cariño.</li>
<li>Porque me encanta tu manera de bromear.</li>
<li>Porque eres una gran compañera.</li>
<li>Porque me gusta tu forma de ver los detalles.</li>
<li>Porque disfruto nuestras conversaciones inesperadas.</li>
<li>Porque tienes una personalidad encantadora.</li>
<li>Porque me gusta compartir experiencias contigo.</li>
<li>Porque haces que sonría al recordar nuestros momentos.</li>
<li>Porque admiro tus ganas de salir adelante.</li>
<li>Porque me encanta tu manera de contar las cosas.</li>
<li>Porque eres importante en mi vida.</li>
<li>Porque disfruto cada nueva experiencia contigo.</li>
<li>Porque tienes una forma especial de alegrarme.</li>
<li>Porque me gusta cómo eres.</li>
<li>Porque valoro cada detalle tuyo.</li>
<li>Porque me encanta compartir mis días contigo.</li>
<li>Porque eres una persona que deja huellas bonitas.</li>
<li>Porque disfruto nuestras ocurrencias.</li>
<li>Porque me gusta descubrir tus pensamientos.</li>
<li>Porque admiro tus cualidades.</li>
<li>Porque me encanta tu manera de sonreír.</li>
<li>Porque haces que quiera crear más recuerdos.</li>
<li>Porque disfruto nuestras pequeñas locuras.</li>
<li>Porque tienes una forma especial de ser.</li>
<li>Porque me gusta celebrar tus logros.</li>
<li>Porque eres parte de mis momentos felices.</li>
<li>Porque disfruto compartir mis ideas contigo.</li>
<li>Porque me encanta tu manera de sorprenderme.</li>
<li>Porque eres alguien que vale muchísimo.</li>
<li>Porque me gusta cómo haces las cosas.</li>
<li>Porque admiro tu forma de enfrentar nuevos retos.</li>
<li>Porque disfruto cada una de nuestras historias.</li>

        </ol>
    `,

  "Nuestra Galería": `
    <h2>📸 Nuestros recuerdos</h2>
    <p>Cada fotografía guarda una historia. 💗</p>

    <div class="galeria">
        <img src="img/imagenes.jpg" alt="Recuerdo 1">
        <img src="img/foto2.jpg" alt="Recuerdo 2">
        <img src="img/foto3.jpg" alt="Recuerdo 3">
        <img src="img/foto4.jpg" alt="Recuerdo 4">
    </div>
`,
};

tarjetas.forEach(tarjeta => {
    tarjeta.style.cursor = "pointer";

    tarjeta.addEventListener("click", () => {
        const titulo = tarjeta.querySelector("h2").textContent;

        const ventana = document.createElement("div");
        ventana.className = "ventana-modal";

        ventana.innerHTML = `
            <div class="contenido-modal">
                ${contenido[titulo]}
                <button class="cerrar-modal">Cerrar ✖️</button>
            </div>
        `;

        document.body.appendChild(ventana);
        // Ampliar fotografías al hacer clic
ventana.querySelectorAll(".galeria img").forEach(imagen => {
    imagen.style.cursor = "zoom-in";

    imagen.addEventListener("click", () => {
        const visor = document.createElement("div");
        visor.className = "visor-imagen";

        visor.innerHTML = `
            <img src="${imagen.src}" alt="${imagen.alt}">
            <button class="cerrar-visor">✖️</button>
        `;

        document.body.appendChild(visor);

        visor.addEventListener("click", () => {
            visor.remove();
        });
    });
});

        ventana.querySelector(".cerrar-modal")
            .addEventListener("click", () => ventana.remove());

        ventana.addEventListener("click", e => {
            if (e.target === ventana) ventana.remove();
        });
    });
});
// Corazones flotantes
function crearCorazon() {
    const corazon = document.createElement("span");

    corazon.className = "corazon-flotante";
    corazon.textContent = "♥️";

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 8000);
}

setInterval(crearCorazon, 700);
// Botón para cambiar el modo oscuro
const botonModo = document.getElementById("modoOscuro");

botonModo.addEventListener("click", () => {
    document.body.classList.toggle("modo-claro");

    if (document.body.classList.contains("modo-claro")) {
        botonModo.textContent = "Modo Oscuro";
    } else {
        botonModo.textContent = "Modo Claro";
    }
});
// Reproductor de música
const musica = new Audio("musica/cancion.mp3");
musica.addEventListener("error", () => {
    console.log("Error al cargar el archivo de música");
});

musica.addEventListener("canplay", () => {
    console.log("La música está lista para reproducirse");
});

musica.loop = true;
musica.addEventListener("play", () => {
    botonMusica.textContent = "⏸️ Pausar música 🎵";
});

musica.addEventListener("pause", () => {
    botonMusica.textContent = "🎵 Activar música";
});

const botonMusica = document.getElementById("musica");

botonMusica.addEventListener("click", () => {
    if (musica.paused) {
     musica.play().catch(error => {
    console.error("No se pudo reproducir:", error);
});
    } else {
        musica.pause();
        botonMusica.textContent = "🎵 Activar música";
    }
});