# 🧪 SPA vs Página Tradicional: Demonstração Didática de UX

Este projeto foi desenvolvido para demonstrar visualmente e na prática a diferença na Experiência do Usuário (UX) entre uma **Página Tradicional (Multi-Page Application / SSR)** e uma **SPA (Single Page Application)**. 

Ambos os cenários realizam uma requisição para o mesmo servidor backend Node.js, que possui um **delay artificial de 3 segundos**, permitindo comparar como o navegador se comporta em cada modelo durante a espera.

---

## 📽️ Observações ao executar o projeto

### 🔴 1. Gatilho do Cenário Tradicional
> *"Ao clicar no botão Tradicional, o navegador faz uma requisição completa. Notem como a aba do navegador fica girando o ícone de carregamento. O navegador 'trava' a experiência do usuário aguardando o servidor responder. Quando responde após 3 segundos, a tela pisca e recarrega do zero."*

### 🔵 2. Gatilho do Cenário SPA
> *"Clicando no botão que simula o SPA, o servidor também vai demorar 3 segundos para responder, mas vejam a diferença: a aba do navegador permanece intacta. O site não pisca. Nós colocamos um indicador de carregamento dentro do nosso próprio layout para avisar o usuário. O app continua fluido."*

---

## 🛠️ Estrutura do Projeto

O projeto é dividido em duas partes:
1. **Frontend (`Vite + React`):** Contém a interface com os dois formulários de teste.
2. **Backend (`Express`):** Um servidor local simples para processar as requisições e aplicar o delay de 3 segundos.

### 🗂️ Arquivos do Servidor (`server.js`)
Certifique-se de que o backend está configurado com o suporte a CORS e a rota de redirecionamento:

```javascript
// server.js
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Rota Tradicional (Navegador aguarda e sofre redirecionamento)
app.post('/search-traditional', (req, res) => {
  setTimeout(() => {
    res.redirect('http://localhost:5173/?success=true');
  }, 3000); 
});

// Rota SPA (Resposta JSON em segundo plano)
app.post('/api/search-spa', (req, res) => {
  setTimeout(() => {
    res.json({ success: true, message: "Dados processados via API!" });
  }, 3000);
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
```

## 🚀 Como Executar o Projeto

### 1. Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### 2. Instalação das Dependências
No diretório raiz do projeto, instale as dependências do Frontend e do Servidor Backend:

```bash
# Instalar dependências do ecossistema Vite/React
npm install

# Instalar dependências do Servidor Backend
npm install express cors
```

### 3. Inicialização (Dois Terminais)

Para que o exemplo funcione perfeitamente, você precisará rodar o Frontend e o Backend simultaneamente em dois terminais separados:

* **Terminal 1 (Frontend Vite):**
  ```bash
  npm run dev
  ```

  *O frontend estará acessível em `http://localhost:5173`*

* **Terminal 2 (Backend Node):**
  ```bash
  node server.js
  ```

  O servidor estará rodando na porta 3001

| Característica | Página Tradicional (Multi-Page) | SPA (Single Page Application) |
| :--- | :--- | :--- |
| **Comportamento da Aba** | Ícone de *loading* nativo do navegador gira. | Permanece estática, sem alteração visual nativa. |
| **Transição de Tela** | A tela inteira pisca em branco ao recarregar. | Apenas componentes específicos se atualizam. |
| **Estado da Aplicação** | Todo o estado da memória do React é perdido (reiniciado). | O estado é mantido intacto na memória. |
| **Feedback Visual** | Controlado pelo navegador (bloqueante). | Controlado pelo desenvolvedor (loaders/spinners customizados). |