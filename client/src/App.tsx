import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout e Componentes Globais
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import CartDrawer from './components/Cart/CartDrawer';

// Páginas
import HomePage from './pages/Home/HomePage';
import CategoryPage from './pages/Category/CategoryPage';

// Hooks e Tipos
import { useCart } from './hooks/useCart';
import type { Product } from './types';

// Estilos
import './App.css';

/**
 * AppContent contém a estrutura principal da aplicação.
 * Separamos do Router para ter acesso ao hook useNavigate se necessário no futuro.
 */
function AppContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Custom Hook para gerenciar toda a lógica do carrinho
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    totalAmount,
    totalItemsCount
  } = useCart();

  // Carrega os produtos em destaque para a Home
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
        const response = await fetch(`${apiUrl}/products`);
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Erro ao conectar com o servidor:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  return (
    <div className="app-container">
      {/* Componentes Globais que aparecem em todas as páginas */}
      <Navbar onOpenCart={() => setIsCartOpen(true)} cartCount={totalItemsCount} />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        totalAmount={totalAmount}
      />

      {/* Roteamento das Páginas */}
      <Routes>
        <Route 
          path="/" 
          element={
            <HomePage 
              products={products} 
              loading={loading} 
              onAddToCart={addToCart} 
            />
          } 
        />
        <Route 
          path="/categoria/:categoryName" 
          element={<CategoryPage onAddToCart={addToCart} />} 
        />
      </Routes>

      <Footer />
    </div>
  );
}

/**
 * Ponto de entrada principal envolto no Router
 */
export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
