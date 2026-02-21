import { Router } from 'express';
import { ingestDroneData } from '../controllers/drone';

const router = Router();

// Endpoint for the drone (IoT hardware or simulator)
// In a real scenario, this would use API keys or hardware certificates
router.post('/data', ingestDroneData);

export default router;
