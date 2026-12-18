
import prisma from "../config/prisma.js"

//retrieve all blogs
const getAllBlogs = async () => {
  return await prisma.blog.findMany({
    include: {
      author: {
        select: {
          name: true,
        },
      },
    },
    orderBy: {
      created_at: "desc",
    },
  });
};

//retrieve a single blog post
const getBlogById = async (id) => {
  return await prisma.blog.findUnique({
    where: {
    id: Number(id) 
    }
  })
};


//search blogs by title
const searchBlogs = async (searchTerm) => {
  return await prisma.blog.findMany({
    where: {
      title: {
        contains: searchTerm,
        mode: "insensitive"
      },
    },
    orderBy: {
      created_at: "desc",
    }
  })
};

//create blog post
const createBlog = async ({ title, description, image_url, image_public_id, authorId }) => {
  return await prisma.blog.create({
    data: {
      title,
      description,
      image_url,
      image_public_id,
      authorId,
    },
    include: {
      author: {
        select: {
          name: true,
        },
      },
    },
  });
};

//update blog post
const updateBlog = async (id, { title, description, image_url, image_public_id }) => {
  try{
    return await prisma.blog.update({
      where: {
        id: Number(id),
      },
      data: {
        title,
        description,
        image_url,
        image_public_id,
      }
    });
  } catch (error){
    if(error.code === "P2025") return null;
    throw error;
  }
};

//delete blog
const deleteBlog = async (id) => {
  try{
    return await prisma.blog.delete({
      where: {
        id: Number(id),
      },
    });
  } catch(error) {
    if (error.code === "P2025") return null;
    throw error

  }
};

export { getAllBlogs, getBlogById, searchBlogs, createBlog, updateBlog, deleteBlog };