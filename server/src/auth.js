import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import { getPool } from './db.js';
import { rateLimit, requireDb } from './util.js';
import { clean, isEmail, normalizePhone, passwordProblem } from './validators.js';

const router = Router();
const secret = () => process.env.JWT_SECRET || 'dev-secret-change-me';
const sign = (id) => jwt.sign({ uid: id }, secret(), { expiresIn: '7d' });
const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, phone: u.phone, avatar: u.avatar });
const findByEmail = async (email) => (await getPool().execute('SELECT * FROM users WHERE email = ?', [email]))[0][0];

export async function requireAuth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Please sign in to continue' });
  try {
    const { uid } = jwt.verify(token, secret());
    const [rows] = await getPool().execute('SELECT * FROM users WHERE id = ?', [uid]);
    if (!rows[0]) return res.status(401).json({ error: 'Please sign in again' });
    req.user = rows[0]; next();
  } catch { res.status(401).json({ error: 'Your session expired. Please sign in again' }); }
}

router.get('/config', (_req, res) => res.json({ googleClientId: process.env.GOOGLE_CLIENT_ID || '' }));

router.post('/register', requireDb, rateLimit(10), async (req, res) => {
  const name = clean(req.body?.name, 80);
  const email = clean(req.body?.email, 160).toLowerCase();
  const phone = normalizePhone(req.body?.phone);
  const password = req.body?.password;
  if (name.length < 2) return res.status(400).json({ error: 'Please enter your full name' });
  if (!isEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address' });
  if (!phone) return res.status(400).json({ error: 'Enter a valid 10-digit mobile number' });
  const pw = passwordProblem(password);
  if (pw) return res.status(400).json({ error: pw });
  try {
    const existing = await findByEmail(email);
    if (existing) return res.status(409).json({ error: 'This email is already registered. Please sign in' });
    const hash = await bcrypt.hash(password, 10);
    const [r] = await getPool().execute('INSERT INTO users (name, email, phone, password_hash) VALUES (?,?,?,?)', [name, email, phone, hash]);
    res.status(201).json({ token: sign(r.insertId), user: publicUser({ id: r.insertId, name, email, phone, avatar: null }) });
  } catch (e) { console.error('[register]', e); res.status(500).json({ error: 'Could not create your account' }); }
});

router.post('/login', requireDb, rateLimit(20), async (req, res) => {
  const email = clean(req.body?.email, 160).toLowerCase();
  const password = String(req.body?.password ?? '');
  if (!isEmail(email) || !password) return res.status(400).json({ error: 'Enter your email and password' });
  try {
    const u = await findByEmail(email);
    if (!u) return res.status(401).json({ error: 'Incorrect email or password' });
    if (!u.password_hash) return res.status(401).json({ error: 'This account uses Google sign-in. Please continue with Google' });
    if (!(await bcrypt.compare(password, u.password_hash))) return res.status(401).json({ error: 'Incorrect email or password' });
    res.json({ token: sign(u.id), user: publicUser(u) });
  } catch (e) { console.error('[login]', e); res.status(500).json({ error: 'Could not sign you in' }); }
});

router.post('/google', requireDb, rateLimit(20), async (req, res) => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) return res.status(503).json({ error: 'Google sign-in is not configured yet' });
  try {
    const ticket = await new OAuth2Client(clientId).verifyIdToken({ idToken: String(req.body?.credential || ''), audience: clientId });
    const p = ticket.getPayload();
    if (!p?.email || !p.email_verified) return res.status(401).json({ error: 'Your Google email is not verified' });
    const email = p.email.toLowerCase();
    let u = await findByEmail(email);
    if (u) {
      await getPool().execute('UPDATE users SET google_id = COALESCE(google_id, ?), avatar = COALESCE(avatar, ?) WHERE id = ?', [p.sub, p.picture || null, u.id]);
      u = await findByEmail(email);
    } else {
      const [r] = await getPool().execute('INSERT INTO users (name, email, google_id, avatar) VALUES (?,?,?,?)', [clean(p.name || email.split('@')[0], 80), email, p.sub, p.picture || null]);
      u = { id: r.insertId, name: p.name, email, phone: null, avatar: p.picture || null };
    }
    res.json({ token: sign(u.id), user: publicUser(u) });
  } catch (e) { console.error('[google]', e.message); res.status(401).json({ error: 'Google sign-in failed. Please try again' }); }
});

router.get('/me', requireDb, requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));

export default router;
