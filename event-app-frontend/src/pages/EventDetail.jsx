import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventService } from '../services/events';
import { authService } from '../services/auth';
import { CalendarMonth, LocationOn, Person, SportsEsports, CheckCircle, Add, HowToVote } from '@mui/icons-material';
import '../App.css';

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [newGame, setNewGame] = useState('');
  const user = authService.getCurrentUser();

  useEffect(() => { loadEvent(); }, [id]);

  const loadEvent = async () => {
    try {
      const data = await eventService.getEventById(id);
      setEvent(data);
    } catch (err) { navigate('/dashboard'); }
  };

  const handleVote = async (gameId) => {
    try {
      await eventService.voteForGame(gameId);
      loadEvent();
    } catch (err) { /* Toast géré */ }
  };

  if (!event) return <div className="main-container">Chargement...</div>;

  const isHost = event.hostId === user?.id;
  const totalVotes = event.games?.reduce((sum, g) => sum + (g.votesCount || 0), 0) || 1;

  return (
    <div className="main-container" style={{ animation: 'fadeIn 0.5s ease' }}>
      
      {/* BANDEAU SUPÉRIEUR STYLE "HERO" */}
      <div className="event-card" style={{ 
        background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)', 
        color: 'white', 
        padding: '50px', 
        marginBottom: '40px',
        border: 'none'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ background: 'rgba(255,255,255,0.2)', padding: '5px 15px', borderRadius: '10px', fontSize: '0.8rem', fontWeight: 800 }}>
              {event.status === 'CONFIRMED' ? '✓ ÉVÉNEMENT CONFIRMÉ' : '🕒 EN PLANIFICATION'}
            </span>
            <h1 style={{ color: 'white', fontSize: '3.5rem', margin: '15px 0' }}>{event.title}</h1>
            <p style={{ opacity: 0.9, fontSize: '1.2rem', maxWidth: '600px' }}>{event.description}</p>
          </div>
          {isHost && event.status !== 'CONFIRMED' && (
            <button className="btn-primary" style={{ background: 'white', color: '#6366f1' }} onClick={() => eventService.confirmEvent(id).then(loadEvent)}>
              Confirmer la date
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '40px' }}>
        
        {/* SECTION JEUX & VOTES */}
        <section>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <HowToVote style={{ color: '#6366f1' }} /> Quel jeu voulez-vous jouer ?
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {event.games?.map(game => (
              <div key={game.id} className="event-card" style={{ padding: '25px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                  <h3 style={{ margin: 0 }}>{game.name}</h3>
                  <button onClick={() => handleVote(game.id)} style={{ background: '#6366f1', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '12px', fontWeight: 700, cursor: 'pointer' }}>
                    +1 Vote
                  </button>
                </div>
                {/* Barre de progression visuelle */}
                <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: `${(game.votesCount / totalVotes) * 100}%`, height: '100%', background: 'linear-gradient(to right, #6366f1, #ec4899)', transition: 'width 1s ease' }}></div>
                </div>
                <p style={{ margin: '10px 0 0', fontSize: '0.8rem', color: '#64748b', fontWeight: 700 }}>{game.votesCount || 0} participants ont voté pour ce jeu</p>
              </div>
            ))}

            {/* Input élégant pour proposer un jeu */}
            <div className="event-card" style={{ border: '2px dashed #e2e8f0', background: 'transparent' }}>
              <div style={{ display: 'flex', gap: '15px' }}>
                <input type="text" placeholder="Une idée de jeu ?" value={newGame} onChange={(e) => setNewGame(e.target.value)} 
                  style={{ flex: 1, border: 'none', background: 'none', fontSize: '1.1rem', outline: 'none', fontWeight: 600 }} />
                <button className="btn-primary" onClick={() => eventService.proposeGame(id, newGame).then(() => {setNewGame(''); loadEvent();})}>
                  Proposer
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* INFOS LATÉRALES */}
        <aside>
          <div className="event-card" style={{ position: 'sticky', top: '100px', border: '1px solid #e2e8f0' }}>
            <div className="event-meta" style={{ gap: '25px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ padding: '12px', background: '#f5f3ff', borderRadius: '15px' }}><CalendarMonth style={{ color: '#6366f1' }} /></div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.7rem', color: '#94a3b8', fontWeight: 800, uppercase: 'true' }}>DATE & HEURE</p>
                  <span style={{ fontWeight: 700 }}>{new Date(event.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })} à {new Date(event.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ padding: '12px', background: '#f5f3ff', borderRadius: '15px' }}><LocationOn style={{ color: '#6366f1' }} /></div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.7rem', color: '#94a3b8', fontWeight: 800 }}>LIEU</p>
                  <span style={{ fontWeight: 700 }}>{event.location}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ padding: '12px', background: '#f5f3ff', borderRadius: '15px' }}><Person style={{ color: '#6366f1' }} /></div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.7rem', color: '#94a3b8', fontWeight: 800 }}>ORGANISATEUR</p>
                  <span style={{ fontWeight: 700 }}>{event.host?.name}</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '40px', paddingTop: '30px', borderTop: '1px solid #f1f5f9' }}>
              <h3 style={{ marginBottom: '20px' }}>Participants ({event.participants?.length})</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {event.participants?.map(p => (
                  <div key={p.id} title={p.name} style={{ width: '45px', height: '45px', borderRadius: '15px', background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)', color: '#475569', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 800, border: '2px solid white', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                    {p.name?.charAt(0)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
