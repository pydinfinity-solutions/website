import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { initDb, dbMode, saveContact, saveSubscriber } from './db.js';
import { rateLimit } from './util.js';
import { clean, isEmail, normalizePhone } from './validators.js';
import authRoutes from './auth.js';
import applicationRoutes from './applications.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json({ limit: '50kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true, storage: dbMode() }));
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);

app.post('/api/contact', rateLimit(8), async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ ok: true }); // honeypot for bots
  const phone = normalizePhone(b.phone);
  const m = {
    name: clean(b.name, 120), company: clean(b.company, 160), phone,
    email: clean(b.email, 160), subject: clean(b.subject, 200), message: clean(b.message, 4000), ip: req.ip
  };
  if (m.name.length < 2) return res.status(400).json({ error: 'Name is required' });
  if (!phone) return res.status(400).json({ error: 'Enter a valid 10-digit mobile number' });
  if (!isEmail(m.email)) return res.status(400).json({ error: 'A valid email is required' });
  if (!m.subject) return res.status(400).json({ error: 'Subject is required' });
  if (m.message.length < 10) return res.status(400).json({ error: 'Message is too short' });
  try {
    const id = await saveContact(m);
    console.log(`[contact] #${id} from ${m.name} <${m.email}>`);
    res.status(201).json({ ok: true, id });
  } catch (e) {
    console.error('[contact] save failed', e);
    res.status(500).json({ error: 'Could not save your message' });
  }
});

app.post('/api/newsletter', rateLimit(8), async (req, res) => {
  const email = clean(req.body?.email, 160);
  if (!isEmail(email)) return res.status(400).json({ error: 'A valid email is required' });
  try { await saveSubscriber(email); res.status(201).json({ ok: true }); }
  catch (e) { console.error('[newsletter] save failed', e); res.status(500).json({ error: 'Could not subscribe' }); }
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

// In production, serve the built React app from the same server.
const dist = path.join(__dirname, '..', '..', 'client', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

await initDb();
app.listen(PORT, () => console.log(`[server] API running on http://localhost:${PORT} (storage: ${dbMode()})`));
