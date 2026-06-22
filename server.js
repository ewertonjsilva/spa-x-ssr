// server.js
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Habilita o CORS para que a SPA consiga fazer requisições para cá
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // Permite receber JSON da SPA

// 1. ROTA TRADICIONAL (Já criamos antes)
app.post('/search-traditional', (req, res) => {
    setTimeout(() => {
        res.redirect(`http://localhost:5173/?success=true`);
    }, 3000);
});

// 2. ROTA SPA (Nova)
app.post('/api/search-spa', (req, res) => {
    // ⏳ O mesmo delay de 3 segundos para uma comparação justa!
    setTimeout(() => {
        // A SPA não quer um redirecionamento, ela só quer os dados de resposta
        res.json({ success: true, message: "Dados processados via API com sucesso!" });
    }, 3000);
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});