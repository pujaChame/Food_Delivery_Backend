import { Router } from "express";
import authMiddleware from "../../middleware/authmiddleware.js";
import { authorizedRole } from "../../middleware/authorizedMiddleware.js";
import {
  createRestaurant,
  getAllRestaurant,
  getRestaurantById,
  updateRestaurantById,
  deleteRestauntById,
} from "./restaurant.controller.js";


const router=Router();

router.post("/",authMiddleware,authorizedRole("owner","admin"),createRestaurant);
router.get("/",getAllRestaurant);
router.get("/:id",getRestaurantById);
router.patch("/:id",authMiddleware,updateRestaurantById);
router.delete("/:id",authMiddleware,deleteRestauntById);

export default router;