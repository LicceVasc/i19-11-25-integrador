
import { Router } from "express";
import { cadastrarFuncionarios, listarFuncionarios } from "./funcionariosController.js";

const router = Router();

router.post("/", cadastrarFuncionarios);
router.get("/", listarFuncionarios);

export default router;