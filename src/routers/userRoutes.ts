import { Router } from 'express';
import { listUsers, createForm, storeUser, editForm, updateUserCtrl, removeUser } from '../controllers/userController';
import { checkPermission } from '../middleware/rbacMiddleware';

const router = Router();

router.get('/', checkPermission('user:view'), listUsers);
router.get('/create', checkPermission('user:create'), createForm);
router.post('/', checkPermission('user:create'), storeUser);
router.get('/:id/edit', checkPermission('user:edit'), editForm);
router.post('/:id/edit', checkPermission('user:edit'), updateUserCtrl);
router.post('/:id/delete', checkPermission('user:delete'), removeUser);

export default router;