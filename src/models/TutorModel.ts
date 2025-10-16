import pool from "../database/pool"

export default class TutorModel {
    // Listar todos os tutores
    async listar(): Promise<object | null> {
        try {
            const [result] = await pool.query(
                "SELECT * FROM tutores"
            )

            return result
        } catch(error) {
            console.error(error)
            return null
        }
    }

    // Criar tutor
    async criar(tutor: any): Promise<boolean> {
        try {
            const [result] = await pool.query(`
                INSERT INTO tutores
                (nome, telefone)
                VALUES
                (?, ?)
            `,
            [
                tutor.nome,
                tutor.telefone
            ])

            return true
        } catch(error) {
            console.error(error)
            return false
        }
    }

    // Editar tutor
    async editar(tutor: any, id: number): Promise<boolean> {
        try {
            const [result] = await pool.query(`
                UPDATE tutores
                SET nome=?, telefone=?
                WHERE id=?
            `,
            [
                tutor.nome,
                tutor.telefone,
                id
            ])

            return true
        } catch(error) {
            console.error(error)
            return false
        }
    }

    // Deletar tutor
    async deletar(id: number): Promise<boolean> {
        try {
            const [result] = await pool.query(`
                DELETE FROM tutores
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