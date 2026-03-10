const jwt = require("jsonwebtoken")

const userModal = require("../modal/userModal")

const userMiddleware = async (req, res, next) => {
    try{
        const token = req.cookies.token;

        if(!token){
            return res.status(401).json({message : "token not found"});
        }


        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        console.log(decoded);
 
        const userId = decoded.userId;

        if(userId){
            const userData = await userModal.findOne({ _id: userId}, "-password");
            console.log(userData);
            if (userData) {
                req.isUser = userData;
                return next();
            }
            return res.status(404).json({message: "user nai vetiyana"});
        }
        return res.status(404).json({mesagae: "Invalid user Access tried"});
        
    }catch (error){
        console.log("error",error)
    }
    
}

module.exports = {userMiddleware}