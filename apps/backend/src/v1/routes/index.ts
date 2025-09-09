import { Router } from 'express';
import runRoutes from './runRoutes';

const router = Router();

// This router handles all requests prefixed with /api/v1
// It directs requests to /api/v1/runs to the run-specific routes
router.use('/runs', runRoutes);

export default router;
