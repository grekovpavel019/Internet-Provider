import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth.js";

import {
    getContractsController,
    createContractController,
    updateContractController,
    deleteContractController
} from "./contracts.controller.js";

const contractsRouter = Router();

contractsRouter.use(requireAuth);

contractsRouter.get("/", getContractsController);
contractsRouter.post("/", createContractController);
contractsRouter.patch("/:id", updateContractController);
contractsRouter.delete("/:id", deleteContractController);

export default contractsRouter;