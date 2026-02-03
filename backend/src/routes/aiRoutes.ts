import { Router } from 'express';
import { recommendLearningPath } from '../controllers/aiController';

const router = Router();

router.post('/ai/recommend-path', recommendLearningPath);

export default router;
