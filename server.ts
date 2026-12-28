import 'dotenv/config';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import multer from 'multer';
import { z } from 'zod';

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production' || process.argv.includes('--prod');
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');
const APPLICATIONS_FILE = path.resolve(DATA_DIR, 'applications.json');

interface StoredEnquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: string;
}

interface StoredApplication {
  id: string;
  roleTitle: string;
  fullName: string;
  email: string;
  phone: string;
  portfolioUrl: string;
  coverNote: string;
  resumeOriginalName: string;
  resumeStoredName: string;
  resumeMimeType: string;
  resumeSizeBytes: number;
  submittedAt: string;
}

function ensureStorageDirs(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function readJsonList<T>(filePath: string): T[] {
  try {
    if (!fs.existsSync(filePath)) {
      return [];
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeJsonListAtomic<T>(filePath: string, items: T[]): void {
  ensureStorageDirs();
  const tempPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(items, null, 2), 'utf-8');
  fs.renameSync(tempPath, filePath);
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(key);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= maxRequests) {
    return false;
  }
  existing.count += 1;
  return true;
}

const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters.').max(120),
  email: z.string().trim().email('Enter a valid email address.').max(180),
  phone: z
    .string()
    .trim()
    .min(7, 'Phone number must be at least 7 digits.')
    .max(30)
    .regex(/^[+0-9()\s-]+$/, 'Phone number contains invalid characters.'),
  subject: z.string().trim().min(3, 'Subject must be at least 3 characters.').max(160),
  message: z.string().trim().min(15, 'Message must be at least 15 characters.').max(4000),
});

const safeUrlSchema = z
  .string()
  .trim()
  .max(300)
  .refine((val) => {
    if (!val) return true;
    try {
      const parsed = new URL(val);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }, 'Portfolio or LinkedIn URL must start with https:// or http://.');

const careerSchema = z.object({
  roleTitle: z.string().trim().min(2, 'Select a target opportunity category.').max(120),
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters.').max(120),
  email: z.string().trim().email('Enter a valid email address.').max(180),
  phone: z
    .string()
    .trim()
    .min(7, 'Phone number must be at least 7 digits.')
    .max(30)
    .regex(/^[+0-9()\s-]+$/, 'Phone number contains invalid characters.'),
  portfolioUrl: safeUrlSchema.optional().default(''),
  coverNote: z.string().trim().min(20, 'Please include a short note (at least 20 characters).').max(3000),
});

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);
const MAX_RESUME_BYTES = 5 * 1024 * 1024;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_RESUME_BYTES,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext) || !ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(new Error('Only PDF, DOC, or DOCX resume files are accepted.'));
      return;
    }
    cb(null, true);
  },
});

function hasValidResumeSignature(buffer: Buffer, ext: string): boolean {
  if (buffer.length < 4) return false;
  if (ext === '.pdf') {
    return buffer.subarray(0, 4).toString('ascii') === '%PDF';
  }
  if (ext === '.docx') {
    return buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04;
  }
  if (ext === '.doc') {
    return buffer[0] === 0xd0 && buffer[1] === 0xcf && buffer[2] === 0x11 && buffer[3] === 0xe0;
  }
  return false;
}

function sanitizeDisplayFileName(originalName: string): string {
  const base = path.basename(originalName);
  return base.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120);
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

    const allowedOrigins = (process.env.CORS_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const origin = req.headers.origin;
    if (origin && allowedOrigins.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`contact:${clientIp}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({
        error: 'Too many enquiries submitted recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Please check the form fields and try again.',
        fieldErrors: Object.fromEntries(
          parsed.error.issues.map((issue) => [String(issue.path[0] || 'form'), issue.message]),
        ),
      });
      return;
    }

    try {
      const record: StoredEnquiry = {
        id: `ENQ-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        subject: parsed.data.subject,
        message: parsed.data.message,
        submittedAt: new Date().toISOString(),
      };

      const existing = readJsonList<StoredEnquiry>(ENQUIRIES_FILE);
      existing.unshift(record);
      writeJsonListAtomic(ENQUIRIES_FILE, existing.slice(0, 500));

      res.status(201).json({
        ok: true,
        referenceId: record.id,
        message: 'Your enquiry has been received by Space Robotech Services.',
      });
    } catch {
      res.status(500).json({
        error: 'Unable to save your enquiry right now. Please try again shortly.',
      });
    }
  });

  app.post('/api/careers/apply', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`career:${clientIp}`, 8, 15 * 60 * 1000)) {
      res.status(429).json({
        error: 'Too many applications submitted recently. Please wait a few minutes and try again.',
      });
      return;
    }

    upload.single('resume')(req, res, (uploadErr: unknown) => {
      if (uploadErr) {
        if (uploadErr instanceof multer.MulterError && uploadErr.code === 'LIMIT_FILE_SIZE') {
          res.status(400).json({ error: 'Resume file must be 5 MB or smaller.' });
          return;
        }
        const message =
          uploadErr instanceof Error ? uploadErr.message : 'Unable to process uploaded resume.';
        res.status(400).json({ error: message });
        return;
      }

      const parsed = careerSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: parsed.error.issues[0]?.message || 'Please check the application fields.',
          fieldErrors: Object.fromEntries(
            parsed.error.issues.map((issue) => [String(issue.path[0] || 'form'), issue.message]),
          ),
        });
        return;
      }

      const file = req.file;
      if (!file) {
        res.status(400).json({ error: 'Please attach a resume in PDF, DOC, or DOCX format.' });
        return;
      }

      const ext = path.extname(file.originalname).toLowerCase();
      if (!ALLOWED_EXTENSIONS.has(ext) || !hasValidResumeSignature(file.buffer, ext)) {
        res.status(400).json({
          error: 'The uploaded file does not appear to be a valid PDF, DOC, or DOCX document.',
        });
        return;
      }

      try {
        ensureStorageDirs();
        const storedFileName = `${crypto.randomUUID()}${ext}`;
        const resolvedDest = path.resolve(UPLOADS_DIR, storedFileName);
        if (!resolvedDest.startsWith(UPLOADS_DIR + path.sep)) {
          res.status(400).json({ error: 'Invalid file destination.' });
          return;
        }

        fs.writeFileSync(resolvedDest, file.buffer);

        const record: StoredApplication = {
          id: `APP-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
          roleTitle: parsed.data.roleTitle,
          fullName: parsed.data.fullName,
          email: parsed.data.email,
          phone: parsed.data.phone,
          portfolioUrl: parsed.data.portfolioUrl || '',
          coverNote: parsed.data.coverNote,
          resumeOriginalName: sanitizeDisplayFileName(file.originalname),
          resumeStoredName: storedFileName,
          resumeMimeType: file.mimetype,
          resumeSizeBytes: file.size,
          submittedAt: new Date().toISOString(),
        };

        const existing = readJsonList<StoredApplication>(APPLICATIONS_FILE);
        existing.unshift(record);
        writeJsonListAtomic(APPLICATIONS_FILE, existing.slice(0, 500));

        res.status(201).json({
          ok: true,
          referenceId: record.id,
          message: 'Your talent profile and resume have been submitted.',
        });
      } catch {
        res.status(500).json({
          error: 'Unable to save your application right now. Please try again shortly.',
        });
      }
    });
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    const indexHtml = path.resolve(distDir, 'index.html');
    if (!fs.existsSync(indexHtml)) {
      throw new Error(
        'Production build not found at dist/index.html. Run "npm run build:local" before starting in production mode.',
      );
    }
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(indexHtml);
    });
  }

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Unhandled server error:', err.message);
    res.status(500).json({ error: 'Internal server error.' });
  });

  const server = app.listen(PORT, '0.0.0.0', () => {
    const mode = IS_PRODUCTION ? 'production' : 'development';
    console.log('');
    console.log('Space Robotech Services local server is running');
    console.log(`  Mode:   ${mode}`);
    console.log(`  Local:  http://localhost:${PORT}`);
    console.log(`  Health: http://localhost:${PORT}/api/health`);
    console.log('');
  });

  server.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Set PORT to a free port (for example, PORT=3001).`);
      process.exit(1);
    }
    console.error('Server error:', err.message);
    process.exit(1);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
