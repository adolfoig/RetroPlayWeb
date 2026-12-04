import { requerirAutenticacion, cerrarSesion } from '../services/authService.js';

document.addEventListener('DOMContentLoaded', async () => {
    // Comprueba la sesión. Si no hay usuario, lo saca al login automáticamente.
    const usuario = await requerirAutenticacion();
    
    console.log("Bienvenido a RetroPlay:", usuario.email);

    // Evento para el botón de cerrar sesión
    const botonLogout = document.getElementById("btn-logout");
    if (botonLogout) {
        botonLogout.addEventListener("click", () => cerrarSesion());
    }
});