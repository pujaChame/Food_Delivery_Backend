import User from "./users.model.js";
import { getAllGlobalService } from "../common/common.getAllService.js";


//global get method used to get all users
export const getAlluserService=async (query)=>{
    return await getAllGlobalService(User,query);
}

//register user 
export const createUserService=async (userData)=>{
    return await User.insertOne(userData);
}

//get user by Id
export const getUserByIdService=async (id)=>{
    return await User.findById(id).select("-passwordHash");
}

//update user by id
export const updateUserByIdService=async (id,data)=>{
    return await User.findByIdAndUpdate(id,data,{
        runValidators:true,
        returnDocument:"after"
    });
}

export const deleteByIdService=async (id)=>{
    return await User.findByIdAndDelete(id);
}


