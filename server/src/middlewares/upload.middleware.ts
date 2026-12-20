import multer from 'multer';
import { Request, Response, NextFunction } from 'express';

// Keep uploaded bank statements strictly in RAM — never write sensitive documents to disk.
const storage = multer.memoryStorage();

const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];

// Validate declared MIME type
const fileFilter = (_req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only PDF, JPG, and PNG are allowed.'));
  }
};

// Configured multer instance
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

/**
 * Verifies file magic bytes so spoofed Content-Type headers are rejected.
 */
export const validateFileMagicBytes = (req: Request, res: Response, next: NextFunction): void => {
  const file = req.file;
  if (!file || !file.buffer) {
    res.status(400).json({ status: 'fail', message: 'No file uploaded. Please upload a PDF or Image.' });
    return;
  }

  const buf = file.buffer;
  const isPdf = buf.length >= 5 && buf.subarray(0, 5).toString('ascii') === '%PDF-';
  const isJpeg = buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  const isPng =
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a;

  const valid =
    (file.mimetype === 'application/pdf' && isPdf) ||
    ((file.mimetype === 'image/jpeg' || file.mimetype === 'image/jpg') && isJpeg) ||
    (file.mimetype === 'image/png' && isPng);

  if (!valid) {
    res.status(400).json({
      status: 'fail',
      message: 'File contents do not match the declared PDF, JPG, or PNG format.'
    });
    return;
  }

  next();
};
