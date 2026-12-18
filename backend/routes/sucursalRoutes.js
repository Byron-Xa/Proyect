const express = require('express');
const router = express.Router();
const sucursalController = require('../controllers/sucursalController');
const verifyToken = require('../middlewares/authMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const checkRole = require('../middlewares/rolMiddleware');

router.get('/siguiente-codigo', verifyToken, sucursalMiddleware, checkRole('sucursal'), sucursalController.siguienteCodigo);
router.get('/', verifyToken, sucursalMiddleware, checkRole('sucursal', 'usuarios'), sucursalController.getSucursal);
router.post('/', verifyToken, sucursalMiddleware, checkRole('sucursal'), sucursalController.createSucursal);
router.put('/:id/estado', verifyToken, sucursalMiddleware, checkRole('sucursal'), sucursalController.cambiarEstadoSucursal)
router.put('/:id', verifyToken, sucursalMiddleware, checkRole('sucursal'), sucursalController.updateSucursal);
router.delete('/:id', verifyToken, sucursalMiddleware, checkRole('sucursal'), sucursalController.deleteSucursal);
module.exports = router;