import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleFavorite, favorites, addNotification } = useApp();
  const isFav = favorites.find(p => p.id === product.id);

  const handleAddCart = () => {
    addToCart(product);
    addNotification(`${product.name} adicionado ao carrinho!`);
  };

  return (
    <div style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', transition: 'transform 0.2s', cursor: 'pointer' }}
         onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
         onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
      
      <div style={{ position: 'relative' }}>
        <Link to={`/produto/${product.id}`}>
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
        </Link>
        <span style={{ position: 'absolute', top: '10px', left: '10px', background: 'linear-gradient(135deg, #e94560 0%, #c23b4e 100%)', color: '#fff', padding: '6px 12px', borderRadius: '20px', fontWeight: 'bold', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
          -{product.discount}%
        </span>
        <button onClick={() => toggleFavorite(product)} style={{ position: 'absolute', top: '10px', right: '10px', background: '#fff', border: 'none', borderRadius: '50%', padding: '8px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
          <Heart size={20} fill={isFav ? '#e94560' : 'none'} color={isFav ? '#e94560' : '#333'} />
        </button>
      </div>

      <div style={{ padding: '1rem' }}>
        <Link to={`/produto/${product.id}`} style={{ textDecoration: 'none', color: '#333' }}>
          <h3 style={{ fontSize: '1rem', margin: '0 0 0.5rem 0' }}>{product.name}</h3>
        </Link>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.5rem' }}>
          <Star size={16} fill="#ffa502" color="#ffa502" />
          <span style={{ fontSize: '0.9rem' }}>{product.rating}</span>
          <span style={{ fontSize: '0.8rem', color: '#666' }}>({product.reviews})</span>
        </div>

        <div style={{ marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.9rem', color: '#999', textDecoration: 'line-through' }}>R$ {product.oldPrice}</span>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4ecca3' }}>R$ {product.price}</div>
        </div>

        <button onClick={handleAddCart} style={{ width: '100%', padding: '0.7rem', background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', color: '#4ecca3', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 'bold', transition: 'transform 0.2s', boxShadow: '0 4px 12px rgba(26, 26, 46, 0.4)' }}>
          <ShoppingCart size={18} /> Adicionar
        </button>
      </div>
    </div>
  );
}
