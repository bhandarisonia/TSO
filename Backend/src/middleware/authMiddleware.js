import { verifyAdminToken } from '../utils/adminAuth.js';

export function requireAdmin(req, res, next) {
  const authHeader = String(req.headers.authorization || '');
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  const session = verifyAdminToken(token);
  if (!session) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Please log in as admin.',
    });
  }

  req.admin = session;
  return next();
}
