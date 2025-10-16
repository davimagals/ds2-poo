import { Router } from "express";
import AnimalControl from "../controllers/AnimalControl";

const router = Router();

const animalControl = new AnimalControl();

router.get("/", (req, res) => animalControl.listar(req, res));
router.post("/criar", (req, res) => animalControl.criar(req, res));
router.patch("/editar/:id", (req, res) => animalControl.editar(req, res));
router.delete("/deletar/:id", (req, res) => animalControl.deletar(req, res));

export default router;