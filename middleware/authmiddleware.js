import "dotenv/config";
import jwt from "jsonwebtoken";

const authMiddleware=async (req,res,next)=>{
    const bearerToken=req.headers.authorization;

        //validate bearer token
        if(!bearerToken ||!bearerToken.startsWith("Bearer")){
            return res.status(401).json({
                success:false,
                message:"Authorization token missing"
            })
        }
        const token=bearerToken.split(" ")[1];
    try {
        const decodedJson=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decodedJson;
        next();
        
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
        
    }
}
 export default authMiddleware;