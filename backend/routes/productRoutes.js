const {addProduct,getProduct,deleteProduct,updateProduct} =require('../controllers/productController')

const express=require('express')
const router=express.Router()

router.post('/',addProduct)
router.get('/',getProduct)
router.delete('/:id',deleteProduct)
router.put('/:id',updateProduct)

module.exports=router