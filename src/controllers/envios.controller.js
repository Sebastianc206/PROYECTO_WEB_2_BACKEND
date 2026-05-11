const pool = require('../config/db');

// Obtener todos los envíos
const obtenerEnvios = async (req, res) => {
    try {
        // En un escenario real, harías: const result = await pool.query('SELECT * FROM envios');
        // Usamos datos mockeados temporalmente para que puedas probar el frontend
        const enviosMock = [
            { id: 1, destino: 'Ciudad de Guatemala', estado: 'En tránsito', tracking: 'SK-12345' },
            { id: 2, destino: 'Quetzaltenango', estado: 'Entregado', tracking: 'SK-98765' }
        ];
        res.status(200).json(enviosMock);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener los envíos' });
    }
};

// Crear un nuevo envío
const crearEnvio = async (req, res) => {
    try {
        const { destino, peso, destinatario } = req.body;
        
        // Aquí harías el INSERT a la base de datos
        // const result = await pool.query('INSERT INTO envios (destino, peso) VALUES ($1, $2) RETURNING *', [destino, peso]);

        res.status(201).json({ 
            message: 'Envío registrado exitosamente',
            datosRecibidos: { destino, peso, destinatario }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al crear el envío' });
    }
};

module.exports = {
    obtenerEnvios,
    crearEnvio
};