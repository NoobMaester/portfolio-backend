import express from "express";
import { registerUser, loginUser, getCurrentUser } from "../controllers/authController.js";
import {validateRegister} from "../middleware/validateRegister.js";
import {validateLogin} from "../middleware/validateLogin.js";
import requireAuth from "../middleware/requireAuth.js";

const authRouter = express.Router();

authRouter.post("/register", validateRegister,registerUser);
authRouter.post("/login", validateLogin, loginUser);
authRouter.get("/me", requireAuth, getCurrentUser);

export default authRouter;