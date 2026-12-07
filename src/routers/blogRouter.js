
import { Router } from "express";
import requireAuth from "../middleware/requireAuth.js"

import {
  getBlogs,
  getBlog,
  addBlog,
  editBlog,
  removeBlog
} from "../controllers/blogController.js";

import validateBlog from "../middleware/validateBlog.js";

const blogRouter = Router();

blogRouter.get("/", getBlogs);
blogRouter.get("/:id", getBlog);
blogRouter.post("/", requireAuth,validateBlog, addBlog);
blogRouter.put("/:id", requireAuth, validateBlog, editBlog);
blogRouter.delete("/:id", requireAuth, removeBlog);

export default blogRouter;
