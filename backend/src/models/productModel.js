import mongoose from "mongoose";
const productSchema=new mongoose.Schema({
    product_name:{ type:String,required:true},
    product_description:{ type:String,required:true},
    category:{type:String,required:true},
    brand:{type:String,required:true},
    price:{type:Number,required:true},
    stockAvailable:{type:Boolean,required:true}
},{timestamps:true});
const product=mongoose.model("product",productSchema);

export default product;
