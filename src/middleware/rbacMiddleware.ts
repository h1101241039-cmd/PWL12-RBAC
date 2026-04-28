import { Request, Response, NextFunction } from 'express';
import pool from '../config/database';

export interface AuthRequest extends Request {
  user?: { id: number; role_id: number; username: string };
}

export const checkPermission = (requiredPermission: string) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user?.id;
    if (!userId) return res.status(401).send('401 Unauthorized: Silakan login terlebih dahulu');

    const [rows] = await pool.query(`
      SELECT p.name FROM users u
      JOIN roles r ON u.role_id = r.id
      JOIN role_permissions rp ON r.id = rp.role_id
      JOIN permissions p ON rp.permission_id = p.id
      WHERE u.id = ?
    `, [userId]);

    const permissions = (rows as any[]).map(row => row.name);

    if (permissions.includes(requiredPermission)) {
      next();
    } else {
      res.status(403).send('403 Forbidden: Anda tidak memiliki akses ke halaman ini');
    }
  };
};

// Simulasi auth untuk demo — ganti dengan session sungguhan di production
export const simulateAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const userId = req.query.user_id ? parseInt(req.query.user_id as string) : 1;
  req.user = { id: userId, role_id: 1, username: 'demo' };
  next();
};