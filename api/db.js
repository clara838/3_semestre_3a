import { Pool } from 'pg';

 const BD = new Pool({
   connectionString: "postgres://postgres.ylfyabvfisibgzvohsel:C1e9WTIiwNThX9oZ@aws-1-us-east-1.pooler.supabase.com:5432/postgres",
     ssl: {
         rejectUnauthorized: false 
   }
 })

// const BD = new Pool({
    // user: 'postgres',
    // host: 'localhost',
    // password: 'admin',
    // database: 'busc_serv', 
    // port: 5432
// });

const testarConexao = async () => {
    try {
        const cliente = await BD.connect();
        console.log('Conexão estabelecida');
        cliente.release();
    } catch (error) {
        console.error('Erro ao conectar com o banco:', error.message);
    }
};

export {BD, testarConexao} 