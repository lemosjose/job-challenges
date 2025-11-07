import { fastify, type FastifyPluginAsync } from "fastify";
import type { GetMessagesRoute, MessageRoute } from "../types/message.types.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { getMessages, sendMessage } from "../controllers/messageController.js";

export const messageRoutes: FastifyPluginAsync = async(fastify, opts) => {
    fastify.post<MessageRoute>("/message", {preHandler: [authenticate] }, sendMessage); 

    fastify.get<GetMessagesRoute>("/messages", {preHandler: [authenticate]}, getMessages);
};