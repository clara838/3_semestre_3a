import express from 'express';
import { BD, testarConexao } from './db.js';
import rotasUsuarios from './src/routes/rotasUsuarios.js';
import rotasCategorias from './src/routes/rotasCategorias.js';
import rotasServicos from './src/routes/rotasServicos.js';
import rotasSolicitacoes from './src/routes/rotasSolicitacoes.js';
import rotasLogin from './src/routes/rotasLogin.js';

import cors from 'cors';
import documentacao from './config/swagger.js';

const app = express();

app.use(cors());
app.use(express.json());

// Swagger personalizado
app.get('/swagger', (req, res) => {

    res.send(`<!DOCTYPE html>
<html>
<head>
    <title>API BuscaServ</title>
    <meta charset="utf-8"/>
    <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist/swagger-ui.css">
</head>
<body>

<div id="swagger-ui"></div>

<script src="https://unpkg.com/swagger-ui-dist/swagger-ui-bundle.js"></script>

<script>
SwaggerUIBundle({
    spec: ${JSON.stringify(documentacao)},
    dom_id: '#swagger-ui'
})
</script>

</body>
</html>`);
});

testarConexao();

// rota inicial
app.get('/', (req, res) => {
    res.redirect('/swagger');
});

// rotas
app.use('/usuarios', rotasUsuarios);
app.use('/categorias', rotasCategorias);
app.use('/servicos', rotasServicos);
app.use('/solicitacoes', rotasSolicitacoes);
app.use('/login', rotasLogin);

const porta = process.env.PORT || 3000;

app.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`);
});