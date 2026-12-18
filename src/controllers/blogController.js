
import {
  getAllBlogs,
  getBlogById,
  searchBlogs,
  createBlog,
  updateBlog,
  deleteBlog
} from "../models/blogModel.js";

import {uploadImage, deleteImage} from "../helpers/cloudinaryHelper.js";

const getBlogs = async (req, res, next) => {
  try {
    const { search } = req.query;

    const blogs = search
      ? await searchBlogs(search)
      : await getAllBlogs();

    res.status(200).json({
      success: true,
      message: "Blogs retrieved successfully",
      data: blogs
    });
  } catch (error) {
    next(error);
  }
};

//single blog
const getBlog = async (req, res, next) => {
  try {
    const blog = await getBlogById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
        data: null
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog retrieved successfully",
      data: blog
    });
  } catch (error) {
    next(error);
  }
};


//create blog
const addBlog = async (req, res, next) => {
  try {

    let image_url = null;
    let image_public_id = null;

    if(req.file){
      const uploadedImage = await uploadImage(req.file.buffer);

      image_url = uploadedImage.secure_url;
      image_public_id = uploadedImage.public_id;
    }

    const blog = await createBlog({
      ...req.body,
      image_url,
      image_public_id,
      authorId: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      data: blog
    });
  } catch (error) {
    next(error);
  }
};


//edit blog
const editBlog = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const existingBlog = await getBlogById(id);

    if (!existingBlog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
        data: null
      });
    }

    // Verify ownership
    if (Number(existingBlog.authorId) !== Number(req.user.id)) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to edit this blog",
        data: null
      });
    }

    let image_url = existingBlog.image_url;
    let image_public_id = existingBlog.image_public_id;
    let oldImagePublicId = null;

    if (req.file) {
      const uploadedImage = await uploadImage(req.file.buffer);

      image_url = uploadedImage.secure_url;
      image_public_id = uploadedImage.public_id;
      oldImagePublicId = existingBlog.image_public_id;
    }

    const blog = await updateBlog(id, {
      ...req.body,
      image_url,
      image_public_id
    });

    if (oldImagePublicId) {
      await deleteImage(oldImagePublicId);
    }

    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      data: blog
    });

  } catch (error) {
    next(error);
  }
};


//delete blog
const removeBlog = async (req, res, next) => {
  try {

    const id = Number(req.params.id);

    const existingBlog = await getBlogById(id);
    if (!existingBlog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }
    if (Number(existingBlog.authorId) !== Number(req.user.id)) {
  return res.status(403).json({
    success: false,
    message: "You are not authorized to delete this blog",
    data: null
  });
}

    await deleteBlog(id);

    if (existingBlog.image_public_id) {
      await deleteImage(existingBlog.image_public_id);
    }

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
      data: existingBlog
    });
  } catch (error) {
    next(error);
  }
};

export {
  getBlogs,
  getBlog,
  addBlog,
  editBlog,
  removeBlog
};
