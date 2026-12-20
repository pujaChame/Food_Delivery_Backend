import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../modules/users/users.model.js";
import { connectDB } from "../config/db.js";
import { addressSchema } from "../modules/common/schemas.js";
import Restaurant from "../modules/restaurant/restaurant.model.js";
import menuItem from "../modules/menu/menuItem.model.js";
import Cart from "../modules/cart/cart.model.js";
import MenuItem from "../modules/menu/menuItem.model.js";
import Order from "../modules/orders/order.model.js";

dotenv.config();

async function seed(){
     await connectDB();
   //user seed  
   await User.deleteMany();
   const[owner]= await User.create([
        {
            name:"Sample name",
            email:"sample@gmail.com",
            phone:"9845678910",
            passwordHash:"dfjghfhhjjnjkng",
            address:[{
                street:"sample street",
                city:"sample city",
                state:"sample state",
                pincode:234567
            }],
            role:"owner"
        }

    ])
    console.log(owner);

  //restaurant seed 
  await Restaurant.deleteMany();
  const [udapi]=await Restaurant.create([
    {
     ownerId:owner._id,
        name:"udapi Bhavan",
        rating:4.3,
        address:{
                street:"sample street",
                city:"sample city",
                state:"sample state",
                pincode:234567
            },
        cuisine:["south Indian","North Indian"],
        costForTwo:430,
        estimateTime:"25 min"
    }
]);
console.log("udapi",udapi);

//menuItem seed
await MenuItem.deleteMany();
const [menuitem]=await MenuItem.create([
    {
        restaurantId:udapi._id,
            name:"Idli vada",
            category:"South Indian",
            description:"delicious steamed idli with chatney with sambar",
            price:120,
            isVeg:true,
            rating:4.4
    }
]);
console.log("menuitem",menuitem);

//cart seed
await Cart.deleteMany();
const[cartitem]=await Cart.create([
    {
    userId:owner._id,
        restaurantId:udapi._id,
        items:{
            menuItemId:menuitem._id,
               qty:3
            }
    }
]);
   console.log("cartitem",cartitem);

   //order seed 
   await Order.deleteMany();
   const[order]=await Order.create([
    {
         userId:owner._id,
            restaurantId:udapi._id,
            items:{
             menuItemId:menuitem._id,
                 qty:4,
                 price:200,
                 name:"Idli vada"
            },
            amount:800,
            status:"PREPARE",
            address:{
                street:"sample street",
                city:"sample city",
                state:"sample state",
                pincode:234567
            }
    }
   ]);
   console.log("order",order);

}
seed();
