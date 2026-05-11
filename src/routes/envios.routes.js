const express = require('express');
const router = express.Router();
const { obtenerEnvios, crearEnvio } = require('../controllers/envios.controller');

// Ruta: GET /api/envios
router.get('/', obtenerEnvios);

// Ruta: POST /api/envios
router.post('/', crearEnvio);

module.exports = router;