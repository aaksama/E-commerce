const express = require('express');
const upload = require('../config/multerConfig');
const authmiddleware = require('../middleware/auth.middleware')
const productController = require('../controller/productController')

const router = express.Router();

router.post("/create",upload.single('image'),authmiddleware.userMiddleware, productController.productCreateController );

module.exports = router;