import { Link } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import '../App.css';

export default function Login() {
  return (
    <div style={{ 
      minHeight: '90vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '20px' 
    }}>
      <div className="form-container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p className="badge-host" style={{ margin: '0 auto 15px' }}>Accès Membre</p>
          <h1 style={{ fontSize: '2.5rem' }}>Bon retour !</h1>
          <p style={{ color: '#64748b' }}>Entrez vos accès pour rejoindre la partie.</p>
        </div>

        <LoginForm />

        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
            Nouveau ici ?{' '}
            <Link to="/register" style={{ color: '#6366f1', fontWeight: 800, textDecoration: 'none' }}>
              Créer un compte
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
