import { Router } from "express";
import { getDashboard } from "./dashboard.repository.js";
import { requireAuth } from "../../middleware/requireAuth.js";

const dashboardRouter = Router();

dashboardRouter.use(requireAuth);

dashboardRouter.get("/", getDashboard);

export default dashboardRouter;