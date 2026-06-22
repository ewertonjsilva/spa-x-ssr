import { useState } from 'react';

export default function SpaDemo() {
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault(); // Impede o navegador de recarregar a página
        setLoading(true);
        setSubmitted(false);

        try {
            // Faz a requisição assíncrona para o servidor backend
            const response = await fetch('http://localhost:3001/api/search-spa', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ busca: 'dado_da_spa' })
            });

            const data = await response.json();

            if (data.success) {
                setSubmitted(true);
            }
        } catch (error) {
            console.error("Erro na requisição:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', border: '2px solid #646cff', borderRadius: '8px' }}>
            <h3>Exemplo SPA (Single Page Application)</h3>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Digite algo..." required disabled={loading} />
                <button type="submit" disabled={loading} style={{ backgroundColor: '#646cff', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', marginLeft: '10px' }}>
                    {loading ? 'Enviando para a API...' : 'Enviar via SPA (Fetch)'}
                </button>
            </form>

            {/* Feedback visual interno da aplicação */}
            {loading && (
                <div style={{ marginTop: '15px', color: '#646cff', fontWeight: 'bold' }}>
                    🔄 O servidor backend está processando... Mas repare na aba do navegador: ela não se move!
                </div>
            )}

            {submitted && (
                <p style={{ color: 'green', marginTop: '15px', fontWeight: 'bold' }}>
                    ✅ Sucesso! Resposta JSON recebida do servidor e tela atualizada dinamicamente.
                </p>
            )}
        </div>
    );
}