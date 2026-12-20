import { Router } from "express";
import { login } from "./auth.login.controller.js";

const router = Router();

router.post("/login", login);

export default router;