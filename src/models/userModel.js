import prisma from "../config/prisma.js";

// Find user by email
const getUserByEmail = async (email) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

const publicFields = { id: true, name: true, email: true, created_at: true};

//Find user by id
const getUserById = async (id) => {
  return await prisma.user.findUnique({
    where: {id},
    select: publicFields
  });
}

// Create user
const createUser = async ({ name, email, password }) => {
  return await prisma.user.create({
    data: {
      name,
      email,
      password,
    },
  });
};

export { getUserByEmail, getUserById,createUser };