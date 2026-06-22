import SpaDemo from './SpaDemo';
import TraditionalDemo from './TraditionalDemo';

export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ textAlign: 'center' }}>SPA vs Página Tradicional</h1>
      <p style={{ textAlign: 'center', color: '#666' }}>
        Perfeito para demonstrar a experiência do usuário (UX) em cada modelo.
      </p>
      <hr style={{ margin: '30px 0', borderColor: '#eee' }} />

      <SpaDemo />
      <TraditionalDemo />
    </div>
  );
}