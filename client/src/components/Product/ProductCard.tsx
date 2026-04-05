import { ShoppingCart, Star } from 'lucide-react';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const pixPrice = product.price * 0.9;
  const oldPrice = product.price * 1.25;

  const formatPrice = (value: number) => 
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <div className="product-card">
      {product.badge && <span className="product-badge">{product.badge}</span>}
      
      <div className="img-container">
        <img src={product.image_url} alt={product.name} loading="lazy" />
      </div>

      <div className="product-info">
        <div style={{ display: 'flex', gap: '2px', marginBottom: '0.5rem' }}>
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} fill="#fbbf24" stroke="none" />
          ))}
        </div>
        
        <h3>{product.name}</h3>

        <div className="price-box">
          <span className="old-price">{formatPrice(oldPrice)}</span>
          <span className="main-price">{formatPrice(product.price)}</span>
          <span className="pix-price">{formatPrice(pixPrice)} no PIX</span>
        </div>

        <button 
          className="buy-btn" 
          onClick={() => onAddToCart(product)}
          aria-label={`Adicionar ${product.name} ao carrinho`}
        >
          <ShoppingCart size={18} />
          COMPRAR AGORA
        </button>
      </div>
    </div>
  );
}
