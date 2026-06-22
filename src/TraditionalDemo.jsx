export default function TraditionalDemo() {
  // Verifica se a URL possui o parâmetro de sucesso após o redirecionamento do servidor
  const urlParams = new URLSearchParams(window.location.search);
  const isSuccess = urlParams.get('success') === 'true';

  return (
    <div style={{ padding: '20px', border: '2px solid #ea4c89', borderRadius: '8px', marginTop: '20px' }}>
      <h3>Exemplo Página Tradicional (Multi-Page / SSR)</h3>
      
      {/* 
        Envia os dados nativamente para o servidor na porta 3001. 
        Isso vai travar o navegador no estado de "Loading" na aba.
      */}
      <form action="http://localhost:3001/search-traditional" method="POST">
        <input type="text" name="busca" placeholder="Digite algo..." required />
        <button type="submit" style={{ backgroundColor: '#ea4c89', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', marginLeft: '10px' }}>
          Enviar via Servidor (Nativo)
        </button>
      </form>

      <p style={{ fontSize: '0.9em', color: '#666', marginTop: '10px' }}>
        *Ao clicar, repare no <strong>ícone de carregamento na aba do navegador</strong>. O navegador vai congelar por 3 segundos esperando a resposta.
      </p>

      {isSuccess && (
        <p style={{ color: 'green', marginTop: '15px', fontWeight: 'bold' }}>
          ✅ O servidor processou e o navegador recarregou a página por completo!
        </p>
      )}
    </div>
  );
}