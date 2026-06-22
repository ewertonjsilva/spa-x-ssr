import { useState } from 'react';

export default function SpaDemo() {
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setSubmitted(false);

        // Simula uma requisição de API de 2 segundos
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 2000);
    };

    return (
        <div style={{ padding: '20px', border: '2px solid #646cff', borderRadius: '8px' }}>
            <h3>Exemplo SPA (Single Page Application)</h3>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Digite algo..." required disabled={loading} />
                <button type="submit" disabled={loading}>
                    {loading ? 'Enviando...' : 'Enviar via SPA'}
                </button>
            </form>

            {/* Loader interno da aplicação */}
            {loading && (
                <div style={{ marginTop: '15px', color: '#646cff' }}>
                    🔄 Carregando dados da API em segundo plano... (A aba do navegador não mexe!)
                </div>
            )}

            {submitted && <p style={{ color: 'green', marginTop: '15px' }}>✅ Sucesso! Dados atualizados via estado.</p>}
        </div>
    );
}