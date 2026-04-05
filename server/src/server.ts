import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import products from '../data/products.json';

// Configurações iniciais
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

/**
 * Endpoint para listar produtos
 * Usa a importação direta para garantir que os dados sejam incluídos no bundle
 */
app.get('/api/products', (req, res) => {
  try {
    // Aqui poderíamos adicionar filtros via query params no futuro
    return res.json(products);
  } catch (error) {
    console.error('[SERVER] Erro ao carregar produtos:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Erro interno ao carregar os produtos.' 
    });
  }
});

/**
 * Rota de Health Check
 * Útil para monitorar se o servidor está online
 */
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'online', 
    timestamp: new Date().toISOString() 
  });
});

// Inicialização do servidor (Apenas local)
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log('-------------------------------------------');
    console.log(`🚀 CARLOS SUPLEMENTOS - BACKEND ONLINE`);
    console.log(`📡 Endereço: http://localhost:${PORT}`);
    console.log('-------------------------------------------');
  });
}

// Exporta o app para o Vercel
export default app;
