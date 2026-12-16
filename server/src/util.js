import { getPool } from './db.js';

/** Tiny in-memory rate limiter. */
export function rateLimit(max, windowMs = 10 * 60 * 1000) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const list = (hits.get(req.ip) || []).filter((t) => now - t < windowMs);
    if (list.length >= max) return res.status(429).json({ error: 'Too many requests. Please try again later' });
    list.push(now); hits.set(req.ip, list); next();
  };
}

export function requireDb(_req, res, next) {
  if (!getPool()) return res.status(503).json({ error: 'The database is not available right now. Please try again later' });
  next();
}
