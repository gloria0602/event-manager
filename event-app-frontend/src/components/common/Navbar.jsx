import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/auth';
import { Logout, SportsEsports } from '@mui/icons-material';

export default function Navbar() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!authService.isAuthenticated()) return null;

  return (
    <nav style={{
      padding: '20px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: 'rgba(255, 255, 255, 0.4)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <Link to="/" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '10px', 
        textDecoration: 'none',
        color: '#0f172a',
        fontWeight: 900,
        fontSize: '1.2rem'
      }}>
        <div style={{ background: '#6366f1', color: 'white', padding: '8px', borderRadius: '12px', display: 'flex' }}>
          <SportsEsports />
        </div>
        Event Manager
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
        <Link to="/dashboard" style={{ textDecoration: 'none', color: '#64748b', fontWeight: 600, fontSize: '0.9rem' }}>Tableau de bord</Link>
        <button 
          onClick={handleLogout}
          style={{
            background: '#fee2e2',
            color: '#ef4444',
            border: 'none',
            padding: '10px 15px',
            borderRadius: '12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontWeight: 700
          }}
        >
          <Logout fontSize="small" /> Quitter
        </button>
      </div>
    </nav>
  );
}
