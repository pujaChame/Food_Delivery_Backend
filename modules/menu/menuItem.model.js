import mongoose from "mongoose";
 
const menuItemSchema=new mongoose.Schema({
    restaurantId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Restaurant",
        required:true,
    },
    name:{
        type:String,
        required:true,
        trim:true,
        min:3,
        max:100
    },
    category:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String,
        required:true,
        trim:true,
        maxlength:500
    },
    price:{
        type:Number,
        required:true
    },
    isVeg:{
        type:Boolean,
        required:true
    },
    imageURL:{
        type:String,
        trim:true
    },
    rating:{
        type:Number,
        min:0,
        max:5,
        default:0
    }
    
});
const MenuItem=mongoose.model("MenuItem",menuItemSchema);
export default MenuItem;
