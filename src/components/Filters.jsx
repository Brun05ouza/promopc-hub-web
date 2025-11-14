import { useApp } from '../context/AppContext';
import { categories, brands } from '../data/products';

export default function Filters() {
  const { filters, setFilters } = useApp();

  return (
    <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h3 style={{ marginTop: 0 }}>Filtros</h3>
      
      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Categoria</label>
        <select value={filters.category} onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}>
          {categories.map(cat => <option key={cat} value={cat === 'Todos' ? '' : cat}>{cat}</option>)}
        </select>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Marca</label>
        <select value={filters.brand} onChange={(e) => setFilters(prev => ({ ...prev, brand: e.target.value }))} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}>
          {brands.map(brand => <option key={brand} value={brand === 'Todos' ? '' : brand}>{brand}</option>)}
        </select>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Preço</label>
        <input type="number" placeholder="Mín" value={filters.minPrice} onChange={(e) => setFilters(prev => ({ ...prev, minPrice: +e.target.value }))} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd', marginBottom: '0.5rem' }} />
        <input type="number" placeholder="Máx" value={filters.maxPrice} onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: +e.target.value }))} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }} />
      </div>

      <button onClick={() => setFilters({ category: '', minPrice: 0, maxPrice: 10000, brand: '', search: '' })} style={{ width: '100%', padding: '0.6rem', background: 'linear-gradient(135deg, #e94560 0%, #c23b4e 100%)', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 2px 8px rgba(233, 69, 96, 0.3)' }}>
        Limpar Filtros
      </button>
    </div>
  );
}
