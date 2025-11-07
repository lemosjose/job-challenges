import { fastify } from 'fastify';
import cors from "@fastify/cors";
import fastifyJwt from '@fastify/jwt';
import fastifyEnv from "@fastify/env";
import { authenticate } from './middleware/auth.middleware.js';
import { chatRoutes } from './routes/chat.js';
import { messageRoutes } from './routes/messages.js';
import { userRoutes } from './routes/user.js';

const server = fastify({
  logger: true
}); 

await server.register(fastifyEnv, {
  dotenv: true,
  schema: {
    type: 'object',
    required: ['JWT_SECRET'],
    properties: {
      JWT_SECRET: {
        type: 'string'
      },

      GEMINI_API_KEY: {
        type: 'string'
      }
    }
  }
});

const JWT_SECRET: string = process.env.JWT_SECRET!;

//change that in prod.
await server.register(cors, {
  origin: ["*"], 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'UPDATE'],
  credentials: true, 
  allowedHeaders: [ 'Content-Type', 'Authorization', 'Cache-Control']
}
);

await server.register(fastifyJwt, { 
  secret: JWT_SECRET
});

// i am using a firewall locally
//  so i mapped to the same port that was open to fastapi
//  but this is not a breaking change to make
const start = async () => {
  try{ 
    await server.listen({ port : 8080, host: "0.0.0.0"});
    console.log("Server is up") 
  }catch (error){
    throw Error
  };
};

server.get("/", async () => {
  return { ping: "pong"}
});

server.get("/testJwt", { preHandler: [ authenticate ]}, async (request,reply) => {
  return reply.send(({ ping: "pong" }))
});

server.register(userRoutes);
server.register(messageRoutes); 
server.register(chatRoutes); 

start();