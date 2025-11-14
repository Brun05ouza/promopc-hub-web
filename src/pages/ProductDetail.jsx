import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useApp } from '../context/AppContext';
import { ShoppingCart, Heart, Star, TrendingDown, Package } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === +id);
  const { addToCart, toggleFavorite, favorites, addNotification } = useApp();
  const isFav = favorites.find(p => p.id === product?.id);

  if (!product) return <div style={{ padding: '2rem', textAlign: 'center' }}>Produto não encontrado</div>;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <Link to="/" style={{ color: '#4ecca3', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block', fontWeight: 'bold' }}>← Voltar</Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', background: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <div>
          <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: '8px' }} />
        </div>

        <div>
          <h1 style={{ fontSize: '2rem', marginTop: 0 }}>{product.name}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Star size={20} fill="#ffa502" color="#ffa502" />
            <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{product.rating}</span>
            <span style={{ color: '#666' }}>({product.reviews} avaliações)</span>
          </div>

          <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#e94560', marginBottom: '0.5rem' }}>
              <TrendingDown size={20} />
              <span style={{ fontWeight: 'bold' }}>Desconto de {product.discount}%</span>
            </div>
            <div style={{ fontSize: '1.2rem', color: '#999', textDecoration: 'line-through' }}>De: R$ {product.oldPrice}</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#4ecca3' }}>Por: R$ {product.price}</div>
            <div style={{ color: '#27ae60', marginTop: '0.5rem' }}>Economize R$ {product.oldPrice - product.price}</div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h3>Especificações:</h3>
            <p style={{ color: '#666' }}>{product.specs}</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: product.stock > 10 ? '#27ae60' : '#ff4757' }}>
            <Package size={20} />
            <span>{product.stock} unidades em estoque</span>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={() => { addToCart(product); addNotification('Produto adicionado ao carrinho!'); }} style={{ flex: 1, padding: '1rem', background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', color: '#4ecca3', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', boxShadow: '0 4px 15px rgba(26, 26, 46, 0.4)' }}>
              <ShoppingCart size={20} /> Adicionar ao Carrinho
            </button>
            <button onClick={() => toggleFavorite(product)} style={{ padding: '1rem', background: isFav ? 'linear-gradient(135deg, #e94560 0%, #c23b4e 100%)' : '#fff', color: isFav ? '#fff' : '#333', border: '2px solid #e94560', borderRadius: '8px', cursor: 'pointer' }}>
              <Heart size={24} fill={isFav ? '#fff' : 'none'} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
