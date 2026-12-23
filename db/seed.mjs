import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcrypt';
import postgres from 'postgres';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
    console.error('Missing DATABASE_URL in environment (.env).');
    process.exit(1);
}

const shouldReset = process.argv.includes('--reset');
const DEV_PASSWORD = process.env.SEED_PASSWORD || 'password123';

// Deterministic UUIDv7 IDs so repeated runs are idempotent and pass isUUIDv7() validation.
const IDS = {
    poll2027: '0194b8c0-0000-7000-8000-000000000001',
    poll2026: '0194b8c0-0000-7000-8000-000000000002',
    q2027Games: '0194b8c0-0001-7000-8000-000000000001',
    q2027Day: '0194b8c0-0001-7000-8000-000000000002',
    q2026Format: '0194b8c0-0001-7000-8000-000000000003',
};

const sql = postgres(DATABASE_URL, { max: 1 });

async function ensureSchema() {
    const schemaPath = path.join(__dirname, 'schema.sql');
    await sql.file(schemaPath);
    console.log('✓ Schema ensured (db/schema.sql)');
}

async function resetTables() {
    await sql`
        TRUNCATE TABLE
            checked_answers,
            questions_poll_labels,
            poll_labels,
            poll_default_options,
            options,
            questions,
            polls,
            gd_scores,
            gd_levels,
            event_results,
            events,
            results,
            tournament_organizers,
            tournaments,
            availability_overrides,
            availability_defaults,
            sessions,
            trivia,
            players
        RESTART IDENTITY CASCADE
    `;
    console.log('✓ All tables truncated');
}

async function seedPlayers() {
    const passwordHash = await bcrypt.hash(DEV_PASSWORD, 10);
    // Player IDs match the hardcoded IDs used on /2024, /2025, and /2026 pages.
    const players = [
        { id: 'admin', displayed_name: 'Admin KKOL', email: 'admin@kkol.local', role: 'admin' },
        { id: 'kostys', displayed_name: 'Kostyś', email: 'kostys@kkol.local', role: 'organizer' },
        { id: 'harnas', displayed_name: 'Harnoldihno', email: 'harnas@kkol.local', role: 'user' },
        { id: 'kukula', displayed_name: 'Kukuła', email: 'kukula@kkol.local', role: 'user' },
        { id: 'damidami2', displayed_name: 'DamiDami2', email: 'damidami2@kkol.local', role: 'user' },
    ];

    for (const p of players) {
        await sql`
            INSERT INTO players (id, displayed_name, password_hash, email, role, is_active)
            VALUES (${p.id}, ${p.displayed_name}, ${passwordHash}, ${p.email}, ${p.role}, TRUE)
            ON CONFLICT (id) DO NOTHING
        `;
    }
    console.log(`✓ Players seeded (${players.length}) — dev password: ${DEV_PASSWORD}`);
}

async function seedTournaments() {
    // Tournament IDs match hardcoded RankingTable / CompactCalendar props on /2024, /2025, /2026.
    const tournaments = [
        {
            id: 'kol2024',
            displayed_name: 'Karwińska Olimpiada 2024',
            page_exists: true,
            page_url: '2024',
            finished: true,
            start_date: '2024-06-15',
            end_date: '2024-06-16',
            displayed_date: '15–16 czerwca 2024',
            tier: 'S',
        },
        {
            id: 'kol2025',
            displayed_name: 'Karwińska Olimpiada 2025',
            page_exists: true,
            page_url: '2025',
            finished: true,
            start_date: '2025-07-12',
            end_date: '2025-07-13',
            displayed_date: '12–13 lipca 2025',
            tier: 'S',
        },
        {
            id: 'catan_2025',
            displayed_name: 'Turniej Catana 2025',
            page_exists: false,
            page_url: null,
            finished: true,
            start_date: '2025-10-10',
            end_date: '2025-10-10',
            displayed_date: '10 października 2025',
            tier: 'A',
        },
        {
            id: 'szachy_2026',
            displayed_name: 'Turniej Szachowy 2026',
            page_exists: false,
            page_url: null,
            finished: true,
            start_date: '2026-03-21',
            end_date: '2026-03-21',
            displayed_date: '21 marca 2026',
            tier: 'B',
        },
        {
            id: 'kol2026',
            displayed_name: 'Karwińska Olimpiada 2026',
            page_exists: true,
            page_url: '2026',
            finished: false,
            start_date: '2026-02-01',
            end_date: '2026-12-31',
            displayed_date: 'Sezon 2026',
            tier: 'S',
        },
        {
            id: 'kol2027',
            displayed_name: 'Karwińska Olimpiada 2027',
            page_exists: true,
            page_url: '2027',
            finished: false,
            start_date: '2027-01-15',
            end_date: '2027-06-30',
            displayed_date: 'Styczeń – Czerwiec 2027',
            tier: 'S',
        },
    ];

    for (const t of tournaments) {
        await sql`
            INSERT INTO tournaments (id, displayed_name, page_exists, page_url, finished, start_date, end_date, displayed_date, tier)
            VALUES (${t.id}, ${t.displayed_name}, ${t.page_exists}, ${t.page_url}, ${t.finished}, ${t.start_date}, ${t.end_date}, ${t.displayed_date}, ${t.tier})
            ON CONFLICT (id) DO NOTHING
        `;
    }

    const organizers = [
        { tournament_id: 'kol2024', player_id: 'admin', role: 'owner' },
        { tournament_id: 'kol2025', player_id: 'admin', role: 'owner' },
        { tournament_id: 'kol2025', player_id: 'kostys', role: 'manager' },
        { tournament_id: 'kol2026', player_id: 'admin', role: 'owner' },
        { tournament_id: 'kol2026', player_id: 'kostys', role: 'manager' },
        { tournament_id: 'catan_2025', player_id: 'kostys', role: 'owner' },
        { tournament_id: 'szachy_2026', player_id: 'kostys', role: 'owner' },
        { tournament_id: 'szachy_2026', player_id: 'admin', role: 'manager' },
        { tournament_id: 'kol2027', player_id: 'admin', role: 'owner' },
        { tournament_id: 'kol2027', player_id: 'kostys', role: 'manager' },
    ];

    for (const o of organizers) {
        await sql`
            INSERT INTO tournament_organizers (tournament_id, player_id, role)
            VALUES (${o.tournament_id}, ${o.player_id}, ${o.role})
            ON CONFLICT (tournament_id, player_id) DO NOTHING
        `;
    }

    const results = [
        // kol2024 (podium: 1. Harnoldihno, 2. Kostyś, 3. Kukuła, 4. DamiDami2)
        { tournament_id: 'kol2024', player_id: 'harnas', attended: true, finished: true, position: 1, total_points: 17 },
        { tournament_id: 'kol2024', player_id: 'kostys', attended: true, finished: true, position: 2, total_points: 13 },
        { tournament_id: 'kol2024', player_id: 'kukula', attended: true, finished: true, position: 3, total_points: 11 },
        { tournament_id: 'kol2024', player_id: 'damidami2', attended: true, finished: true, position: 4, total_points: 9 },
        // kol2025 (champion: Kostyś 12/12 pkt across Catan, Codenames, Brain Show)
        { tournament_id: 'kol2025', player_id: 'kostys', attended: true, finished: true, position: 1, total_points: 12 },
        { tournament_id: 'kol2025', player_id: 'damidami2', attended: true, finished: true, position: 2, total_points: 9 },
        { tournament_id: 'kol2025', player_id: 'harnas', attended: true, finished: true, position: 3, total_points: 6 },
        { tournament_id: 'kol2025', player_id: 'kukula', attended: true, finished: true, position: 4, total_points: 5 },
        // catan_2025 (A-tier, finished)
        { tournament_id: 'catan_2025', player_id: 'kukula', attended: true, finished: true, position: 1, total_points: 20 },
        { tournament_id: 'catan_2025', player_id: 'kostys', attended: true, finished: true, position: 2, total_points: 15 },
        { tournament_id: 'catan_2025', player_id: 'harnas', attended: true, finished: true, position: 3, total_points: 11 },
        { tournament_id: 'catan_2025', player_id: 'damidami2', attended: true, finished: true, position: 4, total_points: 8 },
        // szachy_2026 (B-tier, finished)
        { tournament_id: 'szachy_2026', player_id: 'damidami2', attended: true, finished: true, position: 1, total_points: 18 },
        { tournament_id: 'szachy_2026', player_id: 'kostys', attended: true, finished: true, position: 2, total_points: 14 },
        { tournament_id: 'szachy_2026', player_id: 'harnas', attended: true, finished: true, position: 3, total_points: 10 },
        { tournament_id: 'szachy_2026', player_id: 'kukula', attended: true, finished: true, position: 4, total_points: 6 },
        // kol2026 (active season, 4 of 6 games played)
        { tournament_id: 'kol2026', player_id: 'kostys', attended: true, finished: false, position: 1, total_points: 12 },
        { tournament_id: 'kol2026', player_id: 'kukula', attended: true, finished: false, position: 2, total_points: 10 },
        { tournament_id: 'kol2026', player_id: 'damidami2', attended: true, finished: false, position: 3, total_points: 9 },
        { tournament_id: 'kol2026', player_id: 'harnas', attended: true, finished: false, position: 4, total_points: 7 },
        // kol2027 (active upcoming season)
        { tournament_id: 'kol2027', player_id: 'kostys', attended: true, finished: false, position: null, total_points: 0 },
        { tournament_id: 'kol2027', player_id: 'harnas', attended: true, finished: false, position: null, total_points: 0 },
        { tournament_id: 'kol2027', player_id: 'kukula', attended: true, finished: false, position: null, total_points: 0 },
        { tournament_id: 'kol2027', player_id: 'damidami2', attended: true, finished: false, position: null, total_points: 0 },
    ];

    for (const r of results) {
        await sql`
            INSERT INTO results (tournament_id, player_id, attended, finished, position, total_points)
            VALUES (${r.tournament_id}, ${r.player_id}, ${r.attended}, ${r.finished}, ${r.position}, ${r.total_points})
            ON CONFLICT (tournament_id, player_id) DO NOTHING
        `;
    }
    console.log(`✓ Tournaments (${tournaments.length}), organizers (${organizers.length}), and results (${results.length}) seeded`);
}

async function seedEvents() {
    const existing = await sql`SELECT COUNT(*)::int AS count FROM events`;
    if (existing[0].count > 0) {
        console.log(`• Events already exist (${existing[0].count}), skipping`);
        return;
    }

    const now = new Date();
    const daysFromNow = (days, hour = 18) => {
        const d = new Date(now);
        d.setDate(d.getDate() + days);
        d.setHours(hour, 0, 0, 0);
        return d.toISOString();
    };

    // Order of major events matches the exact table columns in /2024, /2025, and /2026.
    const events = [
        // kol2024 (4 columns: Minigolf, Monopoly, Bilard, 7-bój Kinectowy)
        { tournament_id: 'kol2024', creator_id: 'admin', name: 'Minigolf', is_major: true, event_date: '2024-06-15T10:00:00Z', end_date: '2024-06-15T12:00:00Z', scores: { harnas: [1, 4], kostys: [2, 3], kukula: [3, 2], damidami2: [4, 1] } },
        { tournament_id: 'kol2024', creator_id: 'admin', name: 'Monopoly', is_major: true, event_date: '2024-06-15T14:00:00Z', end_date: '2024-06-15T18:00:00Z', scores: { damidami2: [1, 4], kukula: [2, 3], harnas: [3, 2], kostys: [4, 1] } },
        { tournament_id: 'kol2024', creator_id: 'admin', name: 'Bilard', is_major: true, event_date: '2024-06-16T11:00:00Z', end_date: '2024-06-16T14:00:00Z', scores: { harnas: [1, 4], kukula: [2, 3], kostys: [3, 2], damidami2: [4, 1] } },
        { tournament_id: 'kol2024', creator_id: 'admin', name: '7-bój Kinectowy', is_major: true, event_date: '2024-06-16T15:00:00Z', end_date: '2024-06-16T19:00:00Z', scores: { harnas: [1, 7], kostys: [2, 7], kukula: [3, 3], damidami2: [4, 3] } },

        // kol2025 (3 columns: Catan, Codenames, Brain Show)
        { tournament_id: 'kol2025', creator_id: 'admin', name: 'Catan', is_major: true, event_date: '2025-07-12T12:00:00Z', end_date: '2025-07-12T16:00:00Z', scores: { kostys: [1, 4], damidami2: [1, 4], harnas: [3, 2], kukula: [3, 2] } },
        { tournament_id: 'kol2025', creator_id: 'admin', name: 'Codenames', is_major: true, event_date: '2025-07-12T18:00:00Z', end_date: '2025-07-12T21:00:00Z', scores: { kostys: [1, 4], damidami2: [2, 2], harnas: [2, 2], kukula: [2, 2] } },
        { tournament_id: 'kol2025', creator_id: 'admin', name: 'Brain Show', is_major: true, event_date: '2025-07-13T14:00:00Z', end_date: '2025-07-13T18:00:00Z', scores: { kostys: [1, 4], damidami2: [2, 3], harnas: [3, 2], kukula: [4, 1] } },

        // kol2026 (6 columns: GD, Golf, Pociągi, Pummel, Splendor, Dart)
        { tournament_id: 'kol2026', creator_id: 'admin', name: 'Geometry Dash', is_major: true, event_date: '2026-02-01T10:00:00Z', end_date: '2026-04-16T22:00:00Z', scores: { kostys: [1, 4], harnas: [2, 3], damidami2: [3, 2], kukula: [4, 1] } },
        { tournament_id: 'kol2026', creator_id: 'admin', name: 'Golf With Friends', is_major: true, event_date: '2026-05-10T17:00:00Z', end_date: '2026-05-10T20:00:00Z', scores: { kukula: [1, 4], damidami2: [2, 3], kostys: [3, 2], harnas: [4, 1] } },
        { tournament_id: 'kol2026', creator_id: 'admin', name: 'Wsiąść do Pociągu: Europa', is_major: true, event_date: '2026-06-24T16:00:00Z', end_date: '2026-06-24T19:00:00Z', scores: { kukula: [1, 4], kostys: [2, 3], damidami2: [3, 2], harnas: [4, 1] } },
        { tournament_id: 'kol2026', creator_id: 'admin', name: 'Pummel Party', is_major: true, event_date: '2026-06-24T20:00:00Z', end_date: '2026-06-24T23:00:00Z', scores: { kostys: [1, 3], harnas: [2, 2], damidami2: [3, 2], kukula: [4, 1] } },
        { tournament_id: 'kol2026', creator_id: 'admin', name: 'Splendor', is_major: true, event_date: daysFromNow(10, 18), end_date: daysFromNow(10, 21), scores: {} },
        { tournament_id: 'kol2026', creator_id: 'admin', name: 'Dart 501 Double Out', is_major: true, event_date: daysFromNow(24, 18), end_date: daysFromNow(24, 22), scores: {} },

        // kol2027 upcoming events
        { tournament_id: 'kol2027', creator_id: 'admin', name: 'Otwarcie sezonu 2027 — Losowanie', is_major: true, event_date: daysFromNow(35, 19), end_date: daysFromNow(35, 21), scores: {} },
        { tournament_id: 'kol2027', creator_id: 'kostys', name: 'Worms W.M.D — Eliminacje', is_major: false, event_date: daysFromNow(45, 18), end_date: daysFromNow(45, 21), scores: {} },
    ];

    let resultCount = 0;
    for (const e of events) {
        const [row] = await sql`
            INSERT INTO events (tournament_id, creator_id, event_date, end_date, name, is_major)
            VALUES (${e.tournament_id}, ${e.creator_id}, ${e.event_date}, ${e.end_date}, ${e.name}, ${e.is_major})
            RETURNING id
        `;

        for (const [playerId, [position, points]] of Object.entries(e.scores)) {
            await sql`
                INSERT INTO event_results (event_id, player_id, position, points)
                VALUES (${row.id}, ${playerId}, ${position}, ${points})
                ON CONFLICT (event_id, player_id) DO NOTHING
            `;
            resultCount++;
        }
    }
    console.log(`✓ Events (${events.length}) and event_results (${resultCount}) seeded`);
}

async function seedGd() {
    const existing = await sql`SELECT COUNT(*)::int AS count FROM gd_levels`;
    if (existing[0].count > 0) {
        console.log(`• GD levels already exist (${existing[0].count}), skipping`);
        return;
    }

    // /2026 calculateGDStats() requires all 4 players on finished levels to compute points.
    const levels = [
        {
            tournament_id: 'kol2026',
            name: 'Stereo Madness',
            difficulty: 'Easy',
            finished: true,
            scores: [
                { player_id: 'kostys', position: 1, score: 100 },
                { player_id: 'harnas', position: 1, score: 100 },
                { player_id: 'damidami2', position: 3, score: 89 },
                { player_id: 'kukula', position: 4, score: 72 },
            ],
        },
        {
            tournament_id: 'kol2026',
            name: 'Dry Out',
            difficulty: 'Normal',
            finished: true,
            scores: [
                { player_id: 'kostys', position: 1, score: 100 },
                { player_id: 'damidami2', position: 2, score: 94 },
                { player_id: 'harnas', position: 3, score: 81 },
                { player_id: 'kukula', position: 4, score: 65 },
            ],
        },
        {
            tournament_id: 'kol2026',
            name: 'Clubstep',
            difficulty: 'Demon',
            finished: false,
            scores: [
                { player_id: 'kostys', position: 1, score: 64 },
                { player_id: 'harnas', position: 2, score: 48 },
                { player_id: 'damidami2', position: 3, score: 41 },
                { player_id: 'kukula', position: 4, score: 33 },
            ],
        },
    ];

    let scoreCount = 0;
    for (const lvl of levels) {
        const [row] = await sql`
            INSERT INTO gd_levels (tournament_id, name, difficulty, finished)
            VALUES (${lvl.tournament_id}, ${lvl.name}, ${lvl.difficulty}, ${lvl.finished})
            RETURNING id
        `;

        for (const s of lvl.scores) {
            await sql`
                INSERT INTO gd_scores (level_id, player_id, position, score)
                VALUES (${row.id}, ${s.player_id}, ${s.position}, ${s.score})
                ON CONFLICT (level_id, player_id) DO NOTHING
            `;
            scoreCount++;
        }
    }
    console.log(`✓ Geometry Dash levels (${levels.length}) and scores (${scoreCount}) seeded`);
}

async function seedPolls() {
    const now = new Date();
    const inTwoWeeks = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);

    await sql`
        INSERT INTO polls (id, tournament_id, name, create_default_options, rights_level, start_date, end_date, creator_id)
        VALUES
            (${IDS.poll2027}, 'kol2027', 'Głosowanie na gry i terminy 2027', FALSE, 1, ${now.toISOString()}, ${inTwoWeeks.toISOString()}, 'admin'),
            (${IDS.poll2026}, 'kol2026', 'Format finałów 2026', FALSE, 1, '2026-02-01T10:00:00Z', '2026-02-20T22:00:00Z', 'kostys')
        ON CONFLICT (id) DO NOTHING
    `;

    await sql`
        INSERT INTO questions (id, poll_id, name, multiple_choice, creator_id, sort_order, page_url)
        VALUES
            (${IDS.q2027Games}, ${IDS.poll2027}, 'Które dodatkowe gry chcesz zobaczyć w sezonie 2027?', TRUE, 'admin', 1, '/2027'),
            (${IDS.q2027Day}, ${IDS.poll2027}, 'Preferowany dzień rozgrywek?', FALSE, 'admin', 2, NULL),
            (${IDS.q2026Format}, ${IDS.poll2026}, 'Jakie tempo rund wybierasz?', FALSE, 'kostys', 1, NULL)
        ON CONFLICT (id) DO NOTHING
    `;

    const labelDefs = [
        { poll_id: IDS.poll2027, name: 'Gry', hex: '#3b82f6', description: 'Wybór dyscyplin na sezon' },
        { poll_id: IDS.poll2027, name: 'Termin', hex: '#10b981', description: 'Dostępność i harmonogram' },
    ];
    for (const l of labelDefs) {
        await sql`
            INSERT INTO poll_labels (poll_id, name, hex, description)
            VALUES (${l.poll_id}, ${l.name}, ${l.hex}, ${l.description})
            ON CONFLICT (poll_id, name) DO NOTHING
        `;
    }

    const labels = await sql`SELECT id, name FROM poll_labels WHERE poll_id = ${IDS.poll2027}`;
    const labelMap = Object.fromEntries(labels.map(l => [l.name, l.id]));

    if (labelMap['Gry']) {
        await sql`
            INSERT INTO questions_poll_labels (question_id, label_id, poll_id)
            VALUES (${IDS.q2027Games}, ${labelMap['Gry']}, ${IDS.poll2027})
            ON CONFLICT (question_id, label_id) DO NOTHING
        `;
    }
    if (labelMap['Termin']) {
        await sql`
            INSERT INTO questions_poll_labels (question_id, label_id, poll_id)
            VALUES (${IDS.q2027Day}, ${labelMap['Termin']}, ${IDS.poll2027})
            ON CONFLICT (question_id, label_id) DO NOTHING
        `;
    }

    const optionDefs = [
        { question_id: IDS.q2027Games, name: 'Rocket League' },
        { question_id: IDS.q2027Games, name: 'Mario Kart' },
        { question_id: IDS.q2027Games, name: 'Catan' },
        { question_id: IDS.q2027Day, name: 'Piątek wieczór' },
        { question_id: IDS.q2027Day, name: 'Sobota po południu' },
        { question_id: IDS.q2027Day, name: 'Niedziela wieczór' },
        { question_id: IDS.q2026Format, name: 'Blitz 3+2' },
        { question_id: IDS.q2026Format, name: 'Rapid 10+0' },
    ];

    for (const o of optionDefs) {
        await sql`
            INSERT INTO options (question_id, name)
            VALUES (${o.question_id}, ${o.name})
            ON CONFLICT (question_id, name) DO NOTHING
        `;
    }

    const allOptions = await sql`SELECT id, question_id, name FROM options`;
    const findOption = (qId, name) => allOptions.find(o => o.question_id === qId && o.name === name)?.id;

    const votes = [
        { option_id: findOption(IDS.q2027Games, 'Rocket League'), player_id: 'kostys' },
        { option_id: findOption(IDS.q2027Games, 'Catan'), player_id: 'kostys' },
        { option_id: findOption(IDS.q2027Games, 'Catan'), player_id: 'harnas' },
        { option_id: findOption(IDS.q2027Games, 'Mario Kart'), player_id: 'kukula' },
        { option_id: findOption(IDS.q2027Day, 'Sobota po południu'), player_id: 'kostys' },
        { option_id: findOption(IDS.q2027Day, 'Sobota po południu'), player_id: 'damidami2' },
        { option_id: findOption(IDS.q2027Day, 'Piątek wieczór'), player_id: 'harnas' },
        { option_id: findOption(IDS.q2026Format, 'Rapid 10+0'), player_id: 'kostys' },
        { option_id: findOption(IDS.q2026Format, 'Rapid 10+0'), player_id: 'kukula' },
        { option_id: findOption(IDS.q2026Format, 'Blitz 3+2'), player_id: 'damidami2' },
    ].filter(v => v.option_id !== undefined);

    for (const v of votes) {
        await sql`
            INSERT INTO checked_answers (option_id, player_id)
            VALUES (${v.option_id}, ${v.player_id})
            ON CONFLICT (option_id, player_id) DO NOTHING
        `;
    }
    console.log('✓ Polls, questions, labels, options, and votes seeded');
}

async function seedAvailability() {
    const defaults = [
        { id: 'avail-def-kostys-fri', player_id: 'kostys', day_of_week: 5, start_time: '18:00', end_time: '23:00', status: 'available' },
        { id: 'avail-def-kostys-sat', player_id: 'kostys', day_of_week: 6, start_time: '14:00', end_time: '22:00', status: 'available' },
        { id: 'avail-def-harnas-fri', player_id: 'harnas', day_of_week: 5, start_time: '19:00', end_time: '23:00', status: 'maybe' },
        { id: 'avail-def-harnas-sat', player_id: 'harnas', day_of_week: 6, start_time: '15:00', end_time: '22:00', status: 'available' },
        { id: 'avail-def-kukula-sat', player_id: 'kukula', day_of_week: 6, start_time: '16:00', end_time: '23:00', status: 'available' },
        { id: 'avail-def-damidami2-sun', player_id: 'damidami2', day_of_week: 0, start_time: '17:00', end_time: '21:00', status: 'available' },
    ];

    for (const d of defaults) {
        await sql`
            INSERT INTO availability_defaults (id, player_id, day_of_week, start_time, end_time, status)
            VALUES (${d.id}, ${d.player_id}, ${d.day_of_week}, ${d.start_time}, ${d.end_time}, ${d.status})
            ON CONFLICT (id) DO NOTHING
        `;
    }

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    const fmt = (d) => d.toISOString().slice(0, 10);

    const overrides = [
        { id: 'avail-ovr-kostys-1', player_id: 'kostys', specific_date: fmt(tomorrow), start_time: '18:00', end_time: '22:00', status: 'unavailable' },
        { id: 'avail-ovr-harnas-1', player_id: 'harnas', specific_date: fmt(nextWeek), start_time: '18:00', end_time: '23:00', status: 'available' },
    ];

    for (const o of overrides) {
        await sql`
            INSERT INTO availability_overrides (id, player_id, specific_date, start_time, end_time, status)
            VALUES (${o.id}, ${o.player_id}, ${o.specific_date}, ${o.start_time}, ${o.end_time}, ${o.status})
            ON CONFLICT (id) DO NOTHING
        `;
    }
    console.log(`✓ Availability defaults (${defaults.length}) and overrides (${overrides.length}) seeded`);
}

async function seedTrivia() {
    const existing = await sql`SELECT COUNT(*)::int AS count FROM trivia`;
    if (existing[0].count > 0) {
        console.log(`• Trivia already exists (${existing[0].count}), skipping`);
        return;
    }

    const items = [
        { content: 'W 2024 roku Harnoldihno zdobył pierwsze miejsce w inauguracyjnym sezonie Karwińskiej Olimpiady.', is_used: true, used_at: '2026-11-01T12:00:00Z', created_by: 'admin' },
        { content: 'W sezonie 2025 Kostyś wygrał wszystkie trzy główne konkurencje, zdobywając komplet 12 punktów.', is_used: true, used_at: '2026-11-15T12:00:00Z', created_by: 'kostys' },
        { content: 'W sezonie 2027 planowane są nowe turnieje S-tier oraz rozbudowana strona podsumowań.', is_used: false, used_at: null, created_by: 'admin' },
        { content: 'Każdy gracz może ustawić swoją domyślną dostępność tygodniową w zakładce Kalendarz.', is_used: false, used_at: null, created_by: 'admin' },
    ];

    for (const item of items) {
        await sql`
            INSERT INTO trivia (content, is_used, used_at, created_by)
            VALUES (${item.content}, ${item.is_used}, ${item.used_at}, ${item.created_by})
        `;
    }
    console.log(`✓ Trivia seeded (${items.length})`);
}

async function main() {
    console.log(`Seeding KKOL database (${DATABASE_URL.replace(/:[^:@]+@/, ':***@')})...`);
    await ensureSchema();
    if (shouldReset) {
        await resetTables();
    }
    await seedPlayers();
    await seedTournaments();
    await seedEvents();
    await seedGd();
    await seedPolls();
    await seedAvailability();
    await seedTrivia();
    console.log('Done!');
}

main()
    .catch((err) => {
        console.error('Seed failed:', err);
        process.exitCode = 1;
    })
    .finally(async () => {
        await sql.end();
    });
