import mongoose from "mongoose";

const productSchema =  mongoose.Schema({
    name:{
        type:String,
        required:[true,"name is required"],
    },
    price:{
        type:Number,
        required:[true,"price is required"],
        min:[1,"Price must be greater than 0"]
    },
    description:{
        type:String,
        required:[true,"description is required"],
    },
    category:{
        type:String,
        required:[true,"category is required"],
        enum:["Electronics","Clothes","Food","Books","Sports"],
    },
    stock:{
        type:Number,
        required:[true,"stock is required"],
    },
    createAt:{
        type:Date,
        default:Date.now,
    },
    updateAt:{
        type:Date,
        default:Date.now,
    }
})

const productModel =  mongoose.model("Product",productSchema);

export default productModel;