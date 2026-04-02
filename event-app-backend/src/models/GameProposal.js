const pool = require('../config/database');

class GameProposal {
    static async create(name, proposedById, eventId) {
        const result = await pool.query(
            'INSERT INTO game_proposals (name, proposed_by_id, event_id) VALUES ($1, $2, $3) RETURNING *',
            [name, proposedById, eventId]
        );
        return result.rows[0];
    }

    static async findById(id) {
    const result = await pool.query(
        `SELECT * FROM game_proposals 
         WHERE id = $1`, 
        [id]
    );
    return result.rows[0];
}
    static async getByEventId(eventId) {
        const result = await pool.query(
            `SELECT gp.*, u.name as proposer_name,
             COALESCE(v.vote_count, 0) as vote_count
             FROM game_proposals gp 
             JOIN users u ON gp.proposed_by_id = u.id 
             LEFT JOIN (
                 SELECT game_proposal_id, COUNT(*) as vote_count 
                 FROM votes 
                 GROUP BY game_proposal_id
             ) v ON gp.id = v.game_proposal_id
             WHERE gp.event_id = $1
             ORDER BY vote_count DESC`,
            [eventId]
        );
        return result.rows;
    }

    static async getWinner(eventId) {
        const result = await pool.query(
            `SELECT gp.*, u.name as proposer_name,
             COALESCE(v.vote_count, 0) as vote_count
             FROM game_proposals gp 
             JOIN users u ON gp.proposed_by_id = u.id 
             LEFT JOIN (
                 SELECT game_proposal_id, COUNT(*) as vote_count 
                 FROM votes 
                 GROUP BY game_proposal_id
             ) v ON gp.id = v.game_proposal_id
             WHERE gp.event_id = $1
             ORDER BY vote_count DESC 
             LIMIT 1`,
            [eventId]
        );
        return result.rows[0];
    }
}

module.exports = GameProposal;
