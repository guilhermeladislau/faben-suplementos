import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenCart: () => void;
  cartCount: number;
}

export default function Navbar({ onOpenCart, cartCount }: NavbarProps) {
  const [isCatMenuOpen, setIsCatMenuOpen] = useState(false);

  const categories = [
    { name: 'Proteínas', slug: 'proteina' },
    { name: 'Creatinas', slug: 'creatina' },
    { name: 'Aminoácidos', slug: 'aminoacidos' },
    { name: 'Vitaminas', slug: 'vitaminas' },
    { name: 'Pré-treinos', slug: 'pre-treino' },
    { name: 'Recuperação', slug: 'recuperacao' },
    { name: 'Termogênicos', slug: 'termogenicos' },
    { name: 'Vegano', slug: 'vegano' },
    { name: 'Vegetariano', slug: 'vegetariano' },
    { name: 'Acessórios', slug: 'acessorios' },
    { name: 'Outros', slug: 'outros' }
  ];

  return (
    <header>
      <div className="navbar">
        <div className="nav-content">
          <Link to="/" className="logo">
            FABEN <span>SUPLEMENTOS</span>
          </Link>

          <div className="nav-search">
            <input type="text" placeholder="Whey, Creatina, Pré-treino..." />
            <Search size={20} />
          </div>

          <div className="nav-actions">
            <div className="nav-item">
              <span>Olá, faça seu login</span>
              <strong>MINHA CONTA</strong>
            </div>
            <button className="cart-btn" onClick={onOpenCart}>
              <ShoppingCart size={20} />
              <span className="cart-label">MEU CARRINHO</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </div>

      <nav className="cat-menu">
        <div className="cat-content">
          <div 
            className="cat-dropdown-container"
            onMouseEnter={() => setIsCatMenuOpen(true)}
            onMouseLeave={() => setIsCatMenuOpen(false)}
          >
            <button className="cat-drop-btn">
              Categorias <ChevronRight size={14} className={isCatMenuOpen ? 'rotate-90' : ''} />
            </button>
            
            <AnimatePresence>
              {isCatMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="cat-dropdown-menu"
                >
                  <Link to="/categoria/todas" onClick={() => setIsCatMenuOpen(false)}>Todas as Categorias</Link>
                  {categories.map((cat) => (
                    <Link key={cat.slug} to={`/categoria/${cat.slug}`} onClick={() => setIsCatMenuOpen(false)}>
                      {cat.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="main-links">
            <Link to="/categoria/proteina">Proteínas</Link>
            <Link to="/categoria/creatina">Creatinas</Link>
            <Link to="/categoria/pre-treino">Pré-Treinos</Link>
            <Link to="/categoria/ofertas">Ofertas 🔥</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
