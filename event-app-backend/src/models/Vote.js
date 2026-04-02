const pool = require('../config/database');

class Vote {
    static async addVote(userId, gameProposalId) {
        const result = await pool.query(
            'INSERT INTO votes (user_id, game_proposal_id) VALUES ($1, $2) RETURNING *',
            [userId, gameProposalId]
        );
        return result.rows[0];
    }

    static async removeVote(userId, gameProposalId) {
        await pool.query(
            'DELETE FROM votes WHERE user_id = $1 AND game_proposal_id = $2',
            [userId, gameProposalId]
        );
    }

    static async hasUserVoted(userId, gameProposalId) {
        const result = await pool.query(
            'SELECT * FROM votes WHERE user_id = $1 AND game_proposal_id = $2',
            [userId, gameProposalId]
        );
        return result.rows.length > 0;
    }

    static async getUserVotesForEvent(userId, eventId) {
        const result = await pool.query(
            `SELECT v.*, gp.name as game_name 
             FROM votes v 
             JOIN game_proposals gp ON v.game_proposal_id = gp.id 
             WHERE v.user_id = $1 AND gp.event_id = $2`,
            [userId, eventId]
        );
        return result.rows;
    }
}

module.exports = Vote;
