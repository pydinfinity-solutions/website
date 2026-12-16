import { Router } from 'express';
import multer from 'multer';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPool } from './db.js';
import { requireAuth } from './auth.js';
import { rateLimit, requireDb } from './util.js';
import { clean, isEmail, isHttpUrl, normalizePhone } from './validators.js';
import { JOBS } from './jobs.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const RESUME_DIR = path.join(__dirname, '..', 'uploads', 'resumes');
fs.mkdirSync(RESUME_DIR, { recursive: true });

const ALLOWED = new Set(['.pdf', '.doc', '.docx']);
const upload = multer({
  storage: multer.diskStorage({
    destination: RESUME_DIR,
    filename: (_req, file, cb) => cb(null, `${crypto.randomBytes(16).toString('hex')}${path.extname(file.originalname).toLowerCase()}`)
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => (ALLOWED.has(path.extname(file.originalname).toLowerCase()) ? cb(null, true) : cb(new Error('BAD_TYPE')))
});

const router = Router();
const dropFile = (f) => { if (f) fs.unlink(f.path, () => {}); };

router.post('/', requireDb, requireAuth, rateLimit(10), (req, res) => {
  upload.single('resume')(req, res, async (err) => {
    if (err) {
      if (err.message === 'BAD_TYPE') return res.status(400).json({ error: 'Resume must be a PDF, DOC or DOCX file' });
      if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ error: 'Resume must be smaller than 5 MB' });
      return res.status(400).json({ error: 'Could not read the uploaded file' });
    }
    const b = req.body || {};
    const fail = (msg) => { dropFile(req.file); return res.status(400).json({ error: msg }); };

    const jobTitle = JOBS[b.job_slug];
    if (!jobTitle) return fail('This position is not open for applications');
    const full_name = clean(b.full_name, 120);
    const email = clean(b.email, 160).toLowerCase();
    const phone = normalizePhone(b.phone);
    const location = clean(b.location, 120);
    const exp = Number(b.experience_years);
    const linkedin = clean(b.linkedin_url, 300);

    if (full_name.length < 2) return fail('Please enter your full name');
    if (!isEmail(email)) return fail('Please enter a valid email address');
    if (!phone) return fail('Enter a valid 10-digit mobile number');
    if (!location) return fail('Please enter your current location');
    if (!Number.isFinite(exp) || exp < 0 || exp > 50) return fail('Enter your experience in years (0 for freshers)');
    if (linkedin && !isHttpUrl(linkedin)) return fail('LinkedIn / portfolio link must start with http:// or https://');
    if (!req.file) return fail('Please upload your resume');

    try {
      await getPool().execute(
        `INSERT INTO job_applications (user_id, job_slug, job_title, full_name, email, phone, location, experience_years,
          current_company, notice_period, expected_salary, linkedin_url, cover_note, resume_file, resume_original)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        [req.user.id, b.job_slug, jobTitle, full_name, email, phone, location, exp,
          clean(b.current_company, 160) || null, clean(b.notice_period, 40) || null, clean(b.expected_salary, 60) || null,
          linkedin || null, clean(b.cover_note, 2000) || null, req.file.filename, clean(req.file.originalname, 200)]
      ).then(([r]) => res.status(201).json({ ok: true, id: r.insertId, job_title: jobTitle }));
    } catch (e) {
      dropFile(req.file);
      if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'You have already applied for this position' });
      console.error('[apply]', e); res.status(500).json({ error: 'Could not submit your application' });
    }
  });
});

router.get('/mine', requireDb, requireAuth, async (req, res) => {
  const [rows] = await getPool().execute(
    'SELECT id, job_slug, job_title, status, created_at, resume_original FROM job_applications WHERE user_id = ? ORDER BY id DESC', [req.user.id]);
  res.json({ applications: rows });
});

export default router;
