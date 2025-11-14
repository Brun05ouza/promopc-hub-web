import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Search, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Header() {
  const { cart, favorites, filters, setFilters } = useApp();

  return (
    <header style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', color: '#fff', padding: '1rem 2rem', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4ecca3', textDecoration: 'none', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>
          PromoPC Hub
        </Link>
        
        <div style={{ flex: 1, display: 'flex', gap: '0.5rem', minWidth: '300px' }}>
          <input
            type="text"
            placeholder="Buscar produtos..."
            value={filters.search}
            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
            style={{ flex: 1, padding: '0.6rem', borderRadius: '4px', border: 'none' }}
          />
          <button style={{ padding: '0.6rem 1rem', background: '#4ecca3', border: 'none', borderRadius: '4px', cursor: 'pointer', transition: 'all 0.2s', color: '#1a1a2e', fontWeight: 'bold' }}>
            <Search size={20} />
          </button>
        </div>

        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link to="/favoritos" style={{ color: '#fff', position: 'relative', textDecoration: 'none' }}>
            <Heart size={24} />
            {favorites.length > 0 && <span style={{ position: 'absolute', top: -8, right: -8, background: '#e94560', borderRadius: '50%', padding: '2px 6px', fontSize: '0.7rem', fontWeight: 'bold' }}>{favorites.length}</span>}
          </Link>
          <Link to="/carrinho" style={{ color: '#fff', position: 'relative', textDecoration: 'none' }}>
            <ShoppingCart size={24} />
            {cart.length > 0 && <span style={{ position: 'absolute', top: -8, right: -8, background: '#e94560', borderRadius: '50%', padding: '2px 6px', fontSize: '0.7rem', fontWeight: 'bold' }}>{cart.length}</span>}
          </Link>
          <Bell size={24} style={{ cursor: 'pointer' }} />
        </nav>
      </div>
    </header>
  );
}
