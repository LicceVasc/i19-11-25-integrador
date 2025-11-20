
import { Router } from "express";
import { cadastrarChef, listarChefs } from "./chefsController.js";

const router = Router();

router.post("/", cadastrarChef);
router.get("/", listarChefs)

export default router;