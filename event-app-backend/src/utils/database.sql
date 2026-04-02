-- 1. Supprimer les tables (Ordre inverse pour éviter les blocages)
DROP TABLE IF EXISTS votes CASCADE;
DROP TABLE IF EXISTS game_proposals CASCADE;
DROP TABLE IF EXISTS event_members CASCADE;
DROP TABLE IF EXISTS events CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- 2. Créer les tables (Ordre logique des dépendances)

-- 'users' en premier (indépendante)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 'events' en deuxième (dépend de 'users')
CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    date TIMESTAMP NOT NULL,
    location VARCHAR(255),
    max_participants INTEGER,
    status VARCHAR(50) DEFAULT 'PLANNED',
    host_id INTEGER REFERENCES users(id),
    winning_game_id INTEGER, -- On le laisse simple pour éviter les cercles vicieux
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 'event_members' (dépend de 'users' et 'events')
CREATE TABLE event_members (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    event_id INTEGER REFERENCES events(id),
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, event_id)
);

-- 'game_proposals' (dépend de 'users' et 'events')
CREATE TABLE game_proposals (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    proposed_by_id INTEGER REFERENCES users(id),
    event_id INTEGER REFERENCES events(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 'votes' en dernier (dépend de 'users' et 'game_proposals')
CREATE TABLE votes (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    game_proposal_id INTEGER REFERENCES game_proposals(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, game_proposal_id)
);

-- 3. Insérer les données
INSERT INTO users (email, password, name) VALUES 
('test@test.com', '$2b$10$YourHashedPasswordHere', 'Test User');

-- 4. Droits pour l'utilisateur de l'application
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO app_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO app_user;
