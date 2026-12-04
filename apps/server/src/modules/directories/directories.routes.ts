import { Router } from "express";

import { requireAuth } from "../../middleware/requireAuth.js";
import { getDirectoryController } from "./directories.controller.js";

const directoriesRouter = Router();

directoriesRouter.use(requireAuth);

directoriesRouter.get("/:table", getDirectoryController);

export default directoriesRouter;