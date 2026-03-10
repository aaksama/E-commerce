const userModal = require ('../modal/userModal')
const uploadOnCloudinary = require ('../config/cloudinary')
 
async function productCreateController(req,res){

    const {name,price} = req.body;
    if(!name || !price){
        return res.status(403).json({
            message:"pathau asabaii"
        })
    }

    console.log(req.file)
    console.log(name,price)

    const imageUrl = await uploadOnCloudinary(req.file.path)
    console.log(imageUrl)

}

module.exports = {productCreateController};