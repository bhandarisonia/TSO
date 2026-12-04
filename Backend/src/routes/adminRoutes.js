import express from 'express';
import {
  adminLogin,
  createAdminResource,
  deleteAdminLead,
  deleteAdminResource,
  getAdminOverview,
  getAdminSession,
  listAdminLeads,
  listAdminResources,
  updateAdminLead,
  updateAdminResource,
} from '../controllers/adminController.js';
import {
  createAdminCourse,
  deleteAdminCourse,
  listAdminCourses,
  updateAdminCourse,
} from '../controllers/courseController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/login', adminLogin);

router.use(requireAdmin);
router.get('/me', getAdminSession);
router.get('/overview', getAdminOverview);

router.get('/leads', listAdminLeads);
router.patch('/leads/:id', updateAdminLead);
router.delete('/leads/:id', deleteAdminLead);

router.get('/resources', listAdminResources);
router.post('/resources', createAdminResource);
router.patch('/resources/:id', updateAdminResource);
router.delete('/resources/:id', deleteAdminResource);

router.get('/courses', listAdminCourses);
router.post('/courses', createAdminCourse);
router.patch('/courses/:id', updateAdminCourse);
router.delete('/courses/:id', deleteAdminCourse);

export default router;
