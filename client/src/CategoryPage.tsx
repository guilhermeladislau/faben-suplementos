import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShoppingCart, Star, Filter, SlidersHorizontal } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  badge?: string;
  brand?: string;
}

interface CategoryPageProps {
  addToCart: (product: Product) => void;
}

export default function CategoryPage({ addToCart }: CategoryPageProps) {
  const { categoryName } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Estados de Filtro
  const [maxPrice, setMaxPrice] = useState(500);
  const [selectedBrand, setSelectedBrand] = useState<string>('all');

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
    fetch(`${apiUrl}/products`)
      .then((res) => res.json())
      .then((data) => {
        // Normaliza a categoria para comparação
        const filtered = data.filter((p: Product) => 
          categoryName === 'todas' || 
          p.category.toLowerCase() === categoryName?.toLowerCase()
        );
        setProducts(filtered);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [categoryName]);

  const filteredProducts = products.filter(p => 
    p.price <= maxPrice && 
    (selectedBrand === 'all' || p.brand === selectedBrand)
  );

  const brands = Array.from(new Set(products.map(p => p.brand || 'Marca Própria')));

  return (
    <div className="section-container category-layout">
      <div className="category-header-full">
        <h1>{categoryName?.toUpperCase()} <span>PRODUTOS</span></h1>
        <p>{filteredProducts.length} produtos encontrados</p>
      </div>

      <div className="category-content-grid">
        {/* Sidebar de Filtros (Direita conforme solicitado) */}
        <aside className="filter-sidebar">
          <div className="filter-box">
            <div className="filter-title">
              <SlidersHorizontal size={18} />
              <h3>FILTRAR POR</h3>
            </div>

            <div className="filter-group">
              <h4>Preço Máximo: R$ {maxPrice}</h4>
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

            <div className="filter-group">
              <h4>Ordenar</h4>
              <select>
                <option>Mais Vendidos</option>
                <option>Menor Preço</option>
                <option>Maior Preço</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Grid de Produtos */}
        <div className="product-main-area">
          {loading ? (
            <div className="loader">Carregando produtos...</div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <div key={product.id} className="product-card">
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                  <div className="img-container">
                    <img src={product.image_url} alt={product.name} />
                  </div>
                  <div className="product-info">
                    <div style={{display: 'flex', gap: '2px', marginBottom: '0.5rem'}}>
                      {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#fbbf24" stroke="none" />)}
                    </div>
                    <h3>{product.name}</h3>
                    <div className="price-box">
                      <span className="old-price">R$ {(product.price * 1.25).toFixed(2).replace('.', ',')}</span>
                      <span className="main-price">R$ {product.price.toFixed(2).replace('.', ',')}</span>
                      <span className="pix-price">R$ {(product.price * 0.9).toFixed(2).replace('.', ',')} no PIX</span>
                    </div>
                    <button className="buy-btn" onClick={() => addToCart(product)}>
                      <ShoppingCart size={18} />
                      ADICIONAR
                    </button>
                  </div>
                </div>
              ))}
              {filteredProducts.length === 0 && (
                <div className="no-results">
                  <Filter size={48} />
                  <p>Nenhum produto encontrado com esses filtros.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
