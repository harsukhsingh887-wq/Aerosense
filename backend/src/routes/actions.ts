import { Router } from 'express';
import { assignAction, getActions, updateActionStatus, uploadCompliance } from '../controllers/actions';
import { authenticate, requireRole } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, getActions);
router.post('/', authenticate, requireRole(['ADMIN']), assignAction);
router.put('/:id/status', authenticate, updateActionStatus);
router.post('/:id/compliance', authenticate, requireRole(['SUBORDINATE', 'ADMIN']), uploadCompliance);

export default router;
