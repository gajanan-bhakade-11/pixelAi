export const DEMO_USER = {
  id: 'usr_demo_01',
  name: 'Alex Rivera',
  email: 'alex.rivera@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=160&q=80',
  credits: 10,
};

export const TOOLS_CONFIG = [
  {
    id: 'bg-remove',
    name: 'AI Background Remover',
    shortName: 'Background Remover',
    description: 'Isolate subjects with crisp edges and transparent backgrounds in one click.',
    credits: 2,
    badge: '2 Credits',
    icon: 'Sparkles',
    accent: 'violet',
  },
  {
    id: 'resize',
    name: 'Image Resizer',
    shortName: 'Resizer',
    description: 'Scale images to exact pixel dimensions or social media presets.',
    credits: 1,
    badge: '1 Credit',
    icon: 'Maximize2',
    accent: 'slate',
  },
  {
    id: 'compress',
    name: 'Image Compressor',
    shortName: 'Compressor',
    description: 'Reduce file size by up to 80% while preserving visual clarity.',
    credits: 1,
    badge: '1 Credit',
    icon: 'Minimize2',
    accent: 'slate',
  },
  {
    id: 'filter',
    name: 'Image Filters',
    shortName: 'Filters',
    description: 'Fine-tune brightness, contrast, saturation, grayscale, sepia, and blur.',
    credits: 1,
    badge: '1 Credit',
    icon: 'Sliders',
    accent: 'slate',
  },
  {
    id: 'convert',
    name: 'Format Converter',
    shortName: 'Converter',
    description: 'Convert seamlessly between JPG, PNG, and WebP formats.',
    credits: 1,
    badge: '1 Credit',
    icon: 'RefreshCw',
    accent: 'slate',
  },
];

export const CREDIT_PACKAGES = [
  {
    id: 'starter',
    name: 'Starter',
    price: 99,
    credits: 50,
    perCredit: '₹1.98 / credit',
    description: 'Great for occasional edits and quick social posts.',
    features: ['50 image credits', 'Up to 25 AI background removals', 'All 5 editing tools included', 'Never expires'],
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 199,
    credits: 150,
    perCredit: '₹1.33 / credit',
    description: 'Best value for creators, freelancers, and online sellers.',
    features: ['150 image credits', 'Up to 75 AI background removals', 'Priority processing queue', 'Never expires'],
    popular: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 499,
    credits: 500,
    perCredit: '₹1.00 / credit',
    description: 'Built for high-volume e-commerce catalogs and teams.',
    features: ['500 image credits', 'Up to 250 AI background removals', 'Highest resolution exports', 'Never expires'],
    popular: false,
  },
];

export const INITIAL_IMAGE_HISTORY = [
  {
    id: 'img_01',
    title: 'sneakers-product-shot.png',
    toolUsed: 'bg-remove',
    toolLabel: 'Background Remover',
    creditsUsed: 2,
    originalUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    processedUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    dimensions: '1200 × 900',
    size: '420 KB',
    createdAt: '2026-12-05T09:15:00Z',
  },
  {
    id: 'img_02',
    title: 'hero-banner-studio.webp',
    toolUsed: 'compress',
    toolLabel: 'Image Compressor',
    creditsUsed: 1,
    originalUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    processedUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    dimensions: '1920 × 1080',
    size: '185 KB',
    createdAt: '2026-12-04T16:40:00Z',
  },
  {
    id: 'img_03',
    title: 'portrait-warm-tone.jpg',
    toolUsed: 'filter',
    toolLabel: 'Image Filters',
    creditsUsed: 1,
    originalUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    processedUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    dimensions: '1080 × 1350',
    size: '310 KB',
    createdAt: '2026-12-03T11:20:00Z',
  },
];

export const INITIAL_PAYMENT_HISTORY = [
  {
    id: 'pay_mock_01',
    orderId: 'order_Qz9x8A12bC',
    packageName: 'Starter',
    amount: 99,
    creditsAdded: 50,
    status: 'paid',
    createdAt: '2026-12-01T14:10:00Z',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How do credits work in PixelAI?',
    a: 'Every new account receives 50 free credits. AI Background Removal costs 2 credits per image, while Resizing, Compression, Filters, and Format Conversion cost 1 credit each.',
  },
  {
    q: 'Are credits deducted if an edit fails?',
    a: 'No. Credits are only deducted after an image transformation succeeds and your processed image is ready to download.',
  },
  {
    q: 'Do purchased credits expire?',
    a: 'Never. Any credits you purchase in Starter, Pro, or Premium packages remain in your account until you use them.',
  },
  {
    q: 'What image formats are supported?',
    a: 'You can upload JPG, PNG, and WebP images up to 10 MB, and convert between any of these formats.',
  },
];
