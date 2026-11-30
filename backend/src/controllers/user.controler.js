import product from "../models/user.models"

const createdProduct = async (req,res) => {
try{
 const{name,price,} = req.body
 const Product = await product.create({
name,
price,
 })

 res.status(201).json({
   success : true ,
    massage: "",
    data : product
 })
}
catch(error){
res.status(400).json({
    success : false ,
    massage: ""
})
   }
}