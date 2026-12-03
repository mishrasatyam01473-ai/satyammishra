require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5000;
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'mishrasatyam01473@gmail.com';
const ALLOWED_ORIGINS = (
    process.env.CORS_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173'
)
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

const DATA_DIR = path.resolve(__dirname, '..', 'data');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const GITHUB_CACHE_FILE = path.join(DATA_DIR, 'github-cache.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const CACHE_TTL_MS = 15 * 60 * 1000;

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
        methods: ['GET', 'POST'],
    })
);
app.use(express.json({ limit: '50kb' }));

function createRateLimiter({ windowMs, max, message }) {
    const hits = new Map();
    return (req, res, next) => {
        const key = req.ip || 'unknown';
        const now = Date.now();
        const record = hits.get(key);

        if (!record || now > record.resetAt) {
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

const contactRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: 'Too many messages sent. Please wait 15 minutes before trying again.',
});

const refreshRateLimiter = createRateLimiter({
    windowMs: 10 * 60 * 1000,
    max: 6,
    message: 'GitHub sync rate limit reached. Please try again shortly.',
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

function writeJsonSafe(filePath, data) {
    try {
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (err) {
        console.error(`Failed to write ${filePath}:`, err.message);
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

function escapeHtml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

async function fetchGitHubData(username, forceRefresh = false) {
    const cached = readJsonSafe(GITHUB_CACHE_FILE, null);
    const now = Date.now();

    if (!forceRefresh && cached && cached.username === username && now - cached.fetchedAt < CACHE_TTL_MS) {
        return { ...cached, fromCache: true };
    }

    const headers = {
        'User-Agent': 'Satyam-Portfolio-Backend',
        Accept: 'application/vnd.github+json',
    };

    if (process.env.GITHUB_TOKEN) {
        headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    try {
        const [userRes, reposRes] = await Promise.all([
            fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
            fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, { headers }),
        ]);

        if (!userRes.ok || !reposRes.ok) {
            throw new Error(`GitHub API responded with ${userRes.status}/${reposRes.status}`);
        }

        const user = await userRes.json();
        const repos = await reposRes.json();

        const payload = {
            username,
            fetchedAt: now,
            user: {
                login: user.login,
                publicRepos: user.public_repos,
            },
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

        writeJsonSafe(GITHUB_CACHE_FILE, payload);
        return { ...payload, fromCache: false };
    } catch (err) {
        console.warn('GitHub live fetch failed, falling back to cache:', err.message);
        if (cached && Array.isArray(cached.repos)) {
            return { ...cached, fromCache: true, stale: true };
        }
        return null;
    }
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
        profile: {
            ...config.profile,
            githubStats: {
                publicRepos: githubData?.user?.publicRepos ?? mergedProjects.length,
                fromCache: Boolean(githubData?.fromCache),
            },
        },
        projects: mergedProjects,
        skills: config.skills || [],
        experience: config.experience || [],
        education: config.education || [],
    };
}

function createMailTransporter() {
    const user = (process.env.SMTP_USER || '').trim();
    const pass = (process.env.SMTP_PASS || '').trim();
    if (!user || !pass) return null;

    if (process.env.SMTP_HOST) {
        return nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_SECURE === 'true',
            auth: { user, pass },
        });
    }

    return nodemailer.createTransport({
        service: 'gmail',
        auth: { user, pass },
    });
}

app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'satyam-portfolio-api', timestamp: new Date().toISOString() });
});

app.get('/api/portfolio', async (req, res, next) => {
    const forceRefresh = req.query.refresh === 'true';
    if (forceRefresh) {
        let allowed = false;
        refreshRateLimiter(req, res, () => {
            allowed = true;
        });
        if (!allowed) return;
    }

    const config = readJsonSafe(PORTFOLIO_FILE, null);
    if (!config) {
        return res.status(500).json({ error: 'Portfolio configuration not found.' });
    }

    try {
        const githubData = await fetchGitHubData(config.username, forceRefresh);
        const payload = buildPortfolioResponse(config, githubData);
        return res.json(payload);
    } catch (err) {
        return next(err);
    }
});

app.post('/api/contact', contactRateLimiter, async (req, res) => {
    const { name, email, subject, message } = req.body || {};
    const cleanName = typeof name === 'string' ? name.replace(/[\r\n]/g, ' ').trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim() : '';
    const cleanSubject = typeof subject === 'string' ? subject.replace(/[\r\n]/g, ' ').trim() : '';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';

    if (cleanName.length < 2 || cleanName.length > 100) {
        return res.status(400).json({ error: 'Name must be between 2 and 100 characters.' });
    }
    if (
        cleanEmail.length > 150 ||
        /[\r\n]/.test(cleanEmail) ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (cleanSubject.length > 150) {
        return res.status(400).json({ error: 'Subject must be 150 characters or fewer.' });
    }
    if (cleanMessage.length < 10 || cleanMessage.length > 3000) {
        return res.status(400).json({ error: 'Message must be between 10 and 3000 characters.' });
    }

    const finalSubject = cleanSubject || 'Portfolio Collaboration Inquiry';
    const existing = readJsonSafe(MESSAGES_FILE, []);
    const entry = {
        id: `msg_${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        subject: finalSubject,
        message: cleanMessage,
        emailed: false,
        createdAt: new Date().toISOString(),
    };

    const transporter = createMailTransporter();
    if (transporter) {
        try {
            const safeFromName = cleanName.replace(/"/g, '');
            await transporter.sendMail({
                from: `"${safeFromName} (Portfolio)" <${process.env.SMTP_USER}>`,
                to: CONTACT_TO_EMAIL,
                replyTo: cleanEmail,
                subject: `[Portfolio] ${finalSubject}`,
                text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nSubject: ${finalSubject}\n\n${cleanMessage}`,
                html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; background: #0d1016; color: #eef2f4; border-radius: 12px;">
            <h2 style="margin: 0 0 12px; color: #f0c48a;">New Portfolio Message</h2>
            <p style="margin: 4px 0;"><strong>From:</strong> ${escapeHtml(cleanName)} &lt;${escapeHtml(cleanEmail)}&gt;</p>
            <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(finalSubject)}</p>
            <hr style="border: none; border-top: 1px solid #262b36; margin: 16px 0;" />
            <p style="white-space: pre-wrap; line-height: 1.6; color: #d6dce4;">${escapeHtml(cleanMessage)}</p>
          </div>
        `,
            });
            entry.emailed = true;
        } catch (err) {
            console.error('Email delivery failed:', err.code || 'SMTP_ERROR');
            existing.unshift(entry);
            writeJsonSafe(MESSAGES_FILE, existing);
            return res.status(502).json({
                error: 'Could not send email via SMTP. Check your Gmail App Password in backend/.env.',
            });
        }
    }

    existing.unshift(
        entry.emailed
            ? { id: entry.id, emailed: true, createdAt: entry.createdAt }
            : entry
    );
    writeJsonSafe(MESSAGES_FILE, existing);

    return res.status(201).json({
        ok: true,
        id: entry.id,
        emailed: entry.emailed,
        message: entry.emailed
            ? `Email sent directly to ${CONTACT_TO_EMAIL}!`
            : 'Message saved locally! Add your 16-char Gmail App Password (SMTP_PASS) in backend/.env to deliver to your inbox.',
    });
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