require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const ALLOWED_ORIGINS = (
    process.env.CORS_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173'
)
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

const DATA_DIR = path.resolve(__dirname, '..', 'data');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const GITHUB_CACHE_FILE = path.join(DATA_DIR, 'github-cache.json');
const CACHE_TTL_MS = 15 * 60 * 1000;
const GITHUB_TIMEOUT_MS = 8000;

let configCache = { mtimeMs: 0, data: null };
let githubMemoryCache = null;
let responseCache = { key: '', payload: null };
const inFlightFetches = new Map();

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
    res.setHeader('Cache-Control', 'no-store');
    next();
});

app.use(
    cors({
        origin(origin, callback) {
            if (!origin || ALLOWED_ORIGINS.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error('Origin not allowed by CORS'));
        },
        methods: ['GET'],
    })
);

function createRateLimiter({ windowMs, max, message }) {
    const hits = new Map();
    const timer = setInterval(() => {
        const now = Date.now();
        for (const [key, entry] of hits) {
            if (now > entry.resetAt) hits.delete(key);
        }
    }, windowMs);
    timer.unref();

    return (req, res, next) => {
        const key = req.ip || 'unknown';
        const now = Date.now();
        const record = hits.get(key);

        if (!record || now > record.resetAt) {
            if (hits.size > 10000) hits.clear();
            hits.set(key, { count: 1, resetAt: now + windowMs });
            return next();
        }

        if (record.count >= max) {
            return res.status(429).json({ error: message });
        }

        record.count += 1;
        return next();
    };
}

const apiRateLimiter = createRateLimiter({
    windowMs: 60 * 1000,
    max: 120,
    message: 'Too many requests. Please slow down and try again shortly.',
});

function readJsonSafe(filePath, fallback) {
    try {
        if (!fs.existsSync(filePath)) return fallback;
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (err) {
        console.error(`Failed to read ${filePath}:`, err.message);
        return fallback;
    }
}

async function writeJsonSafe(filePath, data) {
    try {
        await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
        await fs.promises.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (err) {
        console.error(`Failed to write ${filePath}:`, err.message);
    }
}

function getPortfolioConfig() {
    try {
        const stat = fs.statSync(PORTFOLIO_FILE);
        if (configCache.data && configCache.mtimeMs === stat.mtimeMs) {
            return configCache;
        }
        const parsed = JSON.parse(fs.readFileSync(PORTFOLIO_FILE, 'utf8'));
        configCache = { mtimeMs: stat.mtimeMs, data: parsed };
        return configCache;
    } catch (err) {
        console.error(`Failed to load ${PORTFOLIO_FILE}:`, err.message);
        return configCache.data ? configCache : { mtimeMs: 0, data: null };
    }
}

function sanitizeHttpUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
        const parsed = new URL(value.trim());
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
            return parsed.toString();
        }
    } catch {
        return '';
    }
    return '';
}

async function fetchGitHubData(username) {
    if (!githubMemoryCache) {
        githubMemoryCache = readJsonSafe(GITHUB_CACHE_FILE, null);
    }

    const now = Date.now();
    if (
        githubMemoryCache &&
        githubMemoryCache.username === username &&
        now - githubMemoryCache.fetchedAt < CACHE_TTL_MS
    ) {
        return githubMemoryCache;
    }

    if (inFlightFetches.has(username)) {
        return inFlightFetches.get(username);
    }

    const fetchPromise = (async () => {
        const headers = {
            'User-Agent': 'Satyam-Portfolio-Backend',
            Accept: 'application/vnd.github+json',
        };

        if (process.env.GITHUB_TOKEN) {
            headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
        }

        try {
            const reposRes = await fetch(
                `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
                { headers, signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS) }
            );

            if (!reposRes.ok) {
                throw new Error(`GitHub API responded with ${reposRes.status}`);
            }

            const repos = await reposRes.json();
            const payload = {
                username,
                fetchedAt: Date.now(),
                repos: Array.isArray(repos)
                    ? repos.map((repo) => ({
                        id: repo.id,
                        name: repo.name,
                        description: repo.description,
                        htmlUrl: sanitizeHttpUrl(repo.html_url),
                        homepage: sanitizeHttpUrl(repo.homepage || ''),
                        language: repo.language || 'Web',
                        stars: repo.stargazers_count || 0,
                        updatedAt: repo.updated_at,
                        isFork: Boolean(repo.fork),
                    }))
                    : [],
            };

            githubMemoryCache = payload;
            void writeJsonSafe(GITHUB_CACHE_FILE, payload);
            return payload;
        } catch (err) {
            console.warn('GitHub live fetch failed, falling back to cache:', err.message);
            if (githubMemoryCache && Array.isArray(githubMemoryCache.repos)) {
                return githubMemoryCache;
            }
            return null;
        } finally {
            inFlightFetches.delete(username);
        }
    })();

    inFlightFetches.set(username, fetchPromise);
    return fetchPromise;
}

function inferCategory(repo) {
    const text = `${repo.name} ${repo.description || ''} ${repo.language || ''}`.toLowerCase();
    if (text.includes('python') || text.includes('streamlit') || text.includes('ai') || text.includes('speech')) {
        return 'ai';
    }
    if (text.includes('crowd') || text.includes('todo') || text.includes('expo') || text.includes('razorpay')) {
        return 'fullstack';
    }
    return 'web';
}

function buildPortfolioResponse(config, githubData) {
    const excluded = new Set(config.excludedRepos || []);
    const overrides = config.repoOverrides || {};
    const rawRepos = githubData?.repos || [];

    const mergedProjects = [];
    const seenNames = new Set();

    for (const repo of rawRepos) {
        if (excluded.has(repo.name) || repo.isFork) continue;
        seenNames.add(repo.name);
        const meta = overrides[repo.name] || {};
        mergedProjects.push({
            id: repo.id || repo.name,
            repoName: repo.name,
            title: meta.title || repo.name.replace(/[-_]+/g, ' '),
            category: meta.category || inferCategory(repo),
            featured: Boolean(meta.featured),
            summary: meta.summary || repo.description || 'Built and published on GitHub.',
            highlights: meta.highlights || [],
            stack: meta.stack || [repo.language || 'JavaScript'],
            language: repo.language || 'JavaScript',
            stars: repo.stars || 0,
            htmlUrl: sanitizeHttpUrl(meta.htmlUrl || repo.htmlUrl),
            homepage: sanitizeHttpUrl(meta.homepage || repo.homepage || ''),
            updatedAt: repo.updatedAt,
            year: meta.year || (repo.updatedAt ? String(new Date(repo.updatedAt).getFullYear()) : '2026'),
        });
    }

    for (const [repoName, meta] of Object.entries(overrides)) {
        if (excluded.has(repoName) || seenNames.has(repoName)) continue;
        mergedProjects.push({
            id: repoName,
            repoName,
            title: meta.title || repoName,
            category: meta.category || 'web',
            featured: Boolean(meta.featured),
            summary: meta.summary || '',
            highlights: meta.highlights || [],
            stack: meta.stack || ['JavaScript'],
            language: (meta.stack && meta.stack[0]) || 'JavaScript',
            stars: meta.stars || 0,
            htmlUrl: sanitizeHttpUrl(meta.htmlUrl || `https://github.com/${config.username}/${repoName}`),
            homepage: sanitizeHttpUrl(meta.homepage || ''),
            updatedAt: meta.updatedAt || null,
            year: meta.year || '2026',
        });
    }

    mergedProjects.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (Boolean(a.homepage) !== Boolean(b.homepage)) return a.homepage ? -1 : 1;
        if (a.stars !== b.stars) return b.stars - a.stars;
        return new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime();
    });

    return {
        profile: config.profile,
        projects: mergedProjects,
        skills: config.skills || [],
        experience: config.experience || [],
        education: config.education || [],
    };
}

app.use('/api', apiRateLimiter);

app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'satyam-portfolio-api', timestamp: new Date().toISOString() });
});

app.get('/api/portfolio', async (_req, res, next) => {
    const { mtimeMs, data: config } = getPortfolioConfig();
    if (!config) {
        return res.status(500).json({ error: 'Portfolio configuration not found.' });
    }

    try {
        const githubData = await fetchGitHubData(config.username);
        const cacheKey = `${mtimeMs}:${githubData?.fetchedAt || 0}`;
        if (responseCache.key === cacheKey && responseCache.payload) {
            return res.json(responseCache.payload);
        }

        const payload = buildPortfolioResponse(config, githubData);
        responseCache = { key: cacheKey, payload };
        return res.json(payload);
    } catch (err) {
        return next(err);
    }
});

app.use((_req, res) => {
    res.status(404).json({ error: 'Not found.' });
});

app.use((err, _req, res, _next) => {
    console.error('Unhandled API error:', err.code || 'INTERNAL_ERROR');
    if (err.message === 'Origin not allowed by CORS') {
        return res.status(403).json({ error: 'Forbidden origin.' });
    }
    return res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
    console.log(`Portfolio backend running on http://localhost:${PORT}`);
});
