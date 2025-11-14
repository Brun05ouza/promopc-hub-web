import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus } from 'lucide-react';

export default function Cart() {
  const { cart, removeFromCart, updateQty } = useApp();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = cart.reduce((sum, item) => sum + (item.oldPrice - item.price) * item.qty, 0);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <h1>Carrinho de Compras</h1>

      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', background: '#fff', borderRadius: '8px' }}>
          <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '1rem' }}>Seu carrinho está vazio</p>
          <Link to="/" style={{ padding: '0.8rem 2rem', background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', color: '#4ecca3', textDecoration: 'none', borderRadius: '8px', display: 'inline-block', boxShadow: '0 4px 15px rgba(26, 26, 46, 0.4)', fontWeight: 'bold' }}>
            Continuar Comprando
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <div>
            {cart.map(item => (
              <div key={item.id} style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', marginBottom: '1rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 0.5rem 0' }}>{item.name}</h3>
                  <p style={{ color: '#666', margin: 0 }}>R$ {item.price} cada</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))} style={{ padding: '0.5rem', background: '#f1f1f1', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    <Minus size={16} />
                  </button>
                  <span style={{ padding: '0 1rem', fontWeight: 'bold' }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ padding: '0.5rem', background: '#f1f1f1', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    <Plus size={16} />
                  </button>
                </div>

                <div style={{ fontWeight: 'bold', fontSize: '1.2rem', minWidth: '100px', textAlign: 'right' }}>
                  R$ {(item.price * item.qty).toFixed(2)}
                </div>

                <button onClick={() => removeFromCart(item.id)} style={{ padding: '0.5rem', background: 'linear-gradient(135deg, #e94560 0%, #c23b4e 100%)', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', height: 'fit-content' }}>
            <h2 style={{ marginTop: 0 }}>Resumo</h2>
            <div style={{ borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Subtotal:</span>
                <span>R$ {(total + discount).toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#27ae60', fontWeight: 'bold' }}>
                <span>Desconto:</span>
                <span>-R$ {discount.toFixed(2)}</span>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
              <span>Total:</span>
              <span style={{ color: '#4ecca3' }}>R$ {total.toFixed(2)}</span>
            </div>
            <button style={{ width: '100%', padding: '1rem', background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', color: '#4ecca3', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(26, 26, 46, 0.4)' }}>
              Finalizar Compra
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
