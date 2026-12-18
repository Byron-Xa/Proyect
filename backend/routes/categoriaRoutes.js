const express = require('express');
const router = express.Router();
const categoriaController = require('../controllers/categoriaController');
const verifyToken = require('../middlewares/authMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const checkRole = require('../middlewares/rolMiddleware');

router.get('/', verifyToken, sucursalMiddleware, checkRole('categorias'), categoriaController.getCategorias);
router.post('/', verifyToken, sucursalMiddleware, checkRole('categorias'), categoriaController.createCategoria);
router.put('/:id', verifyToken, sucursalMiddleware, checkRole('categorias'), categoriaController.updateCategoria);
router.delete('/:id', verifyToken, sucursalMiddleware, checkRole('categorias'), categoriaController.deleteCategoria);    

module.exports = router;