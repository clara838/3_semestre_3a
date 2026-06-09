import { Router } from "express";
import { BD } from "../../db.js";
import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.SECRET_KEY || "sua_chave_secreta";

const router = Router();

router.get("/", async (req, res) => {
    try {
        const resultado = await BD.query(`
            SELECT
                s.*,
                u.nome AS usuario,
                sv.nome AS servico
            FROM solicitacao s
            INNER JOIN usuario u
                ON u.id_usuario = s.id_usuario
            INNER JOIN servicos sv
                ON sv.id_servicos = s.id_servico
            ORDER BY s.id_solicitacao
        `);

        return res.status(200).json(resultado.rows);

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: "Erro ao listar solicitações"
        });
    }
});

router.post("/", async (req, res) => {

    // tentar obter token (opcional). Se presente, verifica e usa o id do token
    let tokenUser = null;
    try {
        const authHeader = req.headers['authorization'] || req.headers['Authorization'];
        let token = null;
        if (authHeader) {
            const parts = authHeader.split(' ');
            token = parts.length === 2 ? parts[1] : parts[0];
        }
        if (!token) token = req.headers['x-access-token'] || req.query.token || req.body && req.body.token;
        if (token) {
            tokenUser = jwt.verify(token, SECRET_KEY);
        }
    } catch (e) {
        // token inválido: ignoramos e seguimos sem autenticação (não interrompe)
        tokenUser = null;
    }

    const {
        id_servico,
        numero_ordem,
        nota,
        comentario
    } = req.body;

    // determinar id_usuario: preferir tokenUser, permitir body quando não houver token
    let id_usuario = null;
    if (tokenUser && tokenUser.id_usuario) {
        // se cliente enviou id diferente no body, só aceitar se tokenUser for admin
        if (req.body.id_usuario && Number(req.body.id_usuario) !== Number(tokenUser.id_usuario)) {
            if (tokenUser.tipo_acesso && String(tokenUser.tipo_acesso).toLowerCase() === 'admin') {
                id_usuario = req.body.id_usuario;
            } else {
                id_usuario = tokenUser.id_usuario;
            }
        } else {
            id_usuario = tokenUser.id_usuario;
        }
    } else {
        id_usuario = req.body.id_usuario ?? null;
    }

    // Validações básicas de entrada
    if (nota != null) {
        const notaNum = Number(nota);
        if (Number.isNaN(notaNum) || notaNum < 0 || notaNum > 5) {
            return res.status(400).json({
                message: "Campo 'nota' inválido: deve ser um número entre 0 e 5"
            });
        }
    }

    // aceita 'status' opcional enviado pelo cliente, mas valida/normaliza o valor
    const _statusRaw = req.body.status;
    const _statusMap = {
        'pendente': 'Pendente',
        'concluido': 'Concluido',
        'concluído': 'Concluido',
        'em andamento': 'Em Andamento',
        'em_andamento': 'Em Andamento',
        'cancelado': 'Cancelado'
    };

    let status;
    if (_statusRaw != null) {
        const key = String(_statusRaw).toLowerCase();
        status = _statusMap[key];
        if (!status) {
            return res.status(400).json({
                message: "Campo 'status' inválido"
            });
        }
    } else {
        status = "Pendente";
    }

    try {

        if (!id_usuario || !id_servico) {
            return res.status(400).json({
                message: "id_usuario e id_servico são obrigatórios"
            });
        }

        const usuario = await BD.query(
            `SELECT id_usuario FROM usuario WHERE id_usuario = $1`,
            [id_usuario]
        );

        if (usuario.rows.length === 0) {
            return res.status(404).json({
                message: "Usuário não encontrado"
            });
        }

        const servico = await BD.query(
            `SELECT id_servicos FROM servicos WHERE id_servicos = $1`,
            [id_servico]
        );

        if (servico.rows.length === 0) {
            return res.status(404).json({
                message: "Serviço não encontrado"
            });
        }

        // garante que `numero_ordem` não viole a restrição de unicidade
        let numeroOrdemToInsert = numero_ordem ?? null;
        if (numeroOrdemToInsert != null) {
            const check = await BD.query(
                `SELECT 1 FROM solicitacao WHERE numero_ordem = $1`,
                [numeroOrdemToInsert]
            );

            if (check.rows.length > 0) {
                const maxRes = await BD.query(
                    `SELECT COALESCE(MAX(numero_ordem), 0) AS max FROM solicitacao`
                );
                numeroOrdemToInsert = Number(maxRes.rows[0].max) + 1;
            }
        }

        const insertResult = await BD.query(
            `
            INSERT INTO solicitacao
            (
                id_usuario,
                id_servico,
                numero_ordem,
                status,
                nota,
                comentario
            )
            VALUES
            ($1,$2,$3,$4,$5,$6)
            RETURNING id_solicitacao
            `,
            [
                id_usuario,
                id_servico,
                numeroOrdemToInsert ?? null,
                status,
                nota ?? null,
                comentario ?? null
            ]
        );

        const idCriado = insertResult.rows[0].id_solicitacao;

        const resultado = await BD.query(`
            SELECT
                s.id_solicitacao,
                s.id_usuario,
                s.id_servico,
                s.numero_ordem,
                s.status,
                s.nota,
                s.comentario,
                u.nome AS usuario,
                sv.nome AS servico
            FROM solicitacao s
            INNER JOIN usuario u ON u.id_usuario = s.id_usuario
            INNER JOIN servicos sv ON sv.id_servicos = s.id_servico
            WHERE s.id_solicitacao = $1
        `, [idCriado]);

        return res.status(201).json({
            message: "Solicitação criada com sucesso",
            solicitacao: resultado.rows[0]
        });

    } catch (error) {
        console.error("ERRO AO CRIAR SOLICITAÇÃO:");
        console.error(error);

        return res.status(500).json({
            error: error.message,
            detalhe: error.detail || null
        });
    }
});

router.put("/:id", async (req, res) => {

    const { id } = req.params;

    const {
        status,
        nota,
        comentario
    } = req.body;

    try {

        await BD.query(
            `
            UPDATE solicitacao
            SET
                status = $1,
                nota = $2,
                comentario = $3
            WHERE id_solicitacao = $4
            `,
            [
                status,
                nota,
                comentario,
                id
            ]
        );

        return res.status(200).json({
            message: "Solicitação atualizada"
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: "Erro ao atualizar solicitação"
        });
    }
});

router.delete("/:id", async (req, res) => {

    const { id } = req.params;

    try {

        await BD.query(
            `DELETE FROM solicitacao WHERE id_solicitacao = $1`,
            [id]
        );

        return res.status(200).json({
            message: "Solicitação removida"
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: "Erro ao remover solicitação"
        });
    }
});

export default router;