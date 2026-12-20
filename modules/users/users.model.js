import mongoose from "mongoose";
import { addressSchema } from "../common/schemas.js";

const ROLE=["customer","owner","admin"]

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        maxlength:80
    },
    photoUrl:{
        type:String,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true,
        match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/,"Invalid email Address"]
    },
    phone:{
        type:String,
        required:true,
        trim:true,
        match:[ /^[6-9]\d{9}$/,"Invalid phone number"]
    },
    passwordHash:{
        type:String,
        required:true,
        trim:true,
    },
    role:{
        type: String,
        required: true,
        enum:ROLE,
        default:"customer"
    },
    address:{type:[addressSchema],default:[]}
    
})
const User=mongoose.model("User",userSchema);
export default User;