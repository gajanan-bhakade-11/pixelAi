import axios from 'axios';
import User from '../models/User.js';
import Image from '../models/Image.js';
import CreditTransaction from '../models/CreditTransaction.js';
import { TOOL_CREDIT_COSTS } from '../config/constants.js';
import {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} from '../services/cloudinary.service.js';
import { removeBackgroundWithClearBackdrop } from '../services/clearbackdrop.service.js';

async function reserveCredits(userId, cost) {
  return User.findOneAndUpdate(
    { _id: userId, credits: { $gte: cost } },
    { $inc: { credits: -cost } },
    { new: true }
  );
}

async function releaseCredits(userId, cost) {
  return User.findByIdAndUpdate(
    userId,
    { $inc: { credits: cost } },
    { new: true }
  );
}

async function processWithCreditGuard(req, res, next, tool, handler) {
  const cost = TOOL_CREDIT_COSTS[tool];
  const userId = req.user._id;

  const reservedUser = await reserveCredits(userId, cost);
  if (!reservedUser) {
    return res.status(402).json({
      success: false,
      message: `Insufficient credits. This tool requires ${cost} credit(s).`,
    });
  }

  try {
    const folder = `pixelai/${userId}`;
    const originalUpload = await uploadBufferToCloudinary(req.file.buffer, folder);

    const processedResult = await handler(originalUpload);

    const imageDoc = await Image.create({
      userId,
      originalImageUrl: originalUpload.secure_url,
      processedImageUrl: processedResult.secure_url,
      originalPublicId: originalUpload.public_id,
      processedPublicId: processedResult.public_id,
      tool,
      creditsUsed: cost,
      originalSize: req.file.size,
      processedSize: processedResult.bytes || req.file.size,
      status: 'completed',
    });

    await CreditTransaction.create({
      userId,
      type: 'debit',
      amount: cost,
      balanceAfter: reservedUser.credits,
      referenceId: imageDoc._id.toString(),
      description: `Used ${tool} tool`,
    });

    return res.status(200).json({
      success: true,
      image: imageDoc,
      remainingCredits: reservedUser.credits,
    });
  } catch (err) {
    await releaseCredits(userId, cost).catch(() => {});
    next(err);
  }
}

export async function uploadOnly(req, res, next) {
  try {
    const folder = `pixelai/${req.user._id}`;
    const result = await uploadBufferToCloudinary(req.file.buffer, folder);
    res.status(200).json({
      success: true,
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      bytes: result.bytes,
    });
  } catch (err) {
    next(err);
  }
}

export async function removeBg(req, res, next) {
  return processWithCreditGuard(req, res, next, 'bg-remove', async () => {
    const pngBuffer = await removeBackgroundWithClearBackdrop(
      req.file.buffer,
      req.file.mimetype
    );
    return uploadBufferToCloudinary(pngBuffer, `pixelai/${req.user._id}`, {
      format: 'png',
    });
  });
}

export async function resizeImage(req, res, next) {
  const width = Math.min(4096, Math.max(16, Number(req.body.width) || 1080));
  const height = Math.min(4096, Math.max(16, Number(req.body.height) || 1080));
  const maintainAspect = req.body.maintainAspect !== 'false';

  return processWithCreditGuard(req, res, next, 'resize', async () => {
    return uploadBufferToCloudinary(req.file.buffer, `pixelai/${req.user._id}`, {
      transformation: [
        {
          width,
          height,
          crop: maintainAspect ? 'fit' : 'scale',
        },
      ],
    });
  });
}

export async function compressImage(req, res, next) {
  const quality = Math.min(100, Math.max(1, Number(req.body.quality) || 75));

  return processWithCreditGuard(req, res, next, 'compress', async () => {
    return uploadBufferToCloudinary(req.file.buffer, `pixelai/${req.user._id}`, {
      transformation: [{ quality }],
    });
  });
}

export async function filterImage(req, res, next) {
  const brightness = Number(req.body.brightness ?? 0); // -99 to 100
  const contrast = Number(req.body.contrast ?? 0); // -100 to 100
  const saturation = Number(req.body.saturation ?? 0); // -100 to 100
  const grayscale = req.body.grayscale === 'true' || Number(req.body.grayscale) > 0;
  const sepia = Number(req.body.sepia ?? 0); // 0 to 100
  const blur = Number(req.body.blur ?? 0); // 0 to 2000

  const transformation = [];
  if (brightness !== 0) transformation.push({ effect: `brightness:${brightness}` });
  if (contrast !== 0) transformation.push({ effect: `contrast:${contrast}` });
  if (saturation !== 0) transformation.push({ effect: `saturation:${saturation}` });
  if (grayscale) transformation.push({ effect: 'grayscale' });
  if (sepia > 0) transformation.push({ effect: `sepia:${sepia}` });
  if (blur > 0) transformation.push({ effect: `blur:${blur * 100}` });

  return processWithCreditGuard(req, res, next, 'filter', async () => {
    return uploadBufferToCloudinary(req.file.buffer, `pixelai/${req.user._id}`, {
      transformation,
    });
  });
}

export async function convertImage(req, res, next) {
  const allowedFormats = ['jpg', 'png', 'webp'];
  const format = allowedFormats.includes(req.body.format) ? req.body.format : 'webp';

  return processWithCreditGuard(req, res, next, 'convert', async () => {
    const options = { format };
    if (format === 'jpg') {
      options.background = 'white';
    }
    return uploadBufferToCloudinary(req.file.buffer, `pixelai/${req.user._id}`, options);
  });
}

export async function getHistory(req, res, next) {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));
    const skip = (page - 1) * limit;

    const [images, total] = await Promise.all([
      Image.find({ userId: req.user._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Image.countDocuments({ userId: req.user._id }),
    ]);

    res.status(200).json({
      success: true,
      images,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function getImageById(req, res, next) {
  try {
    const image = await Image.findOne({ _id: req.params.id, userId: req.user._id });
    if (!image) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }
    res.status(200).json({ success: true, image });
  } catch (err) {
    next(err);
  }
}

export async function downloadImage(req, res, next) {
  try {
    const image = await Image.findOne({ _id: req.params.id, userId: req.user._id });
    if (!image) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }
    const response = await axios.get(image.processedImageUrl, {
      responseType: 'arraybuffer',
    });
    res.setHeader('Content-Disposition', `attachment; filename="pixelai-${image._id}.png"`);
    res.setHeader('Content-Type', response.headers['content-type'] || 'image/png');
    res.send(Buffer.from(response.data));
  } catch (err) {
    next(err);
  }
}

export async function deleteImage(req, res, next) {
  try {
    const image = await Image.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!image) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }

    const [origRefs, procRefs] = await Promise.all([
      Image.countDocuments({ originalPublicId: image.originalPublicId }),
      Image.countDocuments({ processedPublicId: image.processedPublicId }),
    ]);

    if (origRefs === 0) await deleteFromCloudinary(image.originalPublicId).catch(() => {});
    if (procRefs === 0 && image.processedPublicId !== image.originalPublicId) {
      await deleteFromCloudinary(image.processedPublicId).catch(() => {});
    }

    res.status(200).json({ success: true, message: 'Image deleted' });
  } catch (err) {
    next(err);
  }
}
