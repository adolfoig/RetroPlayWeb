// Sesiones y seguridad
import { supabase } from '../config/supabase-config.js';

/**
 * Obtiene el usuario autenticado actualmente en la sesión.
 * @returns {Promise<Object|null>} El usuario de Supabase Auth o null si no hay sesión.
 */
export async function obtenerUsuarioActual() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) return null;
    return user;
}

/**
 * Guardián de ruta para páginas protegidas (ej. home.html).
 * Redirige al login (index.html) si el usuario NO está autenticado.
 */
export async function requerirAutenticacion() {
    const usuario = await obtenerUsuarioActual();
    if (!usuario) {
        // Si no hay sesión activa, expulsar a la página de login
        window.location.href = '../index.html';
    }
    return usuario;
}

/**
 * Guardián de ruta para páginas públicas de auth (login / registro).
 * Redirige a home.html si el usuario YA tiene una sesión activa.
 */
export async function redirigirSiAutenticado() {
    const usuario = await obtenerUsuarioActual();
    if (usuario) {
        // Si ya inició sesión, redirigir al menú principal
        window.location.href = 'home.html';
    }
}

/**
 * Cierra la sesión activa del usuario y redirige al inicio.
 */
export async function cerrarSesion() {
    const { error } = await supabase.auth.signOut();
    if (error) {
        console.error("Error al cerrar sesión:", error.message);
        throw error;
    }
    window.location.href = '../index.html';
}