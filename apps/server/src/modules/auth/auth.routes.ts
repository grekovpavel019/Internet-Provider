import { Router } from "express";
import { login, logout, getMe } from "./auth.controller.js";

const authRouter = Router();

authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.get("/me", getMe);

export default authRouter;