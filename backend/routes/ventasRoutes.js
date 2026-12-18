const express = require('express');
const router = express.Router();
const ventasController = require('../controllers/ventasController');
const verifyToken = require('../middlewares/authMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const checkRole = require('../middlewares/rolMiddleware');

router.post('/', verifyToken, sucursalMiddleware, checkRole('ventas'), ventasController.createVenta);
router.get('/', verifyToken, sucursalMiddleware, checkRole('ventas'), ventasController.getVenta);
router.get('/:id', verifyToken, sucursalMiddleware, checkRole('ventas'), ventasController.getDetalleVenta);
router.delete('/:id', verifyToken, sucursalMiddleware, checkRole('ventas'), ventasController.deleteVenta);
router.put('/:id', verifyToken, sucursalMiddleware, checkRole('ventas'), ventasController.updateVenta);
router.get('/pdf/:id', verifyToken, sucursalMiddleware, checkRole('ventas'), ventasController.getPdfVentas);

module.exports = router;