import { Router } from 'express';
import {
  getAllRuns,
  getRunDetails,
  getGenerationDetails,
  getRobotDetails,
} from '../controllers/runController';

const router = Router();

router.get('/', getAllRuns);
router.get('/:runId', getRunDetails);
router.get('/:runId/generations/:genNumber', getGenerationDetails);
router.get('/:runId/robots/:robotId', getRobotDetails);

export default router;
