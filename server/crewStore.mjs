import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'crews.json');

function createDemoCrew() {
  return {
    id: 'demo-night-owls',
    code: 'OWLS01',
    name: 'Night Owls',
    isDemo: true,
    currentChapter: 1,
    discoveredClues: {
      'c1-clue-1': {
        clueId: 'c1-clue-1',
        discoveredBy: 'Asha',
        discoveredAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
        missionTitle: 'Morning Patrol',
      },
    },
    solvedChapters: [],
    selectedTheoryByChapter: {},
    members: [
      { id: 'demo-asha', nickname: 'Asha', joinedAt: '2026-12-20T09:00:00Z', cluesFound: 1 },
      { id: 'demo-kabir', nickname: 'Kabir', joinedAt: '2026-12-20T10:30:00Z', cluesFound: 0 },
      { id: 'demo-riya', nickname: 'Riya', joinedAt: '2026-12-21T08:15:00Z', cluesFound: 0 },
    ],
  };
}

function loadStore() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initial = { OWLS01: createDemoCrew() };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed.OWLS01) {
      parsed.OWLS01 = createDemoCrew();
    }
    return parsed;
  } catch {
    return { OWLS01: createDemoCrew() };
  }
}

function saveStore(store) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
  } catch {
    // Ignore write errors in read-only environments
  }
}

function readJsonBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        resolve({});
      }
    });
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

export function createCrewApiMiddleware() {
  return async (req, res, next) => {
    if (!req.url || !req.url.startsWith('/api/crews')) {
      return next();
    }

    const urlPath = req.url.split('?')[0];
    const parts = urlPath.replace(/^\/api\/crews\/?/, '').split('/').filter(Boolean);
    const store = loadStore();

    // POST /api/crews -> create crew
    if (req.method === 'POST' && parts.length === 0) {
      const body = await readJsonBody(req);
      const code = String(body.code || '').toUpperCase().trim();
      if (!code) return sendJson(res, 400, { error: 'Crew code required' });

      const newCrew = {
        id: body.id || `crew-${code.toLowerCase()}`,
        code,
        name: String(body.name || `Crew ${code}`).trim(),
        isDemo: false,
        currentChapter: 1,
        discoveredClues: {},
        solvedChapters: [],
        selectedTheoryByChapter: {},
        members: body.member ? [body.member] : [],
      };
      store[code] = newCrew;
      saveStore(store);
      return sendJson(res, 201, newCrew);
    }

    const code = parts[0] ? decodeURIComponent(parts[0]).toUpperCase() : '';
    const action = parts[1] || '';

    // GET /api/crews/:code
    if (req.method === 'GET' && code && !action) {
      const crew = store[code];
      if (!crew) return sendJson(res, 404, { error: 'Crew not found' });
      return sendJson(res, 200, crew);
    }

    // POST /api/crews/:code/join
    if (req.method === 'POST' && code && action === 'join') {
      const body = await readJsonBody(req);
      let crew = store[code];
      if (!crew) {
        crew = {
          id: `crew-${code.toLowerCase()}`,
          code,
          name: String(body.fallbackName || `Crew ${code}`),
          isDemo: false,
          currentChapter: 1,
          discoveredClues: {},
          solvedChapters: [],
          selectedTheoryByChapter: {},
          members: [],
        };
      }
      if (body.member && body.member.id) {
        const exists = crew.members.some((m) => m.id === body.member.id);
        if (exists) {
          crew.members = crew.members.map((m) =>
            m.id === body.member.id ? { ...m, nickname: body.member.nickname } : m
          );
        } else {
          crew.members.push(body.member);
        }
      }
      store[code] = crew;
      saveStore(store);
      return sendJson(res, 200, crew);
    }

    // POST /api/crews/:code/clues
    if (req.method === 'POST' && code && action === 'clues') {
      const crew = store[code];
      if (!crew) return sendJson(res, 404, { error: 'Crew not found' });
      const body = await readJsonBody(req);
      const { clueId, discoveredBy, missionTitle, userId } = body;
      if (!clueId) return sendJson(res, 400, { error: 'clueId required' });

      // Duplicate discovery prevention
      if (!crew.discoveredClues[clueId]) {
        crew.discoveredClues[clueId] = {
          clueId,
          discoveredBy: discoveredBy || 'Detective',
          discoveredAt: new Date().toISOString(),
          missionTitle,
        };
        if (userId) {
          const member = crew.members.find((m) => m.id === userId);
          if (member) {
            member.cluesFound = (member.cluesFound || 0) + 1;
          } else {
            crew.members.push({
              id: userId,
              nickname: discoveredBy || 'Detective',
              joinedAt: new Date().toISOString(),
              cluesFound: 1,
            });
          }
        }
        store[code] = crew;
        saveStore(store);
      }
      return sendJson(res, 200, crew);
    }

    // POST /api/crews/:code/theory
    if (req.method === 'POST' && code && action === 'theory') {
      const crew = store[code];
      if (!crew) return sendJson(res, 404, { error: 'Crew not found' });
      const body = await readJsonBody(req);
      const { chapterId, theoryId } = body;
      if (chapterId && !crew.solvedChapters.includes(chapterId)) {
        crew.solvedChapters.push(chapterId);
      }
      if (chapterId && theoryId) {
        crew.selectedTheoryByChapter[chapterId] = theoryId;
      }
      store[code] = crew;
      saveStore(store);
      return sendJson(res, 200, crew);
    }

    // POST /api/crews/:code/advance
    if (req.method === 'POST' && code && action === 'advance') {
      const crew = store[code];
      if (!crew) return sendJson(res, 404, { error: 'Crew not found' });
      crew.currentChapter = Math.min(4, (crew.currentChapter || 1) + 1);
      store[code] = crew;
      saveStore(store);
      return sendJson(res, 200, crew);
    }

    // POST /api/crews/:code/reset
    if (req.method === 'POST' && code === 'OWLS01' && action === 'reset') {
      store.OWLS01 = createDemoCrew();
      saveStore(store);
      return sendJson(res, 200, store.OWLS01);
    }

    return sendJson(res, 404, { error: 'Unknown crew endpoint' });
  };
}
