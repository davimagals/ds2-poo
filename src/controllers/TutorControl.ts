import TutorModel from "../models/TutorModel";
import { Request, Response } from "express";

export default class TutorControl {
    // Listar todos os tutores
    async listar(req: Request, res: Response) {
        const tutorModel = new TutorModel();
        const lista_tutores = await tutorModel.listar();

        res.status(200);
        res.json(lista_tutores);
    }

    // Criar tutor
    async criar(req: Request, res: Response) {
        const tutor = req.body

        const tutorModel = new TutorModel()
        const resultado = await tutorModel.criar(tutor)

        if (resultado == true) {
            res.status(200)
        } else {
            res.status(409)
        }
        
        res.end()
    }

    // Editar tutor
    async editar(req: Request, res: Response) {
        const tutor = req.body
        const id = parseInt(req.params.id ?? "")

        const tutorModel = new TutorModel()
        const resultado = await tutorModel.editar(tutor, id)

        if (resultado == true) {
            res.status(200)
        } else {
            res.status(409)
        }
        
        res.end()
    }

    // Deletar tutor
    async deletar(req: Request, res: Response) {
        const id = parseInt(req.params.id ?? "")

        const tutorModel = new TutorModel()
        const resultado = await tutorModel.deletar(id)

        if (resultado == true) {
            res.status(200)
        } else {
            res.status(409)
        }
        
        res.end()
    }
}