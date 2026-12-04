import { supabase } from "../config/supabase-config.js";

const formularioLogin = document.querySelector(".formulario-auth");
const botonGoogle = document.querySelector(".boton-google");

if (formularioLogin) {
    formularioLogin.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        // Iniciar sesión con Email y Contraseña en Supabase
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        });

        if (error) {
            console.error("Error al iniciar sesión:", error.message);
            alert("Credenciales incorrectas o usuario no encontrado.");
        } else {
            console.log("Inicio de sesión exitoso:", data.user);
            // Redirigir a la vista principal
            window.location.href = "home.html";
        }
    });
}

if (botonGoogle) {
    botonGoogle.addEventListener("click", async () => {
        // Iniciar sesión con Google en Supabase
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin + "/html/home.html" // Redirección tras autenticar
            }
        });

        if (error) {
            console.error("Error con la autenticación de Google:", error.message);
        }
    });
}