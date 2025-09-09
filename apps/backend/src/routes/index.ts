import { Router } from 'express';
import v1Router from '../v1/routes'; // Import the main router from the v1 module

const router = Router();

router.use('/v1', v1Router);

export default router;

