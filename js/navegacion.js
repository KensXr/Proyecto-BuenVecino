/* ==========================================================================
   Navegación compartida por las páginas del sitio:
   1. Abre y cierra el menú móvil con el botón de hamburguesa.
   2. Agrega una sombra a la barra superior al hacer scroll
      (solo en las páginas cuya barra tiene id="topNav").
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- 1. Menú móvil ---------- */
    const botonMenu = document.getElementById('mobileMenuBtn');
    const menuMovil = document.getElementById('mobileNav');

    if (botonMenu && menuMovil) {
        const icono = botonMenu.querySelector('.material-symbols-outlined');

        // Muestra el menú, cambia el ícono a "X" y bloquea el scroll del fondo
        function abrirMenu() {
            menuMovil.classList.remove('hidden');
            menuMovil.classList.add('flex');
            icono.textContent = 'close';
            document.body.style.overflow = 'hidden';
        }

        // Oculta el menú, regresa el ícono de hamburguesa y libera el scroll
        function cerrarMenu() {
            menuMovil.classList.add('hidden');
            menuMovil.classList.remove('flex');
            icono.textContent = 'menu';
            document.body.style.overflow = 'auto';
        }

        botonMenu.addEventListener('click', () => {
            if (menuMovil.classList.contains('flex')) {
                cerrarMenu();
            } else {
                abrirMenu();
            }
        });

        // Al elegir una opción del menú, este se cierra
        menuMovil.querySelectorAll('a').forEach((enlace) => {
            enlace.addEventListener('click', cerrarMenu);
        });
    }

    /* ---------- 2. Sombra de la barra superior ---------- */
    const barraSuperior = document.getElementById('topNav');

    if (barraSuperior) {
        window.addEventListener('scroll', () => {
            barraSuperior.classList.toggle('ambient-shadow', window.scrollY > 10);
        });
    }
});
