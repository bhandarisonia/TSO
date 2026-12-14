import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';

import { connectDB } from './config/db.js';
import resourceRoutes from './routes/resourceRoutes.js';
import leadRoutes from './routes/leadRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import careerRoutes from './routes/careerRoutes.js';
import { ensureDefaultCareerRoles } from './seed/defaultCareerRoles.js';
import { getSitemapXml } from './controllers/sitemapController.js';
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false,
  })
);
const DEFAULT_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5000',
  'http://127.0.0.1:5000',
  'https://talentshapersorbit.com',
  'https://www.talentshapersorbit.com',
  'https://talentshapersorbit.in',
  'https://www.talentshapersorbit.in',
];

const configuredOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(',').map((s) => s.trim().replace(/\/+$/, '')).filter(Boolean)
  : [];

const allowedOrigins = Array.from(new Set([...DEFAULT_ORIGINS, ...configuredOrigins]));

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/+$/, '');
      if (allowedOrigins.includes(normalized)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  })
);
app.use(morgan('dev'));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve resource images and downloadable files
app.use(
  '/uploads',
  express.static(path.resolve(__dirname, '../uploads'), {
    setHeaders: (res, filePath) => {
      if (filePath.includes(`${path.sep}files${path.sep}`)) {
        res.setHeader('Content-Disposition', `attachment; filename="${path.basename(filePath)}"`);
      }
    },
  })
);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    service: 'TSO API',
    mongoState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

// Sitemap
app.get('/sitemap.xml', getSitemapXml);

// Public API Routes
app.use('/api/resources', resourceRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/careers', careerRoutes);

// Admin API Routes
app.use('/api/admin', adminRoutes);

// Serve Frontend Production Build (if present)
const frontendBuildPath = path.resolve(__dirname, '../../frontend/dist');
if (fs.existsSync(path.join(frontendBuildPath, 'index.html'))) {
  app.use(express.static(frontendBuildPath));
  app.get(/^(?!\/api(?:\/|$)|\/uploads(?:\/|$)|\/sitemap\.xml$).*/, (req, res) => {
    res.sendFile(path.join(frontendBuildPath, 'index.html'));
  });
}

// Error Handling
app.use(notFoundHandler);
app.use(errorHandler);

async function startServer() {
  await connectDB();
  await ensureDefaultCareerRoles();
  app.listen(PORT, () => {
    console.log(`TSO Backend API running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
