import { Router } from 'express';
import { getIndustries, createIndustry, getIndustryById } from '../controllers/industry';
import { authenticate, requireRole } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, getIndustries);
router.get('/:id', authenticate, getIndustryById);
router.post('/', authenticate, requireRole(['ADMIN']), createIndustry);

export default router;
