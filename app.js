import express from "express";
import userRoute from "./modules/users/user.routes.js";
import authLoginRouter from "./modules/auth/auth.login.routes.js";
import restaurantRoute from"./modules/restaurant/restaurant.router.js";

const app=express();

//App level middleware for read json data convert js obj
app.use(express.json());

app.get("/",(req,res)=>{
    res.json({
        success:true,
        message:"Node working "
    })
})

app.use("/user", userRoute);
app.use("/auth",authLoginRouter);
app.use("/restaurant",restaurantRoute);

export default app;
