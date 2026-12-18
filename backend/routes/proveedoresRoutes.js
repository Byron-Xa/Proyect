const express = require('express');
const router = express.Router();
const proveedorController = require('../controllers/proveedorController');
const verifyToken = require('../middlewares/authMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const checkRole = require('../middlewares/rolMiddleware');

router.get('/', verifyToken, sucursalMiddleware, checkRole('proveedores'), proveedorController.getProveedores);
router.post('/', verifyToken, sucursalMiddleware, checkRole('proveedores'), proveedorController.createProveedor);
router.put('/:id', verifyToken, sucursalMiddleware, checkRole('proveedores'), proveedorController.updateProveedor);
router.delete('/:id', verifyToken, sucursalMiddleware, checkRole('proveedores'), proveedorController.deleteProveedor);

module.exports = router;