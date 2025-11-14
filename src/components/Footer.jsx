import { Facebook, Instagram, Twitter, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 100%)', color: '#fff', padding: '3rem 2rem 1rem', marginTop: '4rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        <div>
          <h3 style={{ color: '#4ecca3', marginTop: 0 }}>PromoPC Hub</h3>
          <p style={{ color: '#aaa' }}>As melhores ofertas em PCs, notebooks e acessórios. Economize com descontos de até 30%!</p>
        </div>

        <div>
          <h4>Atendimento</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#aaa' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Phone size={16} />
              <span>(11) 1234-5678</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={16} />
              <span>contato@promopchub.com</span>
            </div>
          </div>
        </div>

        <div>
          <h4>Institucional</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <a href="#" style={{ color: '#aaa', textDecoration: 'none' }}>Sobre Nós</a>
            <a href="#" style={{ color: '#aaa', textDecoration: 'none' }}>Política de Privacidade</a>
            <a href="#" style={{ color: '#aaa', textDecoration: 'none' }}>Termos de Uso</a>
            <a href="#" style={{ color: '#aaa', textDecoration: 'none' }}>Trocas e Devoluções</a>
          </div>
        </div>

        <div>
          <h4>Redes Sociais</h4>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#" style={{ color: '#fff' }}><Facebook size={24} /></a>
            <a href="#" style={{ color: '#fff' }}><Instagram size={24} /></a>
            <a href="#" style={{ color: '#fff' }}><Twitter size={24} /></a>
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid #333', paddingTop: '1rem', textAlign: 'center', color: '#666' }}>
        <p>© 2024 PromoPC Hub. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
