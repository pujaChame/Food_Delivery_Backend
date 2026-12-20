import dotenv from "dotenv";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../users/users.model.js";

dotenv.config();
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

  //validate email and password
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({
      success: false,
      message: "email and password is required",
    });
  }
  //find user using email
  const user = await User.findOne({ email: email });
  if (!user) {
    return res.status(400).json({
      success: false,
      message: "Invalid email or pasword",
    });
  }

  //comapre password using compare method
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
 //console.log("isPasswordValid",isPasswordValid)
 
 //for invalid pasword
  if(!isPasswordValid){
    return res.status(401).json({
        success:false,
        message:"Invalid password or email"
    })
  }

  //after login successfully create jwt token
  const token=jwt.sign(
    {
        id:user._id.toString(),
        email:user.email,
        role:user.role
    },
    process.env.JWT_SECRET,
    {
        expiresIn:process.env.JWT_EXPIRES_IN || "1hr",
    }
  )
  res.status(200).json({
    success:true,
    message:"login successfully",
    token,
     user
  });
        
    } catch (error) {ac
    res.status(500).json({
    success:false,
    message:error.message
  });
    }
  
};
