const express = require('express');
const authController = require("../controller/authController.js")
const upload = require("../config/multerConfig.js")
const authMiddleware = require("../middleware/auth.middleware")

const router = express.Router();

router.post('/post', upload.none(),authController.userRegister);

router.post('/login', upload.none(),authController.userLogin);

router.route("/getUserData").get(authMiddleware.userMiddleware, authController.getUserDetails);

module.exports = router;