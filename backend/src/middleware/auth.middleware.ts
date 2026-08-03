import { type FastifyReply, type FastifyRequest } from "fastify";
import jwt from "jsonwebtoken";

export const authenticate = async (
    request: FastifyRequest,
    reply: FastifyReply
) => {
    console.log("AUTHENTICATE CALLEDD")
    const token: any = request.headers.authorization;
    console.log(request.headers)
    if (!token || !token.toString().startsWith('Bearer ') ) {
        return reply.status(401).send({
            message: "Unauthorized"
        })
    }

    const result: any = jwt.verify(token.toString().split(' ')[1], process.env.JWT_SECRET!)
    // console.log("result===>", result)

    if (!result) {
        return reply.status(401).send({
            message: "Unauthorized!"
        })
    }

    request.user = result;
    return;
}