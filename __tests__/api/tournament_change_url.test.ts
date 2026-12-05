import { expect, test, vi, describe, beforeEach } from 'vitest';
import { createMocks } from 'node-mocks-http';
import handler from '../../pages/api/tournament_change_url';
import { verifySession } from '../../lib/auth';

vi.mock('../../lib/auth', () => ({
    verifySession: vi.fn(),
    AUTH_COOKIE_NAME: 'auth_token'
}));

const { mockSql } = vi.hoisted(() => ({ mockSql: vi.fn() }));
vi.mock('../../db.js', () => ({ default: mockSql }));

describe('Tournament Change URL API', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test('returns 405 if method is not POST', async () => {
        const { req, res } = createMocks({ method: 'GET' });
        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(405);
        expect(JSON.parse(res._getData()).error).toBe('Method not allowed');
    });

    test('returns 401 if session is invalid or revoked', async () => {
        vi.mocked(verifySession).mockResolvedValueOnce(null);
        const { req, res } = createMocks({
            method: 'POST',
            body: { tournament_id: 't1', page_url: '2026' }
        });
        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(401);
        expect(JSON.parse(res._getData()).error).toBe('Not authenticated');
    });

    test('blocks non-admin organizer/owner from changing tournament URL', async () => {
        vi.mocked(verifySession).mockResolvedValueOnce({
            user: { id: 'org1', role: 'organizer', displayed_name: 'Organizer', is_active: true },
            session: {} as any
        });
        const { req, res } = createMocks({
            method: 'POST',
            body: { tournament_id: 't1', page_url: '2026' }
        });

        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(403);
        expect(JSON.parse(res._getData()).error).toContain('Tylko administrator');
        expect(mockSql).not.toHaveBeenCalled();
    });

    test('blocks non-admin player from changing tournament URL', async () => {
        vi.mocked(verifySession).mockResolvedValueOnce({
            user: { id: 'player1', role: 'player', displayed_name: 'Player', is_active: true },
            session: {} as any
        });
        const { req, res } = createMocks({
            method: 'POST',
            body: { tournament_id: 't1', page_url: '2026' }
        });

        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(403);
        expect(JSON.parse(res._getData()).error).toContain('Tylko administrator');
    });

    test('returns 400 if tournament_id is missing', async () => {
        vi.mocked(verifySession).mockResolvedValueOnce({
            user: { id: 'admin1', role: 'admin', displayed_name: 'Admin', is_active: true },
            session: {} as any
        });
        const { req, res } = createMocks({
            method: 'POST',
            body: { page_url: '2026' }
        });

        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(400);
    });

    test('returns 400 if page_url is not a string or null', async () => {
        vi.mocked(verifySession).mockResolvedValueOnce({
            user: { id: 'admin1', role: 'admin', displayed_name: 'Admin', is_active: true },
            session: {} as any
        });
        const { req, res } = createMocks({
            method: 'POST',
            body: { tournament_id: 't1', page_url: 12345 }
        });

        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(400);
    });

    test('returns 400 if page_url contains protocol or dangerous scheme', async () => {
        vi.mocked(verifySession).mockResolvedValueOnce({
            user: { id: 'admin1', role: 'admin', displayed_name: 'Admin', is_active: true },
            session: {} as any
        });
        const { req, res } = createMocks({
            method: 'POST',
            body: { tournament_id: 't1', page_url: 'https://example.com/2026' }
        });

        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(400);
    });

    test('returns 400 if page_url contains javascript scheme', async () => {
        vi.mocked(verifySession).mockResolvedValueOnce({
            user: { id: 'admin1', role: 'admin', displayed_name: 'Admin', is_active: true },
            session: {} as any
        });
        const { req, res } = createMocks({
            method: 'POST',
            body: { tournament_id: 't1', page_url: 'javascript:alert(1)' }
        });

        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(400);
    });

    test('returns 400 if page_url contains spaces or path traversal', async () => {
        vi.mocked(verifySession).mockResolvedValueOnce({
            user: { id: 'admin1', role: 'admin', displayed_name: 'Admin', is_active: true },
            session: {} as any
        });
        const { req, res } = createMocks({
            method: 'POST',
            body: { tournament_id: 't1', page_url: '../admin' }
        });

        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(400);
    });

    test('returns 400 if page_url exceeds 100 characters', async () => {
        vi.mocked(verifySession).mockResolvedValueOnce({
            user: { id: 'admin1', role: 'admin', displayed_name: 'Admin', is_active: true },
            session: {} as any
        });
        const { req, res } = createMocks({
            method: 'POST',
            body: { tournament_id: 't1', page_url: 'a'.repeat(101) }
        });

        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(400);
    });

    test('returns 404 if tournament is not found', async () => {
        vi.mocked(verifySession).mockResolvedValueOnce({
            user: { id: 'admin1', role: 'admin', displayed_name: 'Admin', is_active: true },
            session: {} as any
        });
        const { req, res } = createMocks({
            method: 'POST',
            body: { tournament_id: 'missing', page_url: '2026' }
        });

        mockSql.mockResolvedValueOnce([]); // tournament check

        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(404);
    });

    test('normalizes leading slashes and sets page_url and page_exists=true for admin (even on finished tournament)', async () => {
        vi.mocked(verifySession).mockResolvedValueOnce({
            user: { id: 'admin1', role: 'admin', displayed_name: 'Admin', is_active: true },
            session: {} as any
        });
        const { req, res } = createMocks({
            method: 'POST',
            body: { tournament_id: 't1', page_url: '  /2026  ' }
        });

        mockSql.mockResolvedValueOnce([{ id: 't1' }]); // tournament check
        mockSql.mockResolvedValueOnce([]); // update

        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(200);
        const body = JSON.parse(res._getData());
        expect(body.page_url).toBe('2026');
        expect(body.page_exists).toBe(true);
        expect(mockSql).toHaveBeenCalledTimes(2);
        const updateCall = mockSql.mock.calls[1];
        expect(updateCall.slice(1)).toEqual(['2026', true, 't1']);
    });

    test('clears page_url and sets page_exists=false when page_url is empty or null', async () => {
        vi.mocked(verifySession).mockResolvedValueOnce({
            user: { id: 'admin1', role: 'admin', displayed_name: 'Admin', is_active: true },
            session: {} as any
        });
        const { req, res } = createMocks({
            method: 'POST',
            body: { tournament_id: 't1', page_url: '   ' }
        });

        mockSql.mockResolvedValueOnce([{ id: 't1' }]); // tournament check
        mockSql.mockResolvedValueOnce([]); // update

        await handler(req as any, res as any);
        expect(res._getStatusCode()).toBe(200);
        const body = JSON.parse(res._getData());
        expect(body.page_url).toBeNull();
        expect(body.page_exists).toBe(false);
        const updateCall = mockSql.mock.calls[1];
        expect(updateCall.slice(1)).toEqual([null, false, 't1']);
    });
});
