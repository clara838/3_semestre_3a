import { Router } from "express";
import { BD } from "../../db.js";
import { autenticarToken } from "../middlewares/autenticacao.js";

const router = Router();

router.get("/", autenticarToken, async (req, res) => {

    try {

        const resultado = await BD.query(`
            SELECT
                s.*,
                u.nome AS usuario,
                c.nome AS categoria
            FROM servicos s
            INNER JOIN usuario u
                ON u.id_usuario = s.id_usuario
            INNER JOIN categoria c
                ON c.id_categoria = s.id_categoria
            ORDER BY s.id_servicos
        `);

        return res.status(200).json(resultado.rows);

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: "Erro ao listar serviços"
        });
    }
});

router.get("/:id", autenticarToken, async (req, res) => {

    const { id } = req.params;

    try {

        const resultado = await BD.query(
            `
            SELECT *
            FROM servicos
            WHERE id_servicos = $1
            `,
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                message: "Serviço não encontrado"
            });
        }

        return res.status(200).json(resultado.rows[0]);

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: "Erro ao buscar serviço"
        });
    }
});

router.post("/", autenticarToken, async (req, res) => {

    const {
        id_usuario,
        id_categoria,
        nome,
        descricao,
        preco,
        tipo
    } = req.body;

    try {

        await BD.query(
            `
            INSERT INTO servicos
            (
                id_usuario,
                id_categoria,
                nome,
                descricao,
                preco,
                tipo,
                status
            )
            VALUES
            ($1,$2,$3,$4,$5,$6,'ativo')
            `,
            [
                id_usuario,
                id_categoria,
                nome,
                descricao,
                preco,
                tipo
            ]
        );

        return res.status(201).json({
            message: "Serviço cadastrado com sucesso"
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: "Erro ao cadastrar serviço"
        });
    }
});

router.put("/:id", autenticarToken, async (req, res) => {

    const { id } = req.params;

    const {
        nome,
        descricao,
        preco,
        status
    } = req.body;

    try {

        await BD.query(
            `
            UPDATE servicos
            SET
                nome = $1,
                descricao = $2,
                preco = $3,
                status = $4
            WHERE id_servicos = $5
            `,
            [
                nome,
                descricao,
                preco,
                status,
                id
            ]
        );

        return res.status(200).json({
            message: "Serviço atualizado"
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: "Erro ao atualizar serviço"
        });
    }
});

router.delete("/:id", autenticarToken, async (req, res) => {

    const { id } = req.params;

    try {

        await BD.query(
            `DELETE FROM servicos WHERE id_servicos = $1`,
            [id]
        );

        return res.status(200).json({
            message: "Serviço removido"
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: "Erro ao remover serviço"
        });
    }
});

export default router;