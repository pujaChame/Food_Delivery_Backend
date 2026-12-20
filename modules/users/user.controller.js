import bcrypt from "bcrypt";
import User from "../users/users.model.js";

import {
  createUserService,
  getAlluserService,
  getUserByIdService,
  updateUserByIdService,
  deleteByIdService,
} from "./user.service.js";
import mongoose from "mongoose";
const ACCEPTABLE_ROLES = ["customer", "owner"];

//register user
export const registerUser = async (req, res) => {
  try {
    const { password, role } = req.body;

    // Password validation
    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    // Role validation
    if (!ACCEPTABLE_ROLES.includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Role must be customer or owner",
      });
    }

    // Hash password
    const encryptedPassword = await bcrypt.hash(password, 10);

    // Replace plain password with hashed password
    req.body.passwordHash = encryptedPassword;
    delete req.body.password;

    // Create user in MongoDB
    const user = await createUserService(req.body);

    //  Send success response
    return res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

//get all user details
export const getAllUser = async (req, res) => {
  try {
    const user = await getAlluserService(req.query);
    return res.status(200).json({
      success: true,
      message: "All user fetched succesfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//get user By Id
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    //validate id
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        meassge: "Invalid Id",
      });
    }
    const user = await getUserByIdService(id);
    return res.status(200).json({
      success: true,
      message: "User data fetched successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//find by Id and update
export const updateById = async (req, res) => {
  try {
    const { id, u } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Id",
      });
    }

    const user = await updateUserByIdService(id, req.body);
    if (!user) {
      return res.status(400).json({
        succes: false,
        message: "User Not found ",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Data updated successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//delete by Id
export const deleteById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid User",
      });
    }
    const user = await deleteByIdService(id);
    if (!user) {
      return res.status(400).json({
        succes: false,
        message: "User Not found ",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Data deleted successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
