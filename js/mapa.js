/* ==========================================================================
   Mapa de menu_mapa.html (Leaflet + OpenStreetMap).
   Requiere que leaflet.js se cargue antes que este archivo.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Coordenadas de "El Rinconcito", La Piedad, Michoacán, México
    const destino = [20.3478, -102.0231];
    const zoomInicial = 15;

    const mapa = L.map('map-canvas', {
        zoomControl: false,
        attributionControl: true
    }).setView(destino, zoomInicial);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(mapa);

    // Marcador personalizado (su apariencia está en css/menu_mapa.css)
    const iconoDestino = L.divIcon({
        className: '',
        html: '<div class="marcador-destino"><span class="material-symbols-outlined">storefront</span></div>',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
    });

    L.marker(destino, { icon: iconoDestino }).addTo(mapa)
        .bindPopup('<strong>El Rinconcito</strong><br>Av. Mariano Jimenez 123, Centro, La Piedad');

    // Botones personalizados de zoom y ubicación
    document.getElementById('map-zoom-in').addEventListener('click', () => mapa.zoomIn());
    document.getElementById('map-zoom-out').addEventListener('click', () => mapa.zoomOut());
    document.getElementById('map-locate').addEventListener('click', () => mapa.setView(destino, zoomInicial));
});
