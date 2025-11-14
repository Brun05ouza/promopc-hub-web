import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

export default function Favorites() {
  const { favorites } = useApp();

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
      <h1>Meus Favoritos</h1>

      {favorites.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', background: '#fff', borderRadius: '8px' }}>
          <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '1rem' }}>Você ainda não tem favoritos</p>
          <Link to="/" style={{ padding: '0.8rem 2rem', background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', color: '#4ecca3', textDecoration: 'none', borderRadius: '8px', display: 'inline-block', boxShadow: '0 4px 15px rgba(26, 26, 46, 0.4)', fontWeight: 'bold' }}>
            Explorar Produtos
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {favorites.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </div>
  );
}
