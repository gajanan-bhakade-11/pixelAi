import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Sparkles,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
  CreditCard,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/editor/bg-remove', label: 'Background Remover', icon: Sparkles },
  { to: '/editor/resize', label: 'Image Resizer', icon: Maximize2 },
  { to: '/editor/compress', label: 'Image Compressor', icon: Minimize2 },
  { to: '/editor/filter', label: 'Image Filters', icon: Sliders },
  { to: '/editor/convert', label: 'Format Converter', icon: RefreshCw },
  { to: '/pricing', label: 'Buy Credits', icon: CreditCard },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const content = (
    <div className="flex h-full flex-col justify-between border-r border-[#E5E7EB] bg-white px-3 py-5">
      <div>
        <div className="mb-6 flex items-center justify-between px-3">
          <Link to="/" className="flex items-center gap-2.5" onClick={onClose}>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5B21B6] text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="font-display text-lg font-bold text-[#111827]">
              PixelAI
            </span>
          </Link>
          {mobileOpen && (
            <button
              onClick={onClose}
              className="rounded-lg p-1 text-[#4B5563] hover:bg-[#F1F5F9] lg:hidden"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <nav className="space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#EDE9FE] text-[#4C1D95]'
                    : 'text-[#4B5563] hover:bg-[#F1F5F9] hover:text-[#111827]'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3.5">
        <p className="text-xs font-semibold text-[#111827]">Need more credits?</p>
        <p className="mt-1 text-xs text-[#4B5563]">
          Top up starting at ₹99 for 50 credits.
        </p>
        <Link
          to="/pricing"
          onClick={onClose}
          className="mt-3 block w-full rounded-lg bg-[#5B21B6] py-2 text-center text-xs font-semibold text-white hover:bg-[#6D28D9]"
        >
          View Packages
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{content}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#0F172A]/40"
            onClick={onClose}
          />
          <aside className="relative z-10 w-64 max-w-[80vw]">{content}</aside>
        </div>
      )}
    </>
  );
}
