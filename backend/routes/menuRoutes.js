const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const verifyToken = require('../middlewares/authMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const checkRole = require('../middlewares/rolMiddleware');

router.get('/', verifyToken, sucursalMiddleware, checkRole('menu'), menuController.getMenu);
router.post('/', verifyToken, sucursalMiddleware, checkRole('menu'), menuController.createMenu);
router.put('/:id', verifyToken, sucursalMiddleware, checkRole('menu'), menuController.updateMenu);
router.delete('/:id', verifyToken, sucursalMiddleware, checkRole('menu'), menuController.deleteMenu);

module.exports = router;