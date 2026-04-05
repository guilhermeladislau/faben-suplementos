# 💊 Carlos Suplementos - E-commerce de Performance

Este é um projeto fullstack de um e-commerce especializado em suplementos alimentares e artigos esportivos. O sistema conta com um catálogo dinâmico de produtos, filtragem avançada, sistema de carrinho e uma interface moderna e responsiva.

---

## 🚀 Tecnologias Utilizadas

### Frontend (`client/`)
- **React 19** com **TypeScript**
- **Vite** para build e desenvolvimento rápido
- **React Router Dom 7** para navegação SPA
- **Framer Motion** para animações fluidas
- **Lucide React** para ícones modernos
- **Vanilla CSS** com variáveis globais para estilização

### Backend (`server/`)
- **Node.js** com **Express**
- **TypeScript** para tipagem no servidor
- **CORS** para segurança de comunicação entre domínios
- **JSON File Database** para persistência simples de produtos

---

## 🛠️ Funcionalidades Principais

- **📦 Catálogo Completo:** Visualização de produtos com badges de "Mais Vendido", "Novo" e "Promoção".
- **🔍 Filtros Avançados:** Filtragem dinâmica por categorias (Proteínas, Creatinas, Vegano, etc.), faixa de preço e marca.
- **🛒 Carrinho de Compras:** Adição de itens, controle de quantidade e cálculo automático de total em tempo real.
- **🔥 Sessão de Ofertas:** Filtro inteligente que agrupa todos os produtos com selos promocionais.
- **🏆 Time de Atletas:** Seção dedicada à apresentação dos embaixadores da marca.

---

## 📂 Estrutura do Projeto

```text
D:\siteCarlos\
├── client\             # Frontend em React/Vite
│   ├── src\
│   │   ├── components\ # Componentes reutilizáveis (Navbar, Footer, Cart, Product)
│   │   ├── pages\      # Páginas principais (Home, Category)
│   │   ├── hooks\      # Hooks customizados (useCart)
│   │   └── types\      # Definições de interfaces TypeScript
│   └── ...
└── server\             # Backend em Node/Express
    ├── src\            # Código fonte do servidor
    ├── data\           # JSON com os dados dos produtos
    └── ...
```

---

## 🏁 Como Rodar o Projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado (versão 18 ou superior recomendada).

### 1. Preparando o Backend
Abra um terminal na pasta `server`:
```bash
cd server
npm install
npm run dev
```
O servidor estará rodando em: `http://localhost:3001`

### 2. Preparando o Frontend
Abra um **segundo terminal** na pasta `client`:
```bash
cd client
npm install
npm run dev
```
O site estará disponível em: `http://localhost:5173`

---

## 🌐 Variáveis de Ambiente

No `client/`, certifique-se de configurar o arquivo `.env` (se necessário) apontando para a URL do servidor:
```env
VITE_API_URL=http://localhost:3001/api
```

---

## 📝 Licença
Este projeto foi desenvolvido para fins de portfólio e estudo. Sinta-se à vontade para explorar e modificar.

---
*Desenvolvido com foco em performance e experiência do usuário.*
