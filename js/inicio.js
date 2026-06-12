document.addEventListener("DOMContentLoaded", function () {

    const marcoPrincipal = document.getElementById("marcoPrincipal");
    const tituloContenido = document.getElementById("tituloContenido");
    const botones = document.querySelectorAll("[data-page]");

    botones.forEach(function (boton) {

        boton.addEventListener("mouseenter", function () {
            boton.classList.add("boton-hover-js");
        });

        boton.addEventListener("mouseleave", function () {
            boton.classList.remove("boton-hover-js");
            boton.classList.remove("boton-presionado-js");
        });

        boton.addEventListener("focus", function () {
            boton.classList.add("boton-hover-js");
        });

        boton.addEventListener("click", function () {
            const pagina = boton.dataset.page;
            const titulo = boton.dataset.title || boton.textContent.trim();

            
            function toggleDropdown() {
            document.getElementById('perfilDropdown').classList.toggle('abierto');
        }

        document.addEventListener('click', function(e) {
            const header = document.getElementById('perfilHeader');
            if (!header.contains(e.target)) {
                document.getElementById('perfilDropdown').classList.remove('abierto');
            }
        });
        
            if (marcoPrincipal) marcoPrincipal.src = pagina;

           
            if (tituloContenido) tituloContenido.textContent = titulo;

            botones.forEach(function (otroBoton) {
                otroBoton.classList.remove("activo");
            });

            boton.classList.add("activo");
        });
    });
});
