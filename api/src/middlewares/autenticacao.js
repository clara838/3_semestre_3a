import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.SECRET_KEY || "sua_chave_secreta";

export function autenticarToken(req, res, next){
     // suportar Authorization: Bearer <token>, x-access-token, query token ou body token
     const authHeader = req.headers['authorization'] || req.headers['Authorization'];
     let token = null;

     if(authHeader){
         const parts = authHeader.split(' ');
         token = parts.length === 2 ? parts[1] : parts[0];
     }

     if(!token) token = req.headers['x-access-token'] || req.query.token || req.body && req.body.token;

     if(!token){
         return res.status(401).json({ message: 'Token não fornecido' });
     }

     jwt.verify(token, SECRET_KEY, (error, usuario) => {
         if (error) {
             return res.status(403).json({ message: 'Token inválido ou expirado' });
         }

         req.usuario = usuario;
         next();
     });
}