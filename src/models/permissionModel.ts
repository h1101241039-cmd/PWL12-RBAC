import pool from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface Permission extends RowDataPacket {
  id: number;
  name: string;
  resource: string;
  action: string;
}

export const getAllPermissions = async (): Promise<Permission[]> => {
  const [rows] = await pool.query<Permission[]>('SELECT * FROM permissions');
  return rows;
};

export const getPermissionById = async (id: number): Promise<Permission | null> => {
  const [rows] = await pool.query<Permission[]>('SELECT * FROM permissions WHERE id = ?', [id]);
  return rows[0] || null;
};

export const createPermission = async (data: { name: string; resource: string; action: string }) => {
  const [result] = await pool.query<ResultSetHeader>(
    'INSERT INTO permissions (name, resource, action) VALUES (?, ?, ?)',
    [data.name, data.resource, data.action]
  );
  return result;
};

export const deletePermission = async (id: number) => {
  const [result] = await pool.query<ResultSetHeader>(
    'DELETE FROM permissions WHERE id = ?', [id]
  );
  return result;
};

export const assignPermissionToRole = async (roleId: number, permissionId: number) => {
  const [result] = await pool.query<ResultSetHeader>(
    'INSERT IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)',
    [roleId, permissionId]
  );
  return result;
};

export const getPermissionsByRole = async (roleId: number): Promise<Permission[]> => {
  const [rows] = await pool.query<Permission[]>(`
    SELECT p.* FROM permissions p
    JOIN role_permissions rp ON p.id = rp.permission_id
    WHERE rp.role_id = ?
  `, [roleId]);
  return rows;
};