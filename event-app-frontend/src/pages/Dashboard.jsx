import { useEffect, useState } from 'react';
import { eventService } from '../services/events';
import { authService } from '../services/auth';
import { Add, CalendarMonth, LocationOn, East } from '@mui/icons-material';
import '../App.css';

export default function Dashboard() {
  const [data, setData] = useState({ hosted: [], participating: [] });
  const user = authService.getCurrentUser();

  useEffect(() => {
    eventService.getDashboard().then(res => setData({
      hosted: res?.hosted || [],
      participating: res?.participating || []
    }));
  }, []);

  return (
    <div className="main-container">
      {/* HEADER : Bonjour + Bouton */}
      <header className="dashboard-header">
        <div className="welcome-section">
          <p className="badge-host" style={{width: 'fit-content', marginBottom: '10px'}}>Content de vous revoir</p>
          <h1>Bonjour, {user?.name || 'Jean Dupont'}</h1>
          <p>Voici ce qui se prépare pour vos prochaines soirées.</p>
        </div>
        
        <a href="/create-event" className="btn-primary">
          <Add /> Créer un événement
        </a>
      </header>

      {/* SECTION : ORGANISATIONS */}
      <section style={{marginBottom: '60px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px'}}>
          <h2 style={{fontSize: '1.8rem', fontWeight: 800, margin: 0}}>Mes Organisations</h2>
          <div style={{flex: 1, height: '1px', background: '#e2e8f0'}}></div>
          <span style={{color: '#94a3b8', fontWeight: 600}}>{data.hosted.length} soirées</span>
        </div>

        <div className="event-grid">
          {data.hosted.map(event => (
            <EventCard key={event.id} event={event} isHost={true} />
          ))}
          {data.hosted.length === 0 && <EmptyCard />}
        </div>
      </section>

      {/* SECTION : PARTICIPATIONS */}
      <section>
        <div style={{display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px'}}>
          <h2 style={{fontSize: '1.8rem', fontWeight: 800, margin: 0}}>Mes Participations</h2>
          <div style={{flex: 1, height: '1px', background: '#e2e8f0'}}></div>
          <span style={{color: '#94a3b8', fontWeight: 600}}>{data.participating.length} soirées</span>
        </div>

        <div className="event-grid">
          {data.participating.map(event => (
            <EventCard key={event.id} event={event} isHost={false} />
          ))}
        </div>
      </section>
    </div>
  );
}

function EventCard({ event, isHost }) {
  return (
    <a href={`/events/${event.id}`} className="event-card">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px'}}>
        {isHost && <span className="badge-host">Host</span>}
        <span style={{fontSize: '0.8rem', fontWeight: 700, color: event.status === 'CONFIRMED' ? '#10b981' : '#f59e0b'}}>
          ● {event.status === 'CONFIRMED' ? 'Confirmé' : 'Planification'}
        </span>
      </div>

      <h3>{event.title}</h3>
      <p style={{color: '#64748b', fontSize: '0.9rem', marginBottom: '20px', lineClamp: 2}}>
        {event.description || 'Une soirée jeux mémorable se prépare...'}
      </p>

      <div className="event-meta">
        <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
          <CalendarMonth style={{fontSize: '1.2rem', color: '#6366f1'}} />
          <span>{new Date(event.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
          <LocationOn style={{fontSize: '1.2rem', color: '#6366f1'}} />
          <span>{event.location || 'Lieu à définir'}</span>
        </div>
      </div>

      <div style={{marginTop: '25px', display: 'flex', justifyContent: 'flex-end'}}>
        <East style={{color: '#cbd5e1'}} className="arrow" />
      </div>
    </a>
  );
}

function EmptyCard() {
  return (
    <div className="event-card" style={{ 
      gridColumn: '1 / -1', 
      textAlign: 'center', 
      padding: '80px 40px', 
      border: '3px dashed #e2e8f0', 
      background: 'rgba(255,255,255,0.3)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '20px'
    }}>
      <div style={{ 
        fontSize: '4rem', 
        background: '#f5f3ff', 
        width: '100px', 
        height: '100px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        borderRadius: '30px',
        marginBottom: '10px'
      }}>
        🎉
      </div>
      <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: 800 }}>Le calme avant la tempête...</h2>
      <p style={{ color: '#64748b', maxWidth: '400px', margin: '0 auto 20px', fontSize: '1.1rem', lineHeight: '1.6' }}>
        Vous n'avez pas encore d'événements prévus. Pourquoi ne pas lancer une invitation pour une soirée jeux ?
      </p>
      <a href="/create-event" className="btn-primary" style={{ padding: '15px 40px' }}>
        Lancer ma première soirée
      </a>
    </div>
  );
}
