const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const API_URL = "http://www.raydelto.org/agenda.php";

app.get("/contactos", async (req, res) => {
    try {
        const response = await axios.get(API_URL);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener los contactos",
            error: error.message
        });
    }
});

app.post("/contactos", async (req, res) => {
    try {
        const nuevoContacto = req.body;
        const response = await axios.post(API_URL, nuevoContacto);

        res.json({
            mensaje: "Contacto guardado correctamente",
            respuesta: response.data
        });
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al guardar el contacto",
            error: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});