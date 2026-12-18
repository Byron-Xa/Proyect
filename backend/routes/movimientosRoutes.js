const express = require('express');
const router = express.Router();
const movimientosController = require('../controllers/movimientosController');
const verifyToken = require('../middlewares/authMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const checkRole = require('../middlewares/rolMiddleware');

router.post('/', verifyToken, sucursalMiddleware, checkRole('movimientos'), movimientosController.createMovimiento);
router.get('/', verifyToken, sucursalMiddleware, checkRole('movimientos'), movimientosController.getMovimientos);
router.get('/estadisticas', verifyToken, sucursalMiddleware, checkRole('movimientos'), movimientosController.getEstadisticasMovimientos);
router.get('/pdf/:id', verifyToken, sucursalMiddleware, checkRole('movimientos'), movimientosController.getPdfMovimientos);

module.exports = router;