import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    name: {
        type: String ,
        trim: true ,
        require: true ,
    },
    price:{
        type: Number ,
        require: [true, 'price is require'] ,
        min: [2, 'price must be 2 character']
    
    },
    photo: {
        type: String ,

    },

},
{
    timestamps: true
}
)

const product = mongoose.model("product", productSchema)


export default product
