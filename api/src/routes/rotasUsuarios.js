import { Router } from "express";
import { BD } from "../../db.js";
import bcrypt from "bcrypt";
import { autenticarToken } from "../middlewares/autenticacao.js";

const router = Router();

router.get("/", autenticarToken, async (req, res) => {
    try {
        const comando = `
            SELECT
                id_usuario,
                nome,
                email,
                tipo_acesso
            FROM usuario
        `;

        const usuarios = await BD.query(comando);

        return res.status(200).json(usuarios.rows);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Erro ao listar usuários"
        });
    }
});


router.get("/:id_usuario", autenticarToken, async (req, res) => {
    const { id_usuario } = req.params;

    try {
        const comando = `
            SELECT
                id_usuario,
                nome,
                email,
                tipo_acesso
            FROM usuario
            WHERE id_usuario = $1
        `;

        const usuario = await BD.query(comando, [id_usuario]);

        if (usuario.rows.length === 0) {
            return res.status(404).json({
                message: "Usuário não encontrado"
            });
        }

        return res.status(200).json(usuario.rows[0]);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Erro ao buscar usuário"
        });
    }
});


router.post("/", async (req, res) => {
    const {
        nome,
        email,
        senha,
        tipo_acesso
    } = req.body;

    try {
        if (!nome || !email || !senha || !tipo_acesso) {
            return res.status(400).json({
                message: "Todos os campos são obrigatórios"
            });
        }

        const verificarEmail = await BD.query(
            `SELECT id_usuario FROM usuario WHERE email = $1`,
            [email]
        );

        if (verificarEmail.rows.length > 0) {
            return res.status(409).json({
                message: "Email já cadastrado"
            });
        }

        const senhaCriptografada = await bcrypt.hash(senha, 10);

        const comando = `
            INSERT INTO usuario
            (nome, email, senha, tipo_acesso)
            VALUES ($1, $2, $3, $4)
        `;

        await BD.query(comando, [
            nome,
            email,
            senhaCriptografada,
            tipo_acesso
        ]);

        return res.status(201).json({
            message: "Usuário cadastrado com sucesso"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Erro ao cadastrar usuário"
        });
    }
});


router.put("/:id_usuario", async (req, res) => {
    const { id_usuario } = req.params;

    const {
        nome,
        email,
        senha,
        tipo_acesso
    } = req.body;

    try {
        const verificar = await BD.query(
            `SELECT id_usuario FROM usuario WHERE id_usuario = $1`,
            [id_usuario]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({
                message: "Usuário não encontrado"
            });
        }

        const senhaCriptografada = await bcrypt.hash(senha, 10);

        const comando = `
            UPDATE usuario
            SET
                nome = $1,
                email = $2,
                senha = $3,
                tipo_acesso = $4
            WHERE id_usuario = $5
        `;

        await BD.query(comando, [
            nome,
            email,
            senhaCriptografada,
            tipo_acesso,
            id_usuario
        ]);

        return res.status(200).json({
            message: "Usuário atualizado com sucesso"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Erro ao atualizar usuário"
        });
    }
});


router.delete("/:id_usuario", async (req, res) => {
    const { id_usuario } = req.params;

    try {
        const verificar = await BD.query(
            `SELECT id_usuario FROM usuario WHERE id_usuario = $1`,
            [id_usuario]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({
                message: "Usuário não encontrado"
            });
        }

        // deletar dependências em transação para evitar erros de FK
        await BD.query('BEGIN');

        // deletar solicitações que pertencem ao usuário ou que referenciam serviços do usuário
        await BD.query(
            `DELETE FROM solicitacao
             WHERE id_usuario = $1
             OR id_servico IN (SELECT id_servicos FROM servicos WHERE id_usuario = $1)`,
            [id_usuario]
        );

        // deletar serviços do usuário
        await BD.query(
            `DELETE FROM servicos WHERE id_usuario = $1`,
            [id_usuario]
        );

        // deletar usuário
        await BD.query(
            `DELETE FROM usuario WHERE id_usuario = $1`,
            [id_usuario]
        );

        await BD.query('COMMIT');

        return res.status(200).json({
            message: "Usuário removido com sucesso"
        });

    } catch (error) {
        try { await BD.query('ROLLBACK'); } catch (e) { console.error('Rollback falhou', e); }
        console.error(error);
        return res.status(500).json({
            error: "Erro ao remover usuário"
        });
    }
});

export default router;