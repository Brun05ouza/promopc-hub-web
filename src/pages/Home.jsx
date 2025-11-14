import { useApp } from '../context/AppContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';
import { Zap } from 'lucide-react';

export default function Home() {
  const { filters } = useApp();

  const filtered = products.filter(p => {
    if (filters.category && p.category !== filters.category) return false;
    if (filters.brand && p.brand !== filters.brand) return false;
    if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
    if (filters.search && !p.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', padding: '3rem', borderRadius: '16px', marginBottom: '2rem', color: '#fff', textAlign: 'center', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)' }}>
        <h1 style={{ fontSize: '2.5rem', margin: '0 0 1rem 0', textShadow: '2px 2px 4px rgba(0,0,0,0.2)', color: '#4ecca3' }}>Ofertas Imperdíveis em PCs e Acessórios</h1>
        <p style={{ fontSize: '1.2rem', margin: 0, opacity: 0.95 }}>Descontos de até 30% em produtos selecionados!</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'start' }}>
        <aside style={{ width: '280px', flexShrink: 0 }}>
          <Filters />
        </aside>

        <main style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Zap size={24} color="#ffa502" />
            <h2 style={{ margin: 0 }}>Ofertas Relâmpago ({filtered.length})</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {filtered.map(product => <ProductCard key={product.id} product={product} />)}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
              <p style={{ fontSize: '1.2rem' }}>Nenhum produto encontrado com os filtros selecionados.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
