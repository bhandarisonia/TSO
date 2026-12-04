import express from 'express';
import { createPublicLead } from '../controllers/leadController.js';

const router = express.Router();

router.post('/', createPublicLead);

export default router;
