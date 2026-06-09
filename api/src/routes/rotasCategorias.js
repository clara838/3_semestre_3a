import { Router } from "express";
import { BD } from "../../db.js";
import { autenticarToken } from "../middlewares/autenticacao.js";

const router = Router();

router.get("/", autenticarToken, async (req, res) => {
    try {
        const resultado = await BD.query(`
            SELECT id_categoria, nome
            FROM categoria
            ORDER BY nome 
        `);

        return res.status(200).json(resultado.rows);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Erro ao listar categorias"
        });
    }
});
router.post("/", async (req, res) => {
    const { nome } = req.body;

    try {
        if (!nome) {
            return res.status(400).json({
                message: "Nome é obrigatório"
            });
        }

        const categoriaExistente = await BD.query(
            `
            SELECT id_categoria
            FROM categoria
            WHERE LOWER(nome) = LOWER($1)
            `,
            [nome]
        );

        if (categoriaExistente.rows.length > 0) {
            return res.status(400).json({
                message: "Esta categoria já existe"
            });
        }

        const resultado = await BD.query(
            `
            INSERT INTO categoria (nome)
            VALUES ($1)
            RETURNING id_categoria, nome
            `,
            [nome]
        );

        return res.status(201).json(resultado.rows[0]);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Erro ao criar categoria"
        });
    }
});
router.put("/:id_categoria", async (req, res) => {
    const { id_categoria } = req.params;
    const { nome } = req.body;

    try {
        const verificar = await BD.query(
            `SELECT id_categoria FROM categoria WHERE id_categoria = $1`,
            [id_categoria]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({
                message: "Categoria não encontrada"
            });
        }

        await BD.query(
            `UPDATE categoria
             SET nome = $1
             WHERE id_categoria = $2`,
            [nome, id_categoria]
        );

        return res.status(200).json({
            message: "Categoria atualizada com sucesso"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Erro ao atualizar categoria"
        });
    }
});
router.delete("/:id_categoria", async (req, res) => {
    const { id_categoria } = req.params;

    try {
        const verificar = await BD.query(
            `SELECT id_categoria FROM categoria WHERE id_categoria = $1`,
            [id_categoria]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({
                message: "Categoria não encontrada"
            });
        }

        await BD.query(
            `DELETE FROM categoria WHERE id_categoria = $1`,
            [id_categoria]
        );

        return res.status(200).json({
            message: "Categoria removida com sucesso"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Erro ao remover categoria"
        });
    }
});

export default router;