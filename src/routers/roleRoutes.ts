import { Router } from 'express';
import { listRoles, createForm, storeRole, editForm, updateRoleCtrl, removeRole, assignPermForm, assignPerm } from '../controllers/roleController';

const router = Router();

router.get('/', listRoles);
router.get('/create', createForm);
router.post('/', storeRole);
router.get('/:id/edit', editForm);
router.post('/:id/edit', updateRoleCtrl);
router.post('/:id/delete', removeRole);
router.get('/:id/assign', assignPermForm);
router.post('/:id/assign', assignPerm);

export default router;