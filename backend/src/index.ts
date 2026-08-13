import "dotenv/config";
import fastify from "fastify";
import authRouter from "./routes/auth.router.js";
import providerRouter from "./routes/providers.router.js";

export const app = fastify({
    logger: true,
});

app.get("/health", async() => {
    return {
        status: "ok!!",
    };
});

app.register(authRouter, {
    prefix: "/auth"
})

app.register(providerRouter, {
    prefix: "/providers"
})


const start = async() => {
    try {
        await app.listen({
            port: 3000,
            host: "0.0.0.0",
        });

        app.log.info("server running on port 3000!!");
    } catch(err) {
        app.log.error(err);
        process.exit(1);
    }
}

start();