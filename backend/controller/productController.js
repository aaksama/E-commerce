const productModel=require('../modal/productModal.js')
const uploadOnCloudinary=require('../config/cloudinary')

async function productUpload(req,res) {
  console.log(req.body);
   
     const {name,price}=req.body;
     console.log(name);
     console.log(price)
    if(!name || !price){
        return res.status(403).json({
            message:'name or price is missing'
        })
    }
    const imageUrl=await uploadOnCloudinary(req.file.path)
    const product=await productModel.create({
      name,
      price,
      imageUrl
    })
    res.status(201).json({
      message:'Product Added Successfully',
      product
    })
}

async function getProduct(req,res) {
  const product=await productModel.find({})
  res.status(200).json({
    message:'Product Fetch Successfully',
    product
  }) 
}

module.exports={productUpload,getProduct}