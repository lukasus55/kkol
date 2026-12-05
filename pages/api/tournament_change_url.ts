import type { NextApiRequest, NextApiResponse } from 'next';
import type { Tournament } from '../../types/db';
import sql from '../../db.js';
import { verifySession } from '../../lib/auth';

interface TournamentChangeUrlRequest extends NextApiRequest {
    body: {
        tournament_id?: string;
        page_url?: string | null;
    };
}

/**
 * @swagger
 * /api/tournament_change_url:
 *   post:
 *     summary: Change tournament page URL
 *     description: Sets or clears the internal page URL (page_url and page_exists) assigned to a tournament. Restricted exclusively to global administrators. Verifies active server session.
 *     tags: [Tournaments]
 *     security:
 *       - cookieAuth: []
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tournament_id
 *             properties:
 *               tournament_id:
 *                 type: string
 *               page_url:
 *                 type: string
 *                 nullable: true
 *                 description: Relative internal path (e.g. "2026"), or empty/null to remove the link
 *     responses:
 *       200:
 *         description: Tournament URL updated successfully
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Missing permissions - only global administrators can change tournament URL
 *       404:
 *         description: Tournament not found
 *       405:
 *         description: Method not allowed
 *       500:
 *         description: Internal server error
 */
export default async function handler(request: TournamentChangeUrlRequest, response: NextApiResponse) {
    if (request.method !== 'POST') {
        return response.status(405).json({ error: "Method not allowed" });
    }

    try {
        const auth = await verifySession(request);
        if (!auth) {
            return response.status(401).json({ error: "Not authenticated" });
        }

        if (auth.user.role !== 'admin') {
            return response.status(403).json({ error: "Tylko administrator może zmienić link do turnieju." });
        }

        const { tournament_id, page_url } = request.body || {};

        if (!tournament_id || typeof tournament_id !== 'string' || !tournament_id.trim()) {
            return response.status(400).json({ error: "Nieprawidłowe ID turnieju." });
        }

        if (page_url !== undefined && page_url !== null && typeof page_url !== 'string') {
            return response.status(400).json({ error: "Nieprawidłowy format linku." });
        }

        const rawUrl = typeof page_url === 'string' ? page_url.trim() : '';
        const cleanedUrl = rawUrl.replace(/^\/+/, '');

        if (cleanedUrl.length > 100) {
            return response.status(400).json({ error: "Link może mieć maksymalnie 100 znaków." });
        }

        if (cleanedUrl && (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(cleanedUrl) || cleanedUrl.includes('://'))) {
            return response.status(400).json({ error: "Podaj ścieżkę wewnętrzną (np. 2026), bez protokołu." });
        }

        if (cleanedUrl && (/\s/.test(cleanedUrl) || cleanedUrl.includes('..'))) {
            return response.status(400).json({ error: "Link nie może zawierać spacji ani '..'." });
        }

        const finalUrl = cleanedUrl || null;
        const pageExists = Boolean(finalUrl);

        const tournamentCheck = await sql<Pick<Tournament, 'id'>[]>`
            SELECT id FROM tournaments WHERE id = ${tournament_id}
        `;
        if (tournamentCheck.length === 0) {
            return response.status(404).json({ error: "Turniej nie został znaleziony." });
        }

        await sql`
            UPDATE tournaments
            SET page_url = ${finalUrl}, page_exists = ${pageExists}
            WHERE id = ${tournament_id}
        `;

        return response.status(200).json({
            message: finalUrl ? "Link do turnieju został zaktualizowany." : "Link do turnieju został usunięty.",
            page_url: finalUrl,
            page_exists: pageExists
        });
    } catch (error: any) {
        console.error("Change Tournament URL Error:", error);
        return response.status(500).json({ error: "Wystąpił błąd podczas zmiany linku turnieju." });
    }
}
