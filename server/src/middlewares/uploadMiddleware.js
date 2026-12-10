import multer from 'multer';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error('Unsupported file type. Only JPG, PNG, and WebP are allowed.'));
    }
    cb(null, true);
  },
});

// Validate magic bytes of the uploaded buffer
export function validateImageBuffer(req, res, next) {
  if (!req.file || !req.file.buffer) {
    return res.status(400).json({ success: false, message: 'No image file uploaded.' });
  }

  const buf = req.file.buffer;
  const isJpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  const isPng =
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  const isWebp =
    buf.slice(0, 4).toString('ascii') === 'RIFF' &&
    buf.slice(8, 12).toString('ascii') === 'WEBP';

  if (!isJpeg && !isPng && !isWebp) {
    return res.status(400).json({
      success: false,
      message: 'Invalid image file content. Please upload a valid JPG, PNG, or WebP.',
    });
  }

  next();
}
