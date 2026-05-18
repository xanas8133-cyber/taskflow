import prisma from "../../../lib/prisma";

import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

type RegisterData = {
  name: string;
  email: string;
  password: string;
};

type LoginData = {
  email: string;
  password: string;
};

export const registerUser = async (
  data: RegisterData
) => {
  const existingUser =
    await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

  if (existingUser) {
    throw new Error(
      "Email already exists"
    );
  }

  const hashedPassword =
    await bcrypt.hash(data.password, 10);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
    },
  });

  const token = jwt.sign(
    {
      userId: user.id,
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "7d",
    }
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
};

export const loginUser = async (
  data: LoginData
) => {
  const user =
    await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

  if (!user) {
    throw new Error(
      "Invalid credentials"
    );
  }

  const isPasswordCorrect =
    await bcrypt.compare(
      data.password,
      user.password
    );

  if (!isPasswordCorrect) {
    throw new Error(
      "Invalid credentials"
    );
  }

  const token = jwt.sign(
    {
      userId: user.id,
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "7d",
    }
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
};