const userModal = require('../modal/userModal')
const bcrypt = require('bcryptjs');

const userRegister = async (req,res) => {
    try{
        console.log(req.body);
         const{name,phone,password}=req.body;
         const isPresent = await userModal.findOne({phone});
        if (isPresent) {
            return res.status(403).json({ message: "user already exists"});
        }    
        const newUser = await userModal.create({
            name,
            phone,
            password
        })
        console.log("Aayo")

        await newUser.save();
        console.log("Aayo")

        const token = await newUser.generateToken();
        console.log(token);

        res.cookie("token", token,{
            httpOnly: true,
            sameSite: 'strict'
        })

         return res.status(201).json({message:"login successfully!", token})


         
     } catch(error){
        console.log("internal Server Error",error);
    }
}

const userLogin = async (req,res) => {
    try{
        console.log(req.body)
         const{email,password}=req.body;
         const isPresent = await userModal.findOne({email: email});
        if (!isPresent) {
            return res.status(404).json("user doesnot exists")
           
        }    
        const match = await bcrypt.compare(password, isPresent.password)
        if(!match){
            return res.status(400).json("invalid credentials")

        }
        const token = await isPresent.generateToken()
        console.log(token);

        res.cookie("token", token,{
            httpOnly: true,
            sameSite: 'strict'
        })

         return res.status(200).json({message:"login successfully!", token, isPresent})
     } catch(error){
        console.log("internal Server Error",error);
    }
}

async function getUserDetails(req, res){
    try{
        console.log("hello")
        console.log(req.isUser)
        return res.status(200).json({messaga: "user fetched", user:req.isUser})
    }catch(error){
        console.log("Internal server error", error)

    }
}

module.exports = { userRegister, userLogin, getUserDetails };