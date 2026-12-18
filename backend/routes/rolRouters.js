const express = require('express');
const router = express.Router();
const roleController = require('../controllers/rolController');
const verifyToken = require('../middlewares/authMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const checkRole = require('../middlewares/rolMiddleware');

router.get('/', verifyToken, sucursalMiddleware, checkRole('roles', 'usuarios'), roleController.getRoles);
router.post('/', verifyToken, sucursalMiddleware, checkRole('roles'), roleController.createRoles);
router.put('/:id', verifyToken, sucursalMiddleware, checkRole('roles'), roleController.updateRoles);
router.delete('/:id', verifyToken, sucursalMiddleware, checkRole('roles'), roleController.deleteRoles);

module.exports = router;