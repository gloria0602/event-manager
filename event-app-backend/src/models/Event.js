const pool = require('../config/database');

class Event {
    static async create(eventData) {
        const { title, description, date, location, maxParticipants, hostId } = eventData;
        const result = await pool.query(
            `INSERT INTO events (title, description, date, location, max_participants, host_id) 
             VALUES ($1, $2, $3, $4, $5, $6) 
             RETURNING *`,
            [title, description, date, location, maxParticipants, hostId]
        );
        return result.rows[0];
    }

    static async findAllUpcoming() {
        const result = await pool.query(
            `SELECT e.*, u.name as host_name 
             FROM events e 
             JOIN users u ON e.host_id = u.id 
             WHERE e.date > NOW() AND e.status != 'CANCELLED'
             ORDER BY e.date ASC`
        );
        return result.rows;
    }

    
    static async findById(id) {
    const result = await pool.query(
        `SELECT e.*, u.name as host_name 
         FROM events e 
         JOIN users u ON e.host_id = u.id 
         WHERE e.id = $1`, 
        [id]
    );
    return result.rows[0];
}

    static async updateStatus(id, status, winningGameId = null) {
        if (winningGameId) {
            const result = await pool.query(
                'UPDATE events SET status = $1, winning_game_id = $2 WHERE id = $3 RETURNING *',
                [status, winningGameId, id]
            );
            return result.rows[0];
        } else {
            const result = await pool.query(
                'UPDATE events SET status = $1 WHERE id = $2 RETURNING *',
                [status, id]
            );
            return result.rows[0];
        }
    }

    static async getHostedEvents(userId) {
        const result = await pool.query(
            `SELECT * FROM events WHERE host_id = $1 ORDER BY date DESC`,
            [userId]
        );
        return result.rows;
    }
}

module.exports = Event;
