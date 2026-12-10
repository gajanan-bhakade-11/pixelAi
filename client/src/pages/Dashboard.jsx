import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Coins,
  Image as ImageIcon,
  TrendingUp,
  Sparkles,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
  Download,
  Trash2,
  ArrowRight,
  Plus,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import EmptyState from '../components/EmptyState';
import ConfirmationModal from '../components/ConfirmationModal';
import { useAuth } from '../context/AuthContext';
import { TOOLS_CONFIG } from '../utils/mockData';

const ICON_MAP = {
  Sparkles,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
};

export default function Dashboard() {
  const { user, stats, images, deleteImageFromHistory } = useAuth();
  const [deleteTarget, setDeleteTarget] = useState(null);

  const totalCreditsUsed = stats?.creditsUsed ?? 0;

  return (
    <DashboardLayout title="Dashboard">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Stats Row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#4B5563]">Available Credits</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EDE9FE] text-[#5B21B6]">
                <Coins className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span
                className="font-display text-3xl font-bold text-[#111827] tabular-nums"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {user?.credits ?? 0}
              </span>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-1 rounded-lg bg-[#5B21B6] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#6D28D9]"
              >
                <Plus className="h-3.5 w-3.5" />
                Buy Credits
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#4B5563]">Images Processed</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F1F5F9] text-[#4B5563]">
                <ImageIcon className="h-5 w-5" />
              </div>
            </div>
            <p
              className="mt-3 font-display text-3xl font-bold text-[#111827] tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {stats?.imagesProcessed ?? 0}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#4B5563]">Credits Used</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
            <p
              className="mt-3 font-display text-3xl font-bold text-[#111827] tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {totalCreditsUsed}
            </p>
          </div>
        </div>

        {/* Five Image Editing Tool Cards */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#111827]">
              Editing Tools
            </h2>
            <Link
              to="/editor/bg-remove"
              className="text-sm font-semibold text-[#5B21B6] hover:text-[#6D28D9]"
            >
              Open Studio →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TOOLS_CONFIG.map((tool) => {
              const Icon = ICON_MAP[tool.icon] || Sparkles;
              return (
                <Link
                  key={tool.id}
                  to={`/editor/${tool.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-4 transition hover:border-[#5B21B6] hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EDE9FE] text-[#5B21B6]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span
                        className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-semibold text-[#4B5563]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {tool.badge}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-[#111827] group-hover:text-[#5B21B6]">
                      {tool.shortName}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#4B5563]">
                      {tool.description}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-[#5B21B6]">
                    <span>Launch</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recent Image History */}
        <section>
          <h2 className="mb-4 font-display text-lg font-bold text-[#111827]">
            Recent Image History
          </h2>

          {images.length === 0 ? (
            <EmptyState
              title="No processed images yet"
              description="Upload your first image in the studio to see your editing history here."
              action={
                <Link
                  to="/editor/bg-remove"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#5B21B6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6D28D9]"
                >
                  Open Image Editor
                </Link>
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((img) => {
                const imgId = img._id || img.id;
                const imgUrl = img.processedImageUrl || img.processedUrl;
                const imgTitle = img.title || `pixelai-${img.tool || 'edit'}`;
                return (
                  <div
                    key={imgId}
                    className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white"
                  >
                    <div className="aspect-[4/3] bg-[#F1F5F9]">
                      <img
                        src={imgUrl}
                        alt={imgTitle}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#111827]">
                            {imgTitle}
                          </p>
                          <p className="mt-0.5 text-xs text-[#4B5563]">
                            {img.toolLabel || img.tool}
                          </p>
                        </div>
                        <span
                          className="shrink-0 rounded-full bg-[#F5F3FF] px-2 py-0.5 text-[11px] font-semibold text-[#5B21B6]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          -{img.creditsUsed} cr
                        </span>
                      </div>

                      <div className="mt-4 flex items-center gap-2">
                        <a
                          href={imgUrl}
                          download={imgTitle}
                          target="_blank"
                          rel="noreferrer"
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white py-2 text-xs font-semibold text-[#111827] hover:bg-[#F8FAFC]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Download
                        </a>
                        <button
                          onClick={() => setDeleteTarget({ ...img, id: imgId, title: imgTitle })}
                          className="flex items-center justify-center rounded-lg border border-[#E5E7EB] p-2 text-[#DC2626] hover:bg-red-50"
                          aria-label={`Delete ${imgTitle}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      <ConfirmationModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteImageFromHistory(deleteTarget.id);
        }}
        title="Delete Image"
        message={`Are you sure you want to delete "${deleteTarget?.title}" from your history?`}
        confirmText="Delete"
        destructive
      />
    </DashboardLayout>
  );
}
