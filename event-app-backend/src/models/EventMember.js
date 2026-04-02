const pool = require('../config/database');

class EventMember {
    static async addMember(userId, eventId) {
        const result = await pool.query(
            'INSERT INTO event_members (user_id, event_id) VALUES ($1, $2) RETURNING *',
            [userId, eventId]
        );
        return result.rows[0];
    }

    static async removeMember(userId, eventId) {
        await pool.query(
            'DELETE FROM event_members WHERE user_id = $1 AND event_id = $2',
            [userId, eventId]
        );
    }

    static async getEventMembers(eventId) {
        const result = await pool.query(
            `SELECT u.id, u.name, u.email, em.joined_at 
             FROM event_members em 
             JOIN users u ON em.user_id = u.id 
             WHERE em.event_id = $1`,
            [eventId]
        );
        return result.rows;
    }

    static async getUserParticipatingEvents(userId) {
        const result = await pool.query(
            `SELECT e.*, u.name as host_name 
             FROM event_members em 
             JOIN events e ON em.event_id = e.id 
             JOIN users u ON e.host_id = u.id 
             WHERE em.user_id = $1 
             ORDER BY e.date ASC`,
            [userId]
        );
        return result.rows;
    }

    static async isUserParticipating(userId, eventId) {
        const result = await pool.query(
            'SELECT * FROM event_members WHERE user_id = $1 AND event_id = $2',
            [userId, eventId]
        );
        return result.rows.length > 0;
    }

    static async getParticipantCount(eventId) {
        const result = await pool.query(
            'SELECT COUNT(*) FROM event_members WHERE event_id = $1',
            [eventId]
        );
        return parseInt(result.rows[0].count);
    }
}

module.exports = EventMember;
