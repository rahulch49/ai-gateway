import { z } from "zod";
import fastify, { type FastifyReply, type FastifyRequest } from "fastify";
import { request } from "node:http";
import { prisma } from "../db/prisma.js";
import { GeminiProvider } from "../providers/gemini.provider.js";


const llmSchema = z.object({
    prompt: z.string(),
  });

export const llmResponse = async(request: FastifyRequest, reply: FastifyReply) => {
    const body = llmSchema.parse(request.body)
    const { prompt } = body
    console.log('prompt in controller==>', prompt)
    const temp = new GeminiProvider()
    const response = await temp.chat(prompt)
    console.log('response===>', response)
    return reply.status(200).send({
        message: 'llm call success',
        data: {
            llmResponse: response,
        }
    })

}