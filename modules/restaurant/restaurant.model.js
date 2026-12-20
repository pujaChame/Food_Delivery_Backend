import mongoose from "mongoose";
import { addressSchema } from "../common/schemas.js";

const ROLE=["customer","owner","admin"]

const restaurantSchema=new mongoose.Schema({
    ownerId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User",
      required:true
    },
    name:{
        type:String,
        required:true,
        trim:true,
    },
    rating:{
        type:Number,
        required:true,
        min:0,
        max:5,
        default:0
    },
    address:{
        type:addressSchema
    },
    cuisine:{
        type:[String],
        default:[]
    },
    costForTwo:{
         type:String,
         required:true,
    },
    imageURL:{
        type:String,
        trim:true
    },
    estimateTime:{
        type:String,
        min:0,
        default:30,
    }
})
const Restaurant=mongoose.model("Restaurant",restaurantSchema);
export default Restaurant;