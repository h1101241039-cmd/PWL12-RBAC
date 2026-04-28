import { Request, Response } from 'express';
import { getAllRoles, createRole, deleteRole, getRoleById, updateRole } from '../models/roleModel';
import { getAllPermissions, getPermissionsByRole, assignPermissionToRole } from '../models/permissionModel';

export const listRoles = async (req: Request, res: Response) => {
  try {
    const roles = await getAllRoles();
    res.render('roles/list', { title: 'Role Management', roles });
  } catch (err) {
    res.status(500).send('Error: ' + err);
  }
};

export const createForm = (req: Request, res: Response) => {
  res.render('roles/form', { title: 'Tambah Role', role: null });
};

export const storeRole = async (req: Request, res: Response) => {
  try {
    await createRole(req.body.name);
    res.redirect('/roles');
  } catch (err) {
    res.status(500).send('Error: ' + err);
  }
};

export const editForm = async (req: Request, res: Response) => {
  const role = await getRoleById(parseInt(req.params.id));
  res.render('roles/form', { title: 'Edit Role', role });
};

export const updateRoleCtrl = async (req: Request, res: Response) => {
  try {
    await updateRole(parseInt(req.params.id), req.body.name);
    res.redirect('/roles');
  } catch (err) {
    res.status(500).send('Error: ' + err);
  }
};

export const removeRole = async (req: Request, res: Response) => {
  try {
    await deleteRole(parseInt(req.params.id));
    res.redirect('/roles');
  } catch (err) {
    res.status(500).send('Error: ' + err);
  }
};

export const assignPermForm = async (req: Request, res: Response) => {
  const role = await getRoleById(parseInt(req.params.id));
  const allPermissions = await getAllPermissions();
  const assigned = await getPermissionsByRole(parseInt(req.params.id));
  const assignedIds = assigned.map(p => p.id);
  res.render('roles/assign', { title: 'Assign Permission', role, allPermissions, assignedIds });
};

export const assignPerm = async (req: Request, res: Response) => {
  try {
    await assignPermissionToRole(parseInt(req.params.id), parseInt(req.body.permission_id));
    res.redirect('/roles');
  } catch (err) {
    res.status(500).send('Error: ' + err);
  }
};