import prisma from "../../db/prisma.js";

export const getUsers = async (req, res) => {
  const users = await prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  res.status(200).json({ data: users });
};

export const getUserById = async (req, res) => {
  const userId = Number(req.params.id);
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.status(200).json({ data: user });
};

export const createUser = async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "name and email are required" });
  }

  const newUser = await prisma.user.create({
    data: {
      name,
      email,
    },
  });

  return res.status(201).json({
    message: "User created successfully",
    data: newUser,
  });
};

export const updateUser = async (req, res) => {
  const userId = Number(req.params.id);
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { name, email } = req.body;

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      ...(name ? { name } : {}),
      ...(email ? { email } : {}),
    },
  });

  return res.status(200).json({
    message: "User updated successfully",
    data: updatedUser,
  });
};

export const deleteUser = async (req, res) => {
  const userId = Number(req.params.id);
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const deletedUser = await prisma.user.delete({
    where: { id: userId },
  });

  return res.status(200).json({
    message: "User deleted successfully",
    data: deletedUser,
  });
};
