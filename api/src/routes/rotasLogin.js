import { Router } from "express";
import { BD } from "../../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.SECRET_KEY || "sua_chave_secreta";

const router = Router();


router.post("/", async (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({
            message: "Email e senha são obrigatórios"
        });
    }

    if (!SECRET_KEY) {
        return res.status(500).json({
            message: "Erro de configuração do servidor (SECRET_KEY ausente)"
        });
    }

    try {
        const comando = `
            SELECT
                id_usuario,
                nome,
                email,
                senha,
                tipo_acesso
            FROM usuario
            WHERE email = $1
        `;

        const resultado = await BD.query(comando, [email]);

        if (resultado.rows.length === 0) {
            return res.status(401).json({
                message: "Credenciais inválidas"
            });
        }

        const usuario = resultado.rows[0];

        const senhaCorreta = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaCorreta) {
            return res.status(401).json({
                message: "Credenciais inválidas"
            });
        }

        const token = jwt.sign(
            {
                id_usuario: usuario.id_usuario,
                email: usuario.email,
                tipo_acesso: usuario.tipo_acesso
            },
            SECRET_KEY,
            {
                expiresIn: "8h"
            }
        );

        return res.status(200).json({
            message: "Login realizado com sucesso",
            token,
            usuario: {
                id_usuario: usuario.id_usuario,
                nome: usuario.nome,
                email: usuario.email,
                tipo_acesso: usuario.tipo_acesso
            }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Erro interno do servidor"
        });
    }
});

export default router;