import { login, register, me } from "../controllers/auth.controller.js"
import type { FastifyInstance } from "fastify";
import { authenticate } from "../middleware/auth.middleware.js";

async function authRouter(fastify: FastifyInstance): Promise<void> {
    fastify.route({
        method: 'POST',
        url: '/register',
        // schema: authSchema,
        handler: register,
      });

    fastify.route({
        method: 'POST',
        url: '/login',
        // schema: authSchema,
        handler: login,
        // preHandler: authenticate,
      });

    fastify.route({
        method: 'GET',
        url: '/me',
        handler: me,
        preHandler: authenticate,
      });
}

export default authRouter;