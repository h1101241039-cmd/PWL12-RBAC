import { Request, Response } from 'express';
import { getAllPermissions, createPermission, deletePermission } from '../models/permissionModel';

export const listPermissions = async (req: Request, res: Response) => {
  try {
    const permissions = await getAllPermissions();
    res.render('permissions/list', { title: 'Permission Management', permissions });
  } catch (err) {
    res.status(500).send('Error: ' + err);
  }
};

export const createForm = (req: Request, res: Response) => {
  res.render('permissions/form', { title: 'Tambah Permission' });
};

export const storePermission = async (req: Request, res: Response) => {
  try {
    await createPermission(req.body);
    res.redirect('/permissions');
  } catch (err) {
    res.status(500).send('Error: ' + err);
  }
};

export const removePermission = async (req: Request, res: Response) => {
  try {
    await deletePermission(parseInt(req.params.id));
    res.redirect('/permissions');
  } catch (err) {
    res.status(500).send('Error: ' + err);
  }
};