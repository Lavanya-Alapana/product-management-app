const Product=require('../models/product')

const addProduct=async(req,res)=>{
    try{
        const {name,price,description,category}=req.body
        const newProduct= new Product({name,price,description,category})
        await newProduct.save()
        res.status(201).json({message:"New Product created successfully",newproduct:newProduct})

    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({messsage:"Internal server error while adding product"})

    }

}

const getProduct=async(req,res)=>{
    try{
        const products=await Product.find()
        if (products.length === 0) {
  return res.status(404).json({ message: "No products found" });
}
        res.status(200).json({message:" fetching products successfully",product:products})
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({message:"Internal server error while fetching products"})

    }
}

const deleteProduct=async(req,res)=>{
    try{
        const {id}=req.params
        const removed=await Product.findByIdAndDelete(id)
        if (!removed) {
  return res.status(404).json({ message: "Product not found" });
}
        res.status(200).json({message:" delete product successfully",removed})
    }
     catch(err)
    {
        console.log(err)
        res.status(500).json({message:"Internal server error while deleting products"})

    }


    
}

const updateProduct=async(req,res)=>{
    try{
        const UpdatedProduct=await Product.findByIdAndUpdate(req.params.id,req.body,{new:true})
        if (!UpdatedProduct) {
  return res.status(404).json({ message: "Product not found" });
}
        res.json({ message: "Product updated", product: UpdatedProduct });
    }
    catch (err) {
    res.status(500).json({ message: err.message });
  }

}

module.exports={addProduct,getProduct,deleteProduct,updateProduct}