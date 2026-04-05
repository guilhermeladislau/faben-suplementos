import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, Plus, Minus, Trash2 } from 'lucide-react';
import type { CartItem } from '../../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemoveItem: (id: number) => void;
  totalAmount: number;
}

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemoveItem, 
  totalAmount 
}: CartDrawerProps) {
  
  const formattedTotal = totalAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="cart-overlay"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.aside 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="cart-sidebar"
          >
            <div className="cart-header">
              <h3>MEU CARRINHO ({totalItemsCount})</h3>
              <button onClick={onClose} className="close-cart">
                <X size={24} />
              </button>
            </div>

            <div className="cart-items">
              {items.length === 0 ? (
                <div className="empty-cart">
                  <ShoppingCart size={48} />
                  <p>Opa! Seu carrinho está vazio.</p>
                  <button onClick={onClose} className="btn-cta">Ver Suplementos</button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image_url} alt={item.name} />
                    <div className="item-info">
                      <h4>{item.name}</h4>
                      <div className="item-controls">
                        <div className="qty-selector">
                          <button onClick={() => onUpdateQuantity(item.id, -1)}><Minus size={14} /></button>
                          <span>{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.id, 1)}><Plus size={14} /></button>
                        </div>
                        <span className="item-price">{(item.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                      </div>
                    </div>
                    <button onClick={() => onRemoveItem(item.id)} className="remove-item">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="cart-footer">
                <div className="total-row">
                  <span>SUBTOTAL:</span>
                  <strong>{formattedTotal}</strong>
                </div>
                <p className="pix-promo">🚀 10% de desconto no PIX aplicado no checkout!</p>
                <button className="checkout-btn">FINALIZAR COMPRA</button>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
