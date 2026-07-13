/*===================================
    Controladores de autenticacion
===================================*/

import connection from "../database/db.js";
import bcrypt from "bcrypt";

/////////////////
// Vista Login
export const loginView = (req, res) => {
    res.render("login", {
        title: "Login",
        about: "Introduci tu email y password"
    })
}


/////////////////
// Obtener usuarios admin
export const getAdminUser = async (req, res) => {
    // TODO crear modelo de usuarios!!

    console.log("[login] getAdminUser iniciado");

    try {
        // Vamos a recibir los datos que me envia el form del login
        const { email, password } = req.body;
        console.log("[login] body:", req.body);

        // Evitamos consulta innecesaria
        if (!email || !password) {
            console.log("[login] faltan campos");
            return res.render("login", {
                title: "Login",
                about: "Introduci tu email y password",
                error: "Todos los campos son obligatorios"
            });
        }

        // Bcrypt 1 -> Pedir solo el usuario que exista con ese email (correo)
        const sql = "SELECT * FROM usuarios WHERE correo = ?";
        console.log("[login] ejecutando query", sql, email);
        const [rows] = await connection.query(sql, [email]);
        console.log("[login] query result rows length:", rows.length);

        if (rows.length === 0) {
            console.log("[login] usuario no encontrado");
            return res.render("login", {
                title: "Login",
                about: "Introduci tu email y password",
                error: "Credenciales incorrectas"
            });
        }
        
        const user = rows[0];
        console.table(user);

        // Bcrypt 2 -> Traemos el password del req.body y comprobamos si su hasheo es el mismo que el de la BBDD
        console.log("[login] comparando contraseñas");
        const match = await bcrypt.compare(password, user.contrasena);
        console.log("[login] bcrypt.compare result:", match);
        
        // Si los passwords hasheados coinciden, match es true y pasamos a crear la sesion y redirigir
        if (match) {
            console.log("[login] credenciales validas, creando sesion");
            // Guardamos una sesion
            req.session.user = {
                id: user.id,
                email: user.correo
            }
    
            // Con la sesion creada, redirigimos, ahora si al dashboard
            res.redirect("/dashboard/index");

        } else {
            console.log("[login] contraseña incorrecta");
            return res.render("login", {
                title: "Login",
                about: "Introduci tu email y password",
                error: "Contraseña incorrecta"
            })
        }

    } catch (error) {
        console.log("[login] error:", error);

        return res.status(500).render("login", {
            title: "Login",
            about: "Introduci tu email y password",
            error: "Error interno del servidor"
        });
    }
}


/////////////////
// Destruir sesion
export const destroySession = (req, res) => {
    req.session.destroy((err) => {

        if (err) {
            console.error("Error al destruir la sesion: ", err);

            return res.status(500).json({
                message: "Error al cerrar sesion"
            })
        }

        res.redirect("/login");
    })
}