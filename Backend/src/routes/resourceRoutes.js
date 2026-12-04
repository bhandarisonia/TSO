import express from 'express';
import {
  listPublishedResources,
  getResourceStats,
  listFeaturedResources,
  searchPublishedResources,
  listResourcesByCategory,
  listResourcesByType,
  getPublishedResourceBySlug,
} from '../controllers/resourceController.js';

const router = express.Router();

router.get('/', listPublishedResources);
router.get('/stats', getResourceStats);
router.get('/featured', listFeaturedResources);
router.get('/search', searchPublishedResources);
router.get('/category/:category', listResourcesByCategory);
router.get('/type/:type', listResourcesByType);
router.get('/:slug', getPublishedResourceBySlug);

export default router;
