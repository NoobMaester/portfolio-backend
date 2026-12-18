import bcrypt from "bcryptjs";
import { createUser, getUserByEmail } from "../models/userModel.js";

import jwt from "jsonwebtoken";
import passport from "../config/passport.js";
import env from "../config/env.js";

// Register user
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Check if email already exists
    const existingUser = await getUserByEmail(email);

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const user = await createUser({
      name,
      email,
      password: hashedPassword,
    });

    // Never return the password hash
    const { password: _, ...userWithoutPassword } = user;

    res.status(201).json({
      message: "User registered successfully",
      user: userWithoutPassword,
    });
  } catch (error) {
    next(error);
  }
};

//login user
const loginUser = (req, res, next) => {
  passport.authenticate("local", { session: false }, (error, user, info) => {
    if (error) return next(error);

    if (!user) {
      return res.status(401).json({
        message: info.message || "Invalid credentials",
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN }
    );

    res.status(200).json({
      message: "Login successful",
      token,
    });
  })(req, res, next);
};

//get current user
const getCurrentUser = async (req, res) => {
  const { id, name, email } = req.user;

  res.status(200).json({
    success: true,
    message: "User retrieved successfully",
    data: {
      id,
      name,
      email,
    },
  });
};

export { registerUser, loginUser, getCurrentUser };