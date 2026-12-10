import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Sparkles,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
  Download,
  RotateCcw,
  AlertCircle,
  Coins,
  CheckCircle2,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import ImageUploader from '../components/ImageUploader';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { TOOLS_CONFIG } from '../utils/mockData';
import { processImageApi } from '../services/imageApi';

const ICON_MAP = {
  Sparkles,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
};

const RESIZE_PRESETS = [
  { label: 'Instagram Square', w: 1080, h: 1080 },
  { label: 'HD 1080p', w: 1920, h: 1080 },
  { label: 'Story / Reel', w: 1080, h: 1920 },
  { label: 'Thumbnail', w: 1280, h: 720 },
];

export default function Editor() {
  const { tool = 'bg-remove' } = useParams();
  const navigate = useNavigate();
  const { user, refreshUser, refreshStats, addImageToHistory } = useAuth();

  const activeTool =
    TOOLS_CONFIG.find((t) => t.id === tool) || TOOLS_CONFIG[0];

  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [processedUrl, setProcessedUrl] = useState('');
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Tool-specific states
  const [width, setWidth] = useState(1080);
  const [height, setHeight] = useState(1080);
  const [lockAspect, setLockAspect] = useState(true);
  const [quality, setQuality] = useState(75);
  const [targetFormat, setTargetFormat] = useState('webp');
  const [filters, setFilters] = useState({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    grayscale: 0,
    sepia: 0,
    blur: 0,
  });

  useEffect(() => {
    setProcessedUrl('');
    setErrorMsg('');
  }, [tool]);

  const handleFileSelect = (selected) => {
    setFile(selected);
    const url = URL.createObjectURL(selected);
    setPreviewUrl(url);
    setProcessedUrl('');
    setErrorMsg('');
  };

  const handleReset = () => {
    setFile(null);
    setPreviewUrl('');
    setProcessedUrl('');
    setErrorMsg('');
    setFilters({
      brightness: 100,
      contrast: 100,
      saturation: 100,
      grayscale: 0,
      sepia: 0,
      blur: 0,
    });
  };

  const getFilterStyle = () => {
    if (activeTool.id !== 'filter') return {};
    return {
      filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%) blur(${filters.blur}px)`,
    };
  };

  const handleProcess = async () => {
    if (processing) return;
    if (!file) {
      setErrorMsg('Please upload an image first.');
      return;
    }
    if ((user?.credits ?? 0) < activeTool.credits) {
      setErrorMsg(
        `Insufficient credits. This tool requires ${activeTool.credits} credit(s), but you have ${user?.credits ?? 0}.`
      );
      return;
    }

    setErrorMsg('');
    setProcessing(true);

    try {
      const formData = new FormData();
      formData.append('image', file);

      if (activeTool.id === 'resize') {
        formData.append('width', String(width));
        formData.append('height', String(height));
        formData.append('maintainAspect', String(lockAspect));
      } else if (activeTool.id === 'compress') {
        formData.append('quality', String(quality));
      } else if (activeTool.id === 'filter') {
        formData.append('brightness', String(filters.brightness - 100));
        formData.append('contrast', String(filters.contrast - 100));
        formData.append('saturation', String(filters.saturation - 100));
        formData.append('grayscale', String(filters.grayscale > 0));
        formData.append('sepia', String(filters.sepia));
        formData.append('blur', String(filters.blur));
      } else if (activeTool.id === 'convert') {
        formData.append('format', targetFormat);
      }

      const data = await processImageApi(activeTool.id, formData);
      if (data?.success && data.image) {
        setProcessedUrl(data.image.processedImageUrl);
        addImageToHistory(data.image);
        await Promise.all([refreshUser(), refreshStats()]);
        toast.success(
          `${activeTool.shortName} complete! -${activeTool.credits} credit(s)`
        );
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        'Image processing failed. No credits were deducted.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setProcessing(false);
    }
  };

  const originalSizeKB = file ? Math.round(file.size / 1024) : 0;
  const compressedSizeKB = file ? Math.max(12, Math.round(originalSizeKB * (quality / 100))) : 0;
  const compressionPct = file ? Math.max(0, 100 - quality) : 0;

  return (
    <DashboardLayout title="Image Studio">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Tool Switcher Tabs */}
        <div className="flex flex-wrap gap-2 rounded-2xl border border-[#E5E7EB] bg-white p-2">
          {TOOLS_CONFIG.map((t) => {
            const Icon = ICON_MAP[t.icon] || Sparkles;
            const isActive = t.id === activeTool.id;
            return (
              <button
                key={t.id}
                onClick={() => navigate(`/editor/${t.id}`)}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'bg-[#5B21B6] text-white shadow-sm'
                    : 'text-[#4B5563] hover:bg-[#F1F5F9] hover:text-[#111827]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.shortName}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[#F1F5F9] text-[#4B5563]'
                  }`}
                >
                  {t.credits}cr
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Studio Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Canvas / Upload / Preview */}
          <div className="space-y-4 lg:col-span-8">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
              {!previewUrl ? (
                <ImageUploader onFileSelect={handleFileSelect} />
              ) : processing ? (
                <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F8FAFC]">
                  <LoadingSpinner
                    size="lg"
                    label={`Applying ${activeTool.shortName}...`}
                  />
                </div>
              ) : processedUrl ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-[#047857]">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4" />
                      Simulated preview ready. Actual AI/Cloudinary processing connects in Phase 3.
                    </span>
                  </div>
                  <BeforeAfterSlider
                    beforeSrc={previewUrl}
                    afterSrc={processedUrl}
                    checkerboardAfter={activeTool.id === 'bg-remove'}
                    afterFilterStyle={getFilterStyle()}
                  />
                </div>
              ) : (
                <div className="relative overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F1F5F9]">
                  <img
                    src={previewUrl}
                    alt="Uploaded preview"
                    className="mx-auto max-h-[460px] w-full object-contain"
                    style={getFilterStyle()}
                  />
                </div>
              )}

              {errorMsg && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-[#DC2626]">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                  {(user?.credits ?? 0) < activeTool.credits && (
                    <Link
                      to="/pricing"
                      className="rounded-lg bg-[#5B21B6] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#6D28D9]"
                    >
                      Buy Credits
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Controls Panel */}
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
                <div>
                  <h2 className="font-display text-base font-bold text-[#111827]">
                    {activeTool.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#4B5563]">
                    {activeTool.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-5">
                {/* 1. AI Background Remover */}
                {activeTool.id === 'bg-remove' && (
                  <div className="rounded-xl border border-[#DDD6FE] bg-[#F5F3FF] p-3.5 text-xs text-[#4C1D95]">
                    AI Background Removal isolates the main subject and outputs a
                    transparent PNG. Costs <strong>2 credits</strong> per image.
                  </div>
                )}

                {/* 2. Image Resizer */}
                {activeTool.id === 'resize' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-[#4B5563]">
                          Width (px)
                        </label>
                        <input
                          type="number"
                          min={16}
                          max={4096}
                          value={width}
                          onChange={(e) => setWidth(Number(e.target.value))}
                          className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm tabular-nums focus:border-[#5B21B6] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#4B5563]">
                          Height (px)
                        </label>
                        <input
                          type="number"
                          min={16}
                          max={4096}
                          value={height}
                          onChange={(e) => setHeight(Number(e.target.value))}
                          className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm tabular-nums focus:border-[#5B21B6] focus:outline-none"
                        />
                      </div>
                    </div>

                    <label className="flex items-center gap-2 text-xs font-medium text-[#111827]">
                      <input
                        type="checkbox"
                        checked={lockAspect}
                        onChange={(e) => setLockAspect(e.target.checked)}
                        className="h-4 w-4 rounded border-[#E5E7EB] text-[#5B21B6]"
                      />
                      Maintain aspect ratio
                    </label>

                    <div>
                      <p className="mb-2 text-xs font-medium text-[#4B5563]">
                        Presets
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {RESIZE_PRESETS.map((p) => (
                          <button
                            key={p.label}
                            type="button"
                            onClick={() => {
                              setWidth(p.w);
                              setHeight(p.h);
                            }}
                            className="rounded-lg border border-[#E5E7EB] px-2.5 py-1.5 text-left text-xs hover:border-[#5B21B6] hover:bg-[#F5F3FF]"
                          >
                            <span className="block font-semibold text-[#111827]">
                              {p.label}
                            </span>
                            <span className="text-[11px] text-[#4B5563] tabular-nums">
                              {p.w} × {p.h}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Image Compressor */}
                {activeTool.id === 'compress' && (
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-[#4B5563]">Quality</span>
                        <span className="font-mono font-semibold text-[#5B21B6]">
                          {quality}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={quality}
                        onChange={(e) => setQuality(Number(e.target.value))}
                        className="mt-2 w-full accent-[#5B21B6]"
                      />
                    </div>
                    {file && (
                      <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3 text-center">
                        <div>
                          <p className="text-[11px] text-[#4B5563]">Original</p>
                          <p className="font-mono text-xs font-semibold text-[#111827]">
                            {originalSizeKB} KB
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] text-[#4B5563]">Estimated</p>
                          <p className="font-mono text-xs font-semibold text-[#047857]">
                            {compressedSizeKB} KB
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] text-[#4B5563]">Saved</p>
                          <p className="font-mono text-xs font-semibold text-[#5B21B6]">
                            ~{compressionPct}%
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 4. Image Filters */}
                {activeTool.id === 'filter' && (
                  <div className="space-y-3">
                    {[
                      { key: 'brightness', label: 'Brightness', min: 50, max: 150, unit: '%' },
                      { key: 'contrast', label: 'Contrast', min: 50, max: 150, unit: '%' },
                      { key: 'saturation', label: 'Saturation', min: 0, max: 200, unit: '%' },
                      { key: 'grayscale', label: 'Grayscale', min: 0, max: 100, unit: '%' },
                      { key: 'sepia', label: 'Sepia', min: 0, max: 100, unit: '%' },
                      { key: 'blur', label: 'Blur', min: 0, max: 10, unit: 'px' },
                    ].map((f) => (
                      <div key={f.key}>
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-[#4B5563]">{f.label}</span>
                          <span className="font-mono text-[#111827]">
                            {filters[f.key]}
                            {f.unit}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={f.min}
                          max={f.max}
                          value={filters[f.key]}
                          onChange={(e) =>
                            setFilters((prev) => ({
                              ...prev,
                              [f.key]: Number(e.target.value),
                            }))
                          }
                          className="mt-1 w-full accent-[#5B21B6]"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* 5. Format Converter */}
                {activeTool.id === 'convert' && (
                  <div className="space-y-3">
                    {file && (
                      <p className="text-xs text-[#4B5563]">
                        Current format:{' '}
                        <span className="font-mono font-semibold uppercase text-[#111827]">
                          {file.type.split('/')[1]}
                        </span>
                      </p>
                    )}
                    <div className="grid grid-cols-3 gap-2">
                      {['jpg', 'png', 'webp'].map((fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setTargetFormat(fmt)}
                          className={`rounded-xl border py-2.5 font-mono text-xs font-semibold uppercase transition ${
                            targetFormat === fmt
                              ? 'border-[#5B21B6] bg-[#EDE9FE] text-[#4C1D95]'
                              : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:bg-[#F8FAFC]'
                          }`}
                        >
                          {fmt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Credit Cost & Action Buttons */}
                <div className="border-t border-[#E5E7EB] pt-4">
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="text-[#4B5563]">Operation Cost</span>
                    <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#5B21B6]">
                      <Coins className="h-3.5 w-3.5" />
                      {activeTool.credits} Credit{activeTool.credits > 1 ? 's' : ''}
                    </span>
                  </div>

                  <button
                    onClick={handleProcess}
                    disabled={!file || processing}
                    className="w-full rounded-xl bg-[#5B21B6] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {processing
                      ? 'Processing...'
                      : activeTool.id === 'bg-remove'
                      ? 'Remove Background'
                      : activeTool.id === 'resize'
                      ? 'Resize Image'
                      : activeTool.id === 'compress'
                      ? 'Compress Image'
                      : activeTool.id === 'filter'
                      ? 'Apply Filters'
                      : 'Convert Format'}
                  </button>

                  {processedUrl && (
                    <a
                      href={processedUrl}
                      download={file?.name || 'pixelai-edited.png'}
                      className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#F8FAFC]"
                    >
                      <Download className="h-4 w-4" />
                      Download Result
                    </a>
                  )}

                  {file && (
                    <button
                      onClick={handleReset}
                      className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium text-[#4B5563] hover:bg-[#F1F5F9] hover:text-[#111827]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset & Upload Another
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
