import { Request, Response } from 'express';
import { getAllUsers, createUser, deleteUser, updateUser, getUserById } from '../models/userModel';
import { getAllRoles } from '../models/roleModel';

export const listUsers = async (req: Request, res: Response) => {
  try {
    const users = await getAllUsers();
    const roles = await getAllRoles();
    res.render('users/list', { title: 'User Management', users, roles });
  } catch (err) {
    res.status(500).send('Error: ' + err);
  }
};

export const createForm = async (req: Request, res: Response) => {
  const roles = await getAllRoles();
  res.render('users/form', { title: 'Tambah User', roles, user: null });
};

export const storeUser = async (req: Request, res: Response) => {
  try {
    await createUser(req.body);
    res.redirect('/users');
  } catch (err) {
    res.status(500).send('Error: ' + err);
  }
};

export const editForm = async (req: Request, res: Response) => {
  const user = await getUserById(parseInt(req.params.id));
  const roles = await getAllRoles();
  res.render('users/form', { title: 'Edit User', roles, user });
};

export const updateUserCtrl = async (req: Request, res: Response) => {
  try {
    await updateUser(parseInt(req.params.id), req.body);
    res.redirect('/users');
  } catch (err) {
    res.status(500).send('Error: ' + err);
  }
};

export const removeUser = async (req: Request, res: Response) => {
  try {
    await deleteUser(parseInt(req.params.id));
    res.redirect('/users');
  } catch (err) {
    res.status(500).send('Error: ' + err);
  }
};