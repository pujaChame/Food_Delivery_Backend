import Restaurant from "./restaurant.model.js";
import { getAllGlobalService } from "../common/common.getAllService.js";

export const createRestaurantService=async (restaurantData,userId)=>{
    return await Restaurant.create({...restaurantData,owner:userId});
}

export const getAllRestaurantService=async (query)=>{
   return await getAllGlobalService(Restaurant,query);
}

export const getRestaurantByIdService=async (id)=>{
    return await Restaurant.findById(id).select("-passwordHash");

}
export const updateRestaurantByIdService=async (id,data)=>{
    return await Restaurant.findByIdAndUpdate(id,data,{
        runValidators:true,
        returnDocument:"after"
    });
}
export const deleteRestauntByIdService=async (id)=>{
    return await Restaurant.findByIdAndDelete(id);
} 