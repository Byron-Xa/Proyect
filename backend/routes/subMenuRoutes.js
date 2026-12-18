const express = require('express');
const router = express.Router();
const subMenuController = require('../controllers/subMenuController');
const verifyToken = require('../middlewares/authMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const checkRole = require('../middlewares/rolMiddleware');

router.get('/menu/:id', verifyToken, sucursalMiddleware, checkRole('menu'), subMenuController.getSubmenusByMenu);
router.post('/', verifyToken, sucursalMiddleware, checkRole('menu'), subMenuController.createSubmenu);
router.put('/menu/:id', verifyToken, sucursalMiddleware, checkRole('menu'), subMenuController.updateSubmenu);
router.delete('/:id', verifyToken, sucursalMiddleware, checkRole('menu'), subMenuController.deleteSubmenu);

module.exports = router;