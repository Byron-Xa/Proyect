const express = require('express');
const router = express.Router();
const reportesProductosController = require('../controllers/reportesProductosController');
const verifyToken = require('../middlewares/authMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const checkRole = require('../middlewares/rolMiddleware');

router.get('/productos', verifyToken, sucursalMiddleware, checkRole('repproductos'), reportesProductosController.getProductos);
router.get('/productos/categoria', verifyToken, sucursalMiddleware, checkRole('repproductos'), reportesProductosController.getByCategoria);
router.get('/productos/mes', verifyToken, sucursalMiddleware, checkRole('repproductos'), reportesProductosController.getByMes);
router.get('/productos/stock', verifyToken, sucursalMiddleware, checkRole('repproductos'), reportesProductosController.getStock);
router.get('/productos/stock_bajo', verifyToken, sucursalMiddleware, checkRole('repproductos'), reportesProductosController.getStockBajo);

module.exports = router;