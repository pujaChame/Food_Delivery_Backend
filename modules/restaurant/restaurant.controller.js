import mongoose, { mongo } from "mongoose";
import {
  createRestaurantService,
  getAllRestaurantService,
  getRestaurantByIdService,
  updateRestaurantByIdService,
  deleteRestauntByIdService,
} from "./restaurant.service.js";

//create restaurant 
export const createRestaurant = async (req, res) => {
  try {
    const userId = req.user.id;
    const restaurant = await createRestaurantService(req.body,userId);
    return res.status(201).json({
      success: true,
      message: "Restaurant created succesfully",
      data: restaurant,
    });
  } catch (error) {
     console.error("RESTAURANT ERROR:", error);
    console.error("ERROR STACK:", error?.stack);

    return res.status(500).json({
        success: false,
        message: error?.message || "Internal server error"
    });
  }
};

//get All restaurant
export const getAllRestaurant = async (req, res) => {
  try {
    const restaurant = await getAllRestaurantService(req.query);
    return res.status(200).json({
      success: true,
      message: "Restaurant data fetched successfully",
      data:restaurant
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
      
    });
  }
};

//get restaurant by Id
export const getRestaurantById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Id",
      });
    }
    const restaurant = await getRestaurantByIdService(id);
    return res.status(200).json({
      success: true,
      message: "restaurant data fetched successfully",
      data: restaurant,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//update resataurnat by Id
export const updateRestaurantById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Id",
      });
    }
    const restaurant = await updateRestaurantByIdService(id, req.body);

    if (!restaurant) {
      return res.status(400).json({
        success: false,
        message: "Restaunrant not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Restaurant data updated successfully.",
      data: restaurant,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//delete restaurant by id
export const deleteRestauntById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Id",
      });
    }
    const restaurant = await deleteRestauntByIdService(id);
    if (!restaurant) {
      return res.status(400).json({
        success: false,
        message: "Restaunrant not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Restaurant data delete successfully",
      data: restaurant,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
