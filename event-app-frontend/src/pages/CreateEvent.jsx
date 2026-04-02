import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { eventService } from '../services/events';
import { ArrowBack, Send } from '@mui/icons-material';
import '../App.css';

export default function CreateEvent() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await eventService.createEvent(formData);
      navigate('/dashboard');
    } catch (err) { /* Erreur gérée par toast */ }
  };

  return (
    <div className="main-container">
      <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#64748b', fontWeight: 700, marginBottom: '30px' }}>
        <ArrowBack fontSize="small" /> Retour
      </button>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="form-container" style={{ maxWidth: '600px' }}>
          <div style={{ marginBottom: '40px' }}>
            <h1 style={{ fontSize: '2.2rem' }}>Nouvel Événement</h1>
            <p style={{ color: '#64748b' }}>Remplissez les détails pour inviter vos amis.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nom de la soirée</label>
              <input type="text" placeholder="Ex: Tournoi de Poker, Soirée Catan..." required 
                value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
            </div>

            <div className="form-group">
              <label>Date et Heure</label>
              <input type="datetime-local" required 
                value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
            </div>

            <div className="form-group">
              <label>Lieu</label>
              <input type="text" placeholder="Ex: Chez Jean, Bar Le Ludique..." required 
                value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
            </div>

            <div className="form-group">
              <label>Description (Optionnel)</label>
              <textarea rows="4" placeholder="Précisez si chacun doit apporter un encas..."
                value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}
                style={{ padding: '14px 20px', borderRadius: '16px', border: '2px solid #f1f5f9', background: '#f8fafc', resize: 'none' }} />
            </div>

            <button type="submit" className="btn-submit" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <Send fontSize="small" /> Publier l'événement
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
