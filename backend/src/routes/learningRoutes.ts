import { Router } from 'express';
import {
  createResource,
  listResources,
  getResourceById,
  updateResource,
  deleteResource
} from '../controllers/learningController';

const router = Router();

router.post('/resources', createResource);
router.get('/resources', listResources);
router.get('/resources/:id', getResourceById);
router.put('/resources/:id', updateResource);
router.delete('/resources/:id', deleteResource);

export default router;
