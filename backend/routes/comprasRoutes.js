const express = require('express');
const router = express.Router();
const comprasController = require('../controllers/comprasController');
const verifyToken = require('../middlewares/authMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const checkRole = require('../middlewares/rolMiddleware');

router.post('/', verifyToken, sucursalMiddleware, checkRole('compras'), comprasController.createCompra);
router.get('/', verifyToken, sucursalMiddleware, checkRole('compras'), comprasController.getCompra);
router.get('/:id', verifyToken, sucursalMiddleware, checkRole('compras'), comprasController.getDetalleCompra);
router.delete('/:id', verifyToken, sucursalMiddleware, checkRole('compras'), comprasController.deleteCompra);
router.put('/:id', verifyToken, sucursalMiddleware, checkRole('compras'), comprasController.updateCompra);
router.get('/pdf/:id', verifyToken, sucursalMiddleware, checkRole('compras'), comprasController.getPdfCompras);

module.exports = router;