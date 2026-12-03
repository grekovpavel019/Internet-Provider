import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth.js";
import { getErrorsController } from "./errors.controller.js";

const errorsRouter = Router();

errorsRouter.use(requireAuth);

errorsRouter.get("/", getErrorsController);

export default errorsRouter;