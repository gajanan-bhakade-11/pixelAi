import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    originalImageUrl: {
      type: String,
      required: true,
    },
    processedImageUrl: {
      type: String,
      required: true,
    },
    originalPublicId: {
      type: String,
      required: true,
    },
    processedPublicId: {
      type: String,
      required: true,
    },
    tool: {
      type: String,
      enum: ['bg-remove', 'resize', 'compress', 'filter', 'convert'],
      required: true,
    },
    creditsUsed: {
      type: Number,
      required: true,
      min: 0,
    },
    originalSize: {
      type: Number,
      default: 0,
    },
    processedSize: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['completed', 'failed'],
      default: 'completed',
    },
  },
  { timestamps: true }
);

const Image = mongoose.model('Image', imageSchema);
export default Image;
