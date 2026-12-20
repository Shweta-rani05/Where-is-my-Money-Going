import { Router } from 'express';
import { chatWithAI, getChatHistory, getInsights } from '../controllers/ai.controller';
import { protect } from '../middlewares/auth.middleware';
import { aiLimiter } from '../middlewares/rateLimiter';

const router = Router();

router.use(protect);
router.use(aiLimiter);

router.post('/chat', chatWithAI);
router.get('/history', getChatHistory);
router.get('/insights', getInsights);

export default router;
