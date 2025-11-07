import type { FastifyPluginAsync } from "fastify";
import { getMyUser, registerUser, updateMyEmail, updateMyName } from "../controllers/userController.js";
import { loginUser } from "../controllers/authController.js";
import { authenticate } from "../middleware/auth.middleware.js";

export const userRoutes: FastifyPluginAsync = async(fastify, opts) => {
    fastify.post("/register", registerUser);
    fastify.post("/login", loginUser);
    
    fastify.get("/me", { preHandler: [authenticate]}, getMyUser);

    fastify.patch("/me", { preHandler: [authenticate]}, updateMyEmail);
    fastify.patch("/me/update", {preHandler: [authenticate]}, updateMyName);
};