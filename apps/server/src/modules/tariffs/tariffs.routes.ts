import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth.js";
import { getTariffsController } from "./tariffs.controller.js";

const tariffsRouter = Router();

tariffsRouter.use(requireAuth);
tariffsRouter.get("/", getTariffsController);

export default tariffsRouter;