const express = require('express');
const sql = require('mssql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// CONFIGURACIÓN DE TU SQL SERVER
const dbConfig = {
    user: 'sa', 
    password: 'Loko123_123_', 
    server: 'localhost', 
    database: 'SistemaUsuarios',
    options: {
        encrypt: false, 
        trustServerCertificate: true 
    }
};

// --- RUTA: REGISTRO ---
app.post('/register', async (req, res) => {
    const fullname = req.body.fullname ? req.body.fullname.trim() : '';
    const email = req.body.email ? req.body.email.trim() : '';
    const password = req.body.password ? req.body.password.trim() : '';

    try {
        let pool = await sql.connect(dbConfig);
        await pool.request()
            .input('fullname', sql.NVarChar, fullname)
            .input('email', sql.NVarChar, email)
            .input('password', sql.NVarChar, password)
            .query('INSERT INTO Usuarios (fullname, email, password) VALUES (@fullname, @email, @password)');
        
        res.status(200).send({ message: 'Registro correcto' });
    } catch (err) {
        console.error(err);
        res.status(500).send({ error: err.message });
    }
});

// --- RUTA: LOGIN ---
app.post('/login', async (req, res) => {
    const username = req.body.user ? req.body.user.trim() : '';
    const password = req.body.password ? req.body.password.trim() : '';

    console.log(`Intentando conectar con: Usuario[${username}] Clave[${password}]`);

    try {
        let pool = await sql.connect(dbConfig);
        const result = await pool.request()
            .input('username', sql.NVarChar, username)
            .input('password', sql.NVarChar, password)
            .query(`
                SELECT * FROM Usuarios 
                WHERE (LTRIM(RTRIM(fullname)) = @username OR LTRIM(RTRIM(email)) = @username) 
                AND LTRIM(RTRIM(password)) = @password
            `);

        if (result.recordset.length > 0) {
            console.log("¡Acceso concedido!");
            res.status(200).send({ message: 'Acceso concedido, entrando...' });    
        } else {
            res.status(401).send({ message: 'Usuario o contraseña incorrectos' });
        }
    } catch (err) {
        console.error("Error en la base de datos:", err);
        res.status(500).send({ error: err.message });
    }
});

// --- RUTA: CONTACTO (CORREGIDA PARA GUARDAR SIEMPRE) ---
app.post('/api/contacto', async (req, res) => {
    const nombre = req.body.nombre ? req.body.nombre.trim() : 'Sin Nombre';
    const correo = req.body.correo ? req.body.correo.trim() : 'Sin Correo';
    const mensaje = req.body.mensaje ? req.body.mensaje.trim() : 'Sin Mensaje';

    console.log("Servidor recibió datos de contacto:", { nombre, correo, mensaje });

    try {
        let pool = await sql.connect(dbConfig);
        await pool.request()
            .input('nombre', sql.NVarChar, nombre)
            .input('correo', sql.NVarChar, correo)
            .input('mensaje', sql.NVarChar, mensaje)
            .query('INSERT INTO MensajesContacto (Nombre, Correo, Mensaje, Fecha) VALUES (@nombre, @correo, @mensaje, GETDATE())');

        res.status(200).send({ message: 'Mensaje guardado correctamente' });
    } catch (err) {
        console.error("Error al guardar mensaje de contacto:", err);
        res.status(500).send({ error: err.message });
    }
});

app.listen(3000, () => console.log('🚀 Servidor corriendo en http://localhost:3000'));