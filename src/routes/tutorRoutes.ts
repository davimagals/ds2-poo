import { Router } from "express";
import TutorControl from "../controllers/TutorControl";

const router = Router();

const tutorControl = new TutorControl();

router.get("/", (req, res) => tutorControl.listar(req, res));
router.post("/criar", (req, res) => tutorControl.criar(req, res));
router.patch("/editar/:id", (req, res) => tutorControl.editar(req, res));
router.delete("/deletar/:id", (req, res) => tutorControl.deletar(req, res));

export default router;