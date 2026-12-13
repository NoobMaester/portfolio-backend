
import { Router } from "express";
import requireAuth from "../middleware/requireAuth.js";
import upload from "../middleware/upload.js";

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
blogRouter.post("/", requireAuth, upload.single("image"), validateBlog, addBlog);
blogRouter.put("/:id", requireAuth, upload.single("image"), validateBlog, editBlog);
blogRouter.delete("/:id", requireAuth, removeBlog);

export default blogRouter;
 