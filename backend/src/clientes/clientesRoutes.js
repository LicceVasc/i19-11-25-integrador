
import { Router } from "express";
import { atualizarClientes, cadastrarClientes, listarClientes } from "./clientesController.js";

const router = Router();

router.post("/", cadastrarClientes);
router.get("/", listarClientes);
router.put("/id", atualizarClientes);

export default router;