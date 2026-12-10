import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#5B21B6] text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="font-display text-base font-bold text-[#111827]">PixelAI</span>
          <span className="text-xs text-[#4B5563]">· Precision AI Image Studio</span>
        </div>

        <div className="flex items-center gap-6 text-sm text-[#4B5563]">
          <a href="/#tools" className="hover:text-[#111827]">
            Tools
          </a>
          <Link to="/pricing" className="hover:text-[#111827]">
            Pricing
          </Link>
          <a href="/#faq" className="hover:text-[#111827]">
            FAQ
          </a>
        </div>

        <p className="text-xs text-[#4B5563]">
          © {new Date().getFullYear()} PixelAI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
