import { z } from "zod";
import fastify, { type FastifyReply, type FastifyRequest } from "fastify";
import { request } from "node:http";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { prisma } from "../db/prisma.js";
import jwt from 'jsonwebtoken';
import { log } from "node:console";

dotenv.config()

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
})

export const register = async (
  request: FastifyRequest,
  reply: FastifyReply,
) => {
  const body = registerSchema.parse(request.body);

  const { email, password } = body;

  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (user) {
    console.log("user already exists");
    return reply.status(409).send({
      message: "User already exists!",
    });
  }
  const hashedPassword = await bcrypt.hash(password, 12);

  const newUser = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
    },
  });

  return reply.status(201).send({
    message: "User created!",
    data: { id: newUser?.id, email: newUser?.email },
  });
};

export const me = async (request: FastifyRequest, reply: FastifyReply) => {
  return reply.status(200).send({
    email: request.user.email,
    userId: request.user.userId,
  })
}

export const login = async (request: FastifyRequest, reply: FastifyReply) => {
    console.log('headers====', request.headers)
    const body = loginSchema.parse(request.body)
    const { email, password } = body

    const user = await prisma.user.findUnique({
        where: {
            email,
        }
    })

    if (!user) {
        return reply.status(401).send({
            message: "Invalid email or password"
        })
    }

    const isValid = await bcrypt.compare(password, user.password)
    console.log(isValid)
    if (!isValid) {
        return reply.status(401).send({
            message: "Invalid email / password"
        })
    }
    const secret: string = process.env.JWT_SECRET || ""

    const token = jwt.sign({
        userId: user.id,
        email:user.email,
    }, secret)

    return reply.status(200).send({
        message: "login successful!",
        token: token
    })

}