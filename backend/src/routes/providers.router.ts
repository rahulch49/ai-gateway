import { llmResponse } from "../controllers/provider.controller.js";
import type { FastifyInstance } from "fastify";
import { authenticate } from "../middleware/auth.middleware.js";

async function providerRouter(fastify: FastifyInstance): Promise<void> {
    fastify.route({
        method: 'POST',
        url: '/llm',
        // schema: authSchema,
        handler: llmResponse,
        preHandler: authenticate,
      });

}

export default providerRouter;