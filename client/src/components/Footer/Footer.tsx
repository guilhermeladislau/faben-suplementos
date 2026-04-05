export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h4>FABEN SUPLEMENTOS</h4>
          <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: '1.4' }}>
            A maior loja de suplementos direto da fábrica. 
            Qualidade garantida e o melhor preço do Brasil.
          </p>
        </div>
        
        <div className="footer-col">
          <h4>INSTITUCIONAL</h4>
          <ul>
            <li>Quem Somos</li>
            <li>Políticas de Envio</li>
            <li>Termos de Uso</li>
            <li>Trabalhe Conosco</li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4>ATENDIMENTO</h4>
          <ul>
            <li>(11) 9999-9999</li>
            <li>Seg. a Sex. das 08h às 18h</li>
            <li>suporte@carlossuplementos.com.br</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© {year} FABEN SUPLEMENTOS - TODOS OS DIREITOS RESERVADOS.</p>
      </div>
    </footer>
  );
}
