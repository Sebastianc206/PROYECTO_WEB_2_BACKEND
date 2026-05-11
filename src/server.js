require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Importar rutas
const enviosRoutes = require('./routes/envios.routes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors({
    origin: process.env.FRONTEND_URL, // Permite peticiones desde tu React
    credentials: true
}));
app.use(express.json()); // Permite leer req.body en formato JSON

// Registrar rutas
app.use('/api/envios', enviosRoutes);

// Ruta de prueba de salud del servidor
app.get('/', (req, res) => {
    res.send('API de SkyShip Express funcionando correctamente 🚀');
});

// Levantar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor backend corriendo en el puerto ${PORT}`);
});