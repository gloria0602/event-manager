import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Importation des composants et pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateEvent from './pages/CreateEvent';
import EventDetail from './pages/EventDetail';
import Navbar from './components/common/Navbar';

// Simulation ou Import du service d'authentification 
// (Assure-toi que localStorage est utilisé pour stocker le token du backend)
const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  if (!token) return false;

  // Optionnel : Vérifier si le token est expiré (15min) côté client
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 > Date.now();
  } catch (e) {
    return false;
  }
};

// Composant pour protéger les routes
function PrivateRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* La Toaster permet d'afficher les erreurs 401 ou succès du backend */}
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }} 
        />
        
        <Navbar />

        <main className="container mx-auto px-4 py-8">
          <Routes>
            {/* Routes Publiques */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Routes Privées (Synchronisées avec tes endpoints backend) */}
            <Route path="/" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />
            
            <Route path="/dashboard" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />

            {/* Correspond à ton POST /api/events */}
            <Route path="/create-event" element={
              <PrivateRoute>
                <CreateEvent />
              </PrivateRoute>
            } />

            {/* Correspond à ton GET /api/events/:id et aux votes */}
            <Route path="/events/:id" element={
              <PrivateRoute>
                <EventDetail />
              </PrivateRoute>
            } />

            {/* Redirection si la page n'existe pas */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
