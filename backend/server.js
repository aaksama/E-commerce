require('dotenv').config()
const express = require('express');
const cors = require('cors');
const mongoose=require('mongoose')
const userRouter=require('./router/userRouter')
const productRouter = require('./router/productRouter');
const dns=require('dns')
dns.setServers(['8.8.8.8','8.8.4.4'])
const cookieParser = require('cookie-parser')


const app = express();
const corsOptions = {
    origin: ['http://localhost:5173'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
};

app.use(cors(corsOptions));

app.use(cookieParser());

app.use(express.json());

// http://localhost:3000/api/product/create
app.use('/api/auth',userRouter)
app.use('/api/product', productRouter);

mongoose.connect(process.env.MONGODBURL).then(()=>{
    console.log("Data base connected successfully");
}).catch((error)=>{
    console.log("Failed to connect the data base");
})
app.listen(5000, ()=> {
    console.log("server is running on port 5000");
})
