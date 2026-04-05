import { motion } from 'framer-motion';
import ProductCard from '../../components/Product/ProductCard';
import type { Product } from '../../types';
import elcarlito from '../../assets/elcarlito.jpg'

interface HomeProps {
  products: Product[];
  loading: boolean;
  onAddToCart: (product: Product) => void;
}

export default function HomePage({ products, loading, onAddToCart }: HomeProps) {
  const athletes = [
    { name: "El Carlito", role: "Sucessor do Aquaman", img: elcarlito },
    { name: "Ana Beatriz", role: "Fitness Model", img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1000&auto=format&fit=crop" },
    { name: "Marcos Hulk", role: "Powerlifting", img: "https://images.unsplash.com/photo-1541534741688-6078c64b52d3?q=80&w=1000&auto=format&fit=crop" },
    { name: "Carla Cross", role: "Crossfit Champion", img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1000&auto=format&fit=crop" }
  ];

  return (
    <main>
      <section className="hero">
        <div className="hero-banner">
          <div className="hero-text">
            <h1>O COMBUSTÍVEL QUE O SEU <span>CORPO MERECE</span></h1>
            <p>Alta performance com preço de fábrica. Direto para você.</p>
            <a href="#produtos" className="btn-cta">VER PROMOÇÕES</a>
          </div>
        </div>
      </section>

      <section className="section-container" id="produtos">
        <div className="section-header">
          <h2>OS MAIS <span>VENDIDOS</span></h2>
        </div>

        {loading ? (
          <div className="loader">Buscando estoque atualizado...</div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart} 
              />
            ))}
          </div>
        )}
      </section>

      {/* Seção de Atletas Patrocinados */}
      <section className="athletes-section">
        <div className="section-container">
          <div className="section-header">
            <h2 style={{ color: 'white' }}>TIME <span>FABEN SUPLEMENTOS</span></h2>
            <p style={{ color: '#888' }}>Elite da performance representada pelos melhores.</p>
          </div>
          
          <div className="athletes-grid">
            {athletes.map((athlete, index) => (
              <motion.div 
                key={index}
                className="athlete-card"
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="athlete-img-wrapper">
                  <img src={athlete.img} alt={athlete.name} />
                  <div className="athlete-info-overlay">
                    <h3>{athlete.name}</h3>
                    <span>{athlete.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
