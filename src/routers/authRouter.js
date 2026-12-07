import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import {validateRegister} from "../middleware/validateRegister.js"
import {validateLogin} from "../middleware/validateLogin.js"

const authRouter = express.Router();

authRouter.post("/register", validateRegister,registerUser);
authRouter.post("/login", validateLogin, loginUser)

export default authRouter;