const express=require('express')
const authMiddlewares=require('../middleware/auth.middleware')
const orderController=require('../controller/orderController')

const router=express.Router()

router.post('/createOrder',authMiddlewares.authMiddleware,orderController.createOrder)

module.exports=router