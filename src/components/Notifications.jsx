import { useApp } from '../context/AppContext';
import { CheckCircle } from 'lucide-react';

export default function Notifications() {
  const { notifications } = useApp();

  return (
    <div style={{ position: 'fixed', top: '80px', right: '20px', zIndex: 1000, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {notifications.map(notif => (
        <div key={notif.id} style={{ background: '#27ae60', color: '#fff', padding: '1rem 1.5rem', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: '0.5rem', animation: 'slideIn 0.3s ease' }}>
          <CheckCircle size={20} />
          <span>{notif.msg}</span>
        </div>
      ))}
    </div>
  );
}
