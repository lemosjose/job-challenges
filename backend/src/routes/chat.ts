import { fastify, type FastifyPluginAsync } from "fastify";
import { authenticate } from "../middleware/auth.middleware.js";
import { createChat, getChats } from "../controllers/chatController.js";
import type { createChatRoute } from "../types/chat.types.js";

export const chatRoutes: FastifyPluginAsync = async(fastify, opts) => { 
    fastify.post<createChatRoute>("/chat", {preHandler: [authenticate]}, createChat);

    fastify.get("/chats", { preHandler: [authenticate]}, getChats);
};