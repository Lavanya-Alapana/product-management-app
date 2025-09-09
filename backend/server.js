const express=require('express')
const productRoutes=require('./routes/productRoutes')
const mongoose=require('mongoose')
const dotenv=require('dotenv')
const app=express()

const cors=require('cors')

app.use(cors())

dotenv.config()
app.use(express.json())

app.use('/api/products',productRoutes)


mongoose.connect(process.env.mongodb_url)
.then(()=>{console.log("DB connected")})
.catch((err)=>{console.log("Error in connecting db",err)})


app.listen(3000,()=>{console.log("Server running at 3000 port")})