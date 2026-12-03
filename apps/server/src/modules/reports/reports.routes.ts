import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth.js";
import { getReportsController } from "./reports.controller.js";

const reportsRouter = Router();

reportsRouter.use(requireAuth);

reportsRouter.get("/", getReportsController);

export default reportsRouter;