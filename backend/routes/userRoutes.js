const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const verifyToken = require('../middlewares/authMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const checkRole = require('../middlewares/rolMiddleware');

router.get('/me', verifyToken, sucursalMiddleware, checkRole('usuarios', 'informacion_cuenta'), userController.getMe);
router.put('/me', verifyToken, sucursalMiddleware, checkRole('usuarios', 'dato_personal'), userController.updateMe);
router.put('/me/password', verifyToken, sucursalMiddleware, checkRole('usuarios', 'cambiar_contraseña'), userController.PasswordActualizando);

router.get('/stats', verifyToken, sucursalMiddleware, checkRole('usuarios'), userController.getUsersActivos);
router.get('/', verifyToken, sucursalMiddleware, checkRole('usuarios'), userController.getUsers);
router.post('/', verifyToken, sucursalMiddleware, checkRole('usuarios'), userController.createUser);
router.put('/:id', verifyToken, sucursalMiddleware, checkRole('usuarios'), userController.updateUser);
router.delete('/:id', verifyToken, sucursalMiddleware, checkRole('usuarios'), userController.deleteUser);

module.exports = router;