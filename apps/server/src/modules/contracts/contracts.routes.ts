import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth.js";

import {
    getContractsController,
    createContractController
} from "./contracts.controller.js";

const contractsRouter = Router();

contractsRouter.use(requireAuth);

contractsRouter.get("/", getContractsController);
contractsRouter.post("/", createContractController);

export default contractsRouter;