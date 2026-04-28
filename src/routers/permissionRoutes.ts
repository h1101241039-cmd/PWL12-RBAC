import { Router } from 'express';
import { listPermissions, createForm, storePermission, removePermission } from '../controllers/permissionController';

const router = Router();

router.get('/', listPermissions);
router.get('/create', createForm);
router.post('/', storePermission);
router.post('/:id/delete', removePermission);

export default router;