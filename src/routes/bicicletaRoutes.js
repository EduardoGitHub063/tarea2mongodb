const express = require('express');
const router = express.Router();
const bicicletaController = require('../controllers/bicicletaController');

// Definir rutas de la API
router.get('/bicicletas', bicicletaController.getAllBicicletas);
router.get('/bicicletas/:id', bicicletaController.getBicicletaById);
router.post('/bicicletas', bicicletaController.createBicicleta);
router.put('/bicicletas/:id', bicicletaController.updateBicicleta);
router.delete('/bicicletas/:id', bicicletaController.deleteBicicleta);

module.exports = router;