import { Router } from "express";
import authMiddleware from "../../middleware/authmiddleware.js";
import {
  registerUser,
  getAllUser,
  getUserById,
  updateById,
  deleteById,
} from "./user.controller.js";
import { authorizedRole } from "../../middleware/authorizedMiddleware.js";


const router = Router();

router.post("/",authMiddleware,authorizedRole("owner","admin"),registerUser);
router.get("/", getAllUser);
router.get("/:id", getUserById);
router.patch("/:id", updateById);
router.delete("/:id", deleteById);

export default router;
