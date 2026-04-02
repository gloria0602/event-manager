import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/auth';
import { Person, Email, Lock, ArrowForward } from '@mui/icons-material';
import '../App.css'; // Import important pour le style

export default function Register() {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '' 
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authService.register(formData);
      navigate('/dashboard');
    } catch (error) {
      console.error('Registration error:', error);
      // Ici tu pourrais ajouter un petit message d'erreur rouge
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="form-container">
        
        {/* En-tête stylisé */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ 
            display: 'inline-flex', 
            padding: '12px', 
            background: '#f5f3ff', 
            borderRadius: '20px', 
            color: '#6366f1',
            marginBottom: '15px'
          }}>
            <Person fontSize="large" />
          </div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Créer un compte</h1>
          <p style={{ color: '#64748b', fontWeight: 500 }}>Rejoignez l'aventure Event Manager</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Champ Nom */}
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Person style={{ fontSize: '1rem', color: '#6366f1' }} /> Nom complet
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ex: Jean Dupont"
              required
            />
          </div>

          {/* Champ Email */}
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Email style={{ fontSize: '1rem', color: '#6366f1' }} /> Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="jean@exemple.com"
              required
            />
          </div>

          {/* Champ Mot de passe */}
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Lock style={{ fontSize: '1rem', color: '#6366f1' }} /> Mot de passe
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••"
              minLength="6"
              required
            />
            <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '5px' }}>Minimum 6 caractères</p>
          </div>

          {/* Bouton de soumission */}
          <button 
            type="submit" 
            className="btn-submit" 
            disabled={loading}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '10px',
              opacity: loading ? 0.7 : 1 
            }}
          >
            {loading ? 'Création en cours...' : "S'inscrire"}
            {!loading && <ArrowForward fontSize="small" />}
          </button>
        </form>

        {/* Pied de formulaire */}
        <div style={{ marginTop: '30px', textAlign: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '25px' }}>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
            Déjà un compte ?{' '}
            <Link to="/login" style={{ color: '#6366f1', fontWeight: 800, textDecoration: 'none' }}>
              Connectez-vous
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
