import pool from "../database/pool"

export default class AnimalModel {
    // Listar todos os animais
    async listar(): Promise<object | null> {
        try {
            const [result] = await pool.query(
                "SELECT * FROM animais"
            )

            return result
        } catch(error) {
            console.error(error)
            return null
        }
    }

    // Criar animal
    async criar(animal: any): Promise<boolean> {
        try {
            const [result] = await pool.query(`
                INSERT INTO animais
                (nome, especie, raca, data_nasc, peso)
                VALUES
                (?, ?, ?, ?, ?)
            `,
            [
                animal.nome,
                animal.especie,
                animal.raca,
                animal.data_nasc,
                animal.peso
            ])

            return true
        } catch(error) {
            console.error(error)
            return false
        }
    }

    // Editar animal
    async editar(animal: any, id: number): Promise<boolean> {
        try {
            const [result] = await pool.query(`
                UPDATE animais
                SET nome=?, especie=?, raca=?, data_nasc=?, peso=?
                WHERE id=?
            `,
            [
                animal.nome,
                animal.especie,
                animal.raca,
                animal.data_nasc,
                animal.peso,
                id
            ])

            return true
        } catch(error) {
            console.error(error)
            return false
        }
    }

    // Deletar animal
    async deletar(id: number): Promise<boolean> {
        try {
            const [result] = await pool.query(`
                DELETE FROM animais
                WHERE id=?
            `,
            [
                id
            ])

            return true
        } catch(error) {
            console.error(error)
            return false
        }
    }
}