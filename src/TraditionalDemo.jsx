import { useState, useEffect } from 'react';

export default function TraditionalDemo() {
    // Verifica se a URL possui o parâmetro de sucesso após o "reload"
    const urlParams = new URLSearchParams(window.location.search);
    const isSuccess = urlParams.get('success') === 'true';

    const handleSubmit = (e) => {
        e.preventDefault();

        // Para simular o loading nativo do navegador antes de ir para a próxima "página",
        // nós forçamos uma requisição que vai resetar o estado atual do browser.
        // Usamos um timeout para dar tempo do usuário ver o clique, e então simulamos o reload.
        const inputVal = e.target.elements[0].value;

        // Força o navegador a recarregar a página passando parâmetros na URL (como um formulário GET tradicional)
        window.location.href = `${window.location.origin}${window.location.pathname}?search=${inputVal}&success=true`;
    };

    return (
        <div style={{ padding: '20px', border: '2px solid #ea4c89', borderRadius: '8px', marginTop: '20px' }}>
            <h3>Exemplo Página Tradicional (Simulação de Multi-Page)</h3>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Digite algo..." required />
                <button type="submit" style={{ backgroundColor: '#ea4c89' }}>
                    Enviar Tradicional
                </button>
            </form>

            <p style={{ fontSize: '0.9em', color: '#666' }}>
                *Ao clicar, observe a <strong>aba do seu navegador</strong>. Ela vai piscar e mostrar o ícone de carregamento nativo.
            </p>

            {isSuccess && (
                <p style={{ color: 'green', marginTop: '15px' }}>
                    ✅ Página recarregada inteiramente pelo servidor/navegador!
                </p>
            )}
        </div>
    );
}