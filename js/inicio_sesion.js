/* ==========================================================================
   Lógica de inicio_sesion.html
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('formInicioSesion');

    // Evita que el formulario recargue la página al enviarse
    // (todavía no hay un servidor que procese los datos).
    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();
    });
});
