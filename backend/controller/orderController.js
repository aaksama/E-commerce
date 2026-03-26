const orderModel=require('../modal/order.modal.js')
const productModal=require('../modal/productModal.js')

async function createOrder(req,res) {
    try{
    const card = req.body.cart;
     let productItems= [];

    for(let item of card){
        console.log(item);
        const product = await productModal.findById({_id: item._id})
        console.log("Product",product)

        if(!product){
        return res.status(404).json({
            message: "product not found"
        });

    }
    productItems.push(product._id)
    }
    console.log(productItems)
    
    const cardprice = card.reduce((accumulator, currentValue) =>{
        return accumulator + parseInt(currentValue.price);
    },0)
    console.log("card",cardprice)

    const order = await orderModel.create({
        product: productItems,
        user:req.isUser._id,
        total:cardprice,
    });
    console.log(order);

    return res.status(201).json({
        message: "Order created successfully",
        order,
    })
    }catch(error){
        console.log(error);
    }
}
module.exports={createOrder}