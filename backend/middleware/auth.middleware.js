const jwt=require('jsonwebtoken')
const userModel=require('../modal/userModal')
async function authMiddleware(req,res,next) {
    try {
        console.log("call vako xa");
        const token=req.cookies.token
        if(!token){
            res.status(401).json({
                message:'Unathorized,token is missing'
            })
        }
        const decoded=jwt.verify(token,process.env.JWT_SECRET_KEY)
        const userId=decoded.userId
        console.log(userId)
        if(userId){
            const userData=await userModel.findOne({_id:userId},"-password")
            console.log(userData)
            if(userData){
                req.isUser=userData
                return next()
            }
             res.status(404).json({
                message:'User not found'
            })
        }
         res.status(404).json({
            message:'User is not access'
        })
    } catch (error) {
        console.log('Internal server error',error)
    }
    
}
module.exports={authMiddleware}