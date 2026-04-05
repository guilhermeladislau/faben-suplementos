import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { SlidersHorizontal, PackageSearch } from 'lucide-react';
import ProductCard from '../../components/Product/ProductCard';
import type { Product } from '../../types';

interface CategoryPageProps {
  onAddToCart: (product: Product) => void;
}

export default function CategoryPage({ onAddToCart }: CategoryPageProps) {
  const { categoryName } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filtros locais
  const [maxPrice, setMaxPrice] = useState(500);
  const [selectedBrand, setSelectedBrand] = useState('all');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
        const response = await fetch(`${apiUrl}/products`);
        const data = await response.json();
        
        // Filtra pela categoria da URL (ou mostra todos se for 'todas')
        const filtered = data.filter((p: Product) => {
          if (categoryName === 'todas') return true;
          if (categoryName === 'ofertas') {
            return p.badge && ['Oferta', 'Promoção', 'Melhor Preço', 'Oferta 🔥'].includes(p.badge);
          }
          return p.category.toLowerCase() === categoryName?.toLowerCase();
        });
        
        setProducts(filtered);
      } catch (error) {
        console.error("Erro ao carregar produtos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryName]);

  // Aplica os filtros de preço e marca
  const displayedProducts = products.filter(p => 
    p.price <= maxPrice && 
    (selectedBrand === 'all' || p.brand === selectedBrand)
  );

  // Extrai as marcas únicas disponíveis nesta categoria para o filtro
  const brands = Array.from(new Set(products.map(p => p.brand || 'Marca Própria')));

  const categoryTitle = categoryName === 'todas' ? 'Todos os Produtos' : categoryName;

  return (
    <div className="section-container category-layout">
      <div className="category-header-full">
        <h1>{categoryTitle?.toUpperCase()} <span>EXPLORAR</span></h1>
        <p>{displayedProducts.length} itens encontrados</p>
      </div>

      <div className="category-content-grid">
        {/* Lado Esquerdo: Área dos Produtos */}
        <div className="product-main-area">
          {loading ? (
            <div className="loader">Carregando estoque...</div>
          ) : (
            <div className="product-grid">
              {displayedProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart} 
                />
              ))}
              
              {displayedProducts.length === 0 && (
                <div className="no-results">
                  <PackageSearch size={48} />
                  <p>Não encontramos nada com esses filtros. Tente ajustar o preço.</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Lado Direito: Filtros */}
        <aside className="filter-sidebar">
          <div className="filter-box">
            <div className="filter-title">
              <SlidersHorizontal size={18} />
              <h3>FILTRAR</h3>
            </div>

            <div className="filter-group">
              <h4>Preço até: R$ {maxPrice}</h4>
              <input 
                type="range" 
                min="0" 
                max="1000" 
                step="10" 
                value={maxPrice} 
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="price-range"
              />
            </div>

            <div className="filter-group">
              <h4>Marca</h4>
              <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
                <option value="all">Todas as Marcas</option>
                {brands.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
