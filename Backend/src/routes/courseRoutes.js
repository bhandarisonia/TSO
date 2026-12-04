import { Router } from 'express';
import { getPublicCourses, getPublicCourseBySlug } from '../controllers/courseController.js';

const router = Router();

router.get('/', getPublicCourses);
router.get('/:slug', getPublicCourseBySlug);

export default router;
