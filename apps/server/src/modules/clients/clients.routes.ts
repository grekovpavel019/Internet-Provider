import { Router } from "express";
import { getClientController, getClientsController, createClientController, updateClientController, deleteClientController } from "./clients.controller.js";
import { requireAuth } from "../../middleware/requireAuth.js";

const clientsRouter = Router();

clientsRouter.use(requireAuth);

clientsRouter.get("/", getClientsController);
clientsRouter.get("/:id", getClientController);
clientsRouter.post("/", createClientController);
clientsRouter.patch("/:id", updateClientController);
clientsRouter.delete("/:id", deleteClientController);

export default clientsRouter;