import { supabase } from "../config/supabase-config.js";

const formularioRegistro = document.querySelector(".auth-form");

if (formularioRegistro) {
    formularioRegistro.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        const username = document.getElementById("username")?.value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        // Registrar usuario en Supabase Auth
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    full_name: username // Se guarda en raw_user_meta_data
                }
            }
        });

        if (error) {
            console.error("Error en el registro:", error.message);
            alert("Hubo un error al registrarse: " + error.message);
        } else {
            console.log("Usuario registrado con éxito:", data.user);
            alert("Registro completado. Por favor, verifica tu correo si es necesario.");
            window.location.href = "../index.html";
        }
    });
}