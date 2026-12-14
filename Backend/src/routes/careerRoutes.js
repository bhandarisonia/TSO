import { Router } from 'express';
import {
  getPublicCareerRoles,
  submitCareerApplication,
} from '../controllers/careerController.js';

const router = Router();

router.get('/roles', getPublicCareerRoles);
router.post('/apply', submitCareerApplication);

export default router;
