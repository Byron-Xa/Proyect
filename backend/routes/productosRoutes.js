const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productosController');
const verifyToken = require('../middlewares/authMiddleware');
const checkRole = require('../middlewares/rolMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.get('/proveedor/:proveedor_id', verifyToken, sucursalMiddleware, checkRole('productos'), productosController.getProductoByProveedor);
router.get('/', verifyToken, sucursalMiddleware, checkRole('productos'), productosController.getProductos);
router.get('/stats', verifyToken, sucursalMiddleware, checkRole('productos'), productosController.getStatsProductos);
router.post('/', verifyToken, sucursalMiddleware, checkRole('productos'), upload.single('imagen'), productosController.createProducto);
router.put('/:id', verifyToken, sucursalMiddleware, checkRole('productos'), upload.single('imagen'), productosController.updateProducto);
router.delete('/:id', verifyToken, sucursalMiddleware, checkRole('productos'), productosController.deleteProducto);
router.get('/pdf', verifyToken, sucursalMiddleware, checkRole('productos'), productosController.generarPDFProductos);
router.get('/pdf/:id', verifyToken, sucursalMiddleware, checkRole('productos'), productosController.generarPDFProductosIndividual);

module.exports = router;