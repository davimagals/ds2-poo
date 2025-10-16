import AnimalModel from "../models/AnimalModel";
import { Request, Response } from "express";

export default class AnimalControl {
    // Listar todos os animais
    async listar(req: Request, res: Response) {
        const animalModel = new AnimalModel();
        const lista_animais = await animalModel.listar();

        res.status(200);
        res.json(lista_animais);
    }

    // Criar animal
    async criar(req: Request, res: Response) {
        const animal = req.body

        const animalModel = new AnimalModel()
        const resultado = await animalModel.criar(animal)

        if (resultado == true) {
            res.status(200)
        } else {
            res.status(409)
        }
        
        res.end()
    }

    // Editar animal
    async editar(req: Request, res: Response) {
        const animal = req.body
        const id = parseInt(req.params.id ?? "")

        const animalModel = new AnimalModel()
        const resultado = await animalModel.editar(animal, id)

        if (resultado == true) {
            res.status(200)
        } else {
            res.status(409)
        }
        
        res.end()
    }

    // Deletar animal
    async deletar(req: Request, res: Response) {
        const id = parseInt(req.params.id ?? "")

        const animalModel = new AnimalModel()
        const resultado = await animalModel.deletar(id)

        if (resultado == true) {
            res.status(200)
        } else {
            res.status(409)
        }
        
        res.end()
    }
}