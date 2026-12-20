import { Router } from 'express';
import { uploadStatement } from '../controllers/statement.controller';
import { upload, validateFileMagicBytes } from '../middlewares/upload.middleware';
import { protect } from '../middlewares/auth.middleware';
import { statementUploadLimiter } from '../middlewares/rateLimiter';

const router = Router();

/**
 * Protected routes for statement upload and processing
 */
router.post(
  '/upload',
  protect,
  statementUploadLimiter,
  upload.single('statement'),
  validateFileMagicBytes,
  uploadStatement as any
);

export default router;
