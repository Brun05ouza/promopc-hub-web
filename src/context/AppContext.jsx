import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [filters, setFilters] = useState({ category: '', minPrice: 0, maxPrice: 10000, brand: '', search: '' });

  useEffect(() => {
    const saved = localStorage.getItem('promopc-data');
    if (saved) {
      const data = JSON.parse(saved);
      setCart(data.cart || []);
      setFavorites(data.favorites || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('promopc-data', JSON.stringify({ cart, favorites }));
  }, [cart, favorites]);

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(p => p.id !== id));
  const updateQty = (id, qty) => setCart(prev => prev.map(p => p.id === id ? { ...p, qty } : p));
  const toggleFavorite = (product) => {
    setFavorites(prev => prev.find(p => p.id === product.id) ? prev.filter(p => p.id !== product.id) : [...prev, product]);
  };
  const addNotification = (msg) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, msg }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000);
  };

  return (
    <AppContext.Provider value={{ cart, favorites, notifications, filters, setFilters, addToCart, removeFromCart, updateQty, toggleFavorite, addNotification }}>
      {children}
    </AppContext.Provider>
  );
};
