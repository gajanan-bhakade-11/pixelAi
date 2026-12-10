import { Router } from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import { upload, validateImageBuffer } from '../middlewares/uploadMiddleware.js';
import {
  uploadOnly,
  removeBg,
  resizeImage,
  compressImage,
  filterImage,
  convertImage,
  getHistory,
  getImageById,
  downloadImage,
  deleteImage,
} from '../controllers/imageController.js';

const router = Router();

router.use(protect);

router.post('/upload', upload.single('image'), validateImageBuffer, uploadOnly);
router.post('/remove-bg', upload.single('image'), validateImageBuffer, removeBg);
router.post('/resize', upload.single('image'), validateImageBuffer, resizeImage);
router.post('/compress', upload.single('image'), validateImageBuffer, compressImage);
router.post('/filter', upload.single('image'), validateImageBuffer, filterImage);
router.post('/convert', upload.single('image'), validateImageBuffer, convertImage);

router.get('/history', getHistory);
router.get('/:id', getImageById);
router.get('/:id/download', downloadImage);
router.delete('/:id', deleteImage);

export default router;
