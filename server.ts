import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';

interface PersistedStats {
  totalVisits: number;
  dailyDate: string;
  todayVisits: number;
  dailyVisitorIds: string[];
}

interface ActiveConnection {
  res: Response;
  visitorId: string;
  tabId: string;
  lastSeen: number;
}

const PORT =
  process.env.NGINX_PORT && process.env.PORT === process.env.NGINX_PORT
    ? Number(process.env.DEFAULT_APP_PORT) || 3000
    : Number(process.env.PORT) || Number(process.env.DEFAULT_APP_PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const STATS_FILE = path.join(DATA_DIR, 'visitor-stats.json');
const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{4,64}$/;

function getJakartaDate(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function loadStats(): PersistedStats {
  const today = getJakartaDate();
  try {
    if (fs.existsSync(STATS_FILE)) {
      const raw = fs.readFileSync(STATS_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<PersistedStats>;
      const totalVisits =
        typeof parsed.totalVisits === 'number' && parsed.totalVisits >= 0
          ? Math.floor(parsed.totalVisits)
          : 0;
      const isSameDay = parsed.dailyDate === today;
      return {
        totalVisits,
        dailyDate: today,
        todayVisits:
          isSameDay && typeof parsed.todayVisits === 'number' && parsed.todayVisits >= 0
            ? Math.floor(parsed.todayVisits)
            : 0,
        dailyVisitorIds:
          isSameDay && Array.isArray(parsed.dailyVisitorIds)
            ? parsed.dailyVisitorIds.filter((id): id is string => typeof id === 'string').slice(-5000)
            : [],
      };
    }
  } catch {
    // Fallback to clean state if file is unreadable
  }
  return {
    totalVisits: 0,
    dailyDate: today,
    todayVisits: 0,
    dailyVisitorIds: [],
  };
}

function saveStats(stats: PersistedStats): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STATS_FILE, JSON.stringify(stats, null, 2), 'utf-8');
  } catch {
    // Ignore disk write errors in read-only containers
  }
}

let persistedStats: PersistedStats = loadStats();
const activeConnections = new Map<string, ActiveConnection>();

function syncDailyRollover(): void {
  const today = getJakartaDate();
  if (persistedStats.dailyDate !== today) {
    persistedStats = {
      totalVisits: persistedStats.totalVisits,
      dailyDate: today,
      todayVisits: 0,
      dailyVisitorIds: [],
    };
    saveStats(persistedStats);
  }
}

function getPublicStats() {
  syncDailyRollover();
  const uniqueOnline = new Set<string>();
  for (const conn of activeConnections.values()) {
    uniqueOnline.add(conn.visitorId);
  }
  return {
    onlineCount: uniqueOnline.size,
    todayVisits: persistedStats.todayVisits,
    totalVisits: persistedStats.totalVisits,
    updatedAt: new Date().toISOString(),
  };
}

function broadcastStats(): void {
  const payload = JSON.stringify(getPublicStats());
  const message = `event: stats\ndata: ${payload}\n\n`;
  for (const [tabId, conn] of activeConnections.entries()) {
    try {
      conn.res.write(message);
    } catch {
      activeConnections.delete(tabId);
    }
  }
}

function recordVisit(visitorId: string): boolean {
  syncDailyRollover();
  if (!persistedStats.dailyVisitorIds.includes(visitorId)) {
    persistedStats.dailyVisitorIds.push(visitorId);
    if (persistedStats.dailyVisitorIds.length > 5000) {
      persistedStats.dailyVisitorIds = persistedStats.dailyVisitorIds.slice(-5000);
    }
    persistedStats.todayVisits += 1;
    persistedStats.totalVisits += 1;
    saveStats(persistedStats);
    return true;
  }
  return false;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '16kb' }));
  app.use(express.text({ type: 'text/plain', limit: '16kb' }));

  app.get('/api/visitors/stats', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(getPublicStats());
  });

  app.get('/api/visitors/stream', (req: Request, res: Response) => {
    const rawVisitorId = typeof req.query.visitorId === 'string' ? req.query.visitorId : '';
    const rawTabId = typeof req.query.tabId === 'string' ? req.query.tabId : '';

    if (!SAFE_ID_REGEX.test(rawVisitorId) || !SAFE_ID_REGEX.test(rawTabId)) {
      res.status(400).json({ error: 'Invalid visitor or tab identifier' });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const prev = activeConnections.get(rawTabId);
    if (prev && prev.res !== res) {
      try {
        prev.res.end();
      } catch {
        // Ignore close errors
      }
    }

    recordVisit(rawVisitorId);

    const conn: ActiveConnection = {
      res,
      visitorId: rawVisitorId,
      tabId: rawTabId,
      lastSeen: Date.now(),
    };
    activeConnections.set(rawTabId, conn);

    // Push immediate stats snapshot and notify all connected visitors
    broadcastStats();

    const heartbeat = setInterval(() => {
      try {
        conn.lastSeen = Date.now();
        res.write(`: heartbeat ${Date.now()}\n\n`);
      } catch {
        clearInterval(heartbeat);
        if (activeConnections.get(rawTabId) === conn) {
          activeConnections.delete(rawTabId);
          broadcastStats();
        }
      }
    }, 25000);

    req.on('close', () => {
      clearInterval(heartbeat);
      if (activeConnections.get(rawTabId) === conn) {
        activeConnections.delete(rawTabId);
        broadcastStats();
      }
    });
  });

  app.post('/api/visitors/visit', (req: Request, res: Response) => {
    const body = typeof req.body === 'string' ? (() => {
      try {
        return JSON.parse(req.body);
      } catch {
        return {};
      }
    })() : req.body;

    const visitorId = typeof body?.visitorId === 'string' ? body.visitorId : '';
    if (!SAFE_ID_REGEX.test(visitorId)) {
      res.status(400).json({ error: 'Invalid visitorId' });
      return;
    }

    const changed = recordVisit(visitorId);
    if (changed) {
      broadcastStats();
    }
    res.json(getPublicStats());
  });

  app.post('/api/visitors/leave', (req: Request, res: Response) => {
    const body = typeof req.body === 'string' ? (() => {
      try {
        return JSON.parse(req.body);
      } catch {
        return {};
      }
    })() : req.body;

    const tabId = typeof body?.tabId === 'string' ? body.tabId : '';
    if (SAFE_ID_REGEX.test(tabId) && activeConnections.has(tabId)) {
      const conn = activeConnections.get(tabId);
      activeConnections.delete(tabId);
      try {
        conn?.res.end();
      } catch {
        // Ignore close errors
      }
      broadcastStats();
    }
    res.status(204).end();
  });

  const httpServer = http.createServer(app);
  const distDir = path.resolve(process.cwd(), 'dist');
  const distIndex = path.join(distDir, 'index.html');
  const isStartScript = process.env.npm_lifecycle_event === 'start';
  const useViteDev =
    !isStartScript &&
    process.env.NODE_ENV !== 'production' &&
    (process.env.NODE_ENV === 'development' || !fs.existsSync(distIndex));

  if (useViteDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: { server: httpServer },
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      express.static(distDir, {
        maxAge: '1h',
        setHeaders: (res, filePath) => {
          if (
            filePath.endsWith('index.html') ||
            filePath.endsWith('sw.js') ||
            filePath.endsWith('registerSW.js') ||
            filePath.endsWith('manifest.webmanifest')
          ) {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
          }
        },
      })
    );
    app.get(/.*/, (_req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.sendFile(distIndex);
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Bogota Academic Center server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
