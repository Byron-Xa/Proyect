const express = require('express');
const router = express.Router();
const indexController = require('../controllers/indexController');
const verifyToken = require('../middlewares/authMiddleware');
const sucursalMiddleware = require('../middlewares/sucursalMiddleware');
const checkRole = require('../middlewares/rolMiddleware');

router.get('/', verifyToken, sucursalMiddleware, checkRole('index'), indexController.getDashboard);

module.exports = router;