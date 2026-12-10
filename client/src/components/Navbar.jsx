import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import CreditBadge from './CreditBadge';
import UserDropdown from './UserDropdown';

export default function Navbar() {
  const { isAuthenticated, user, setAuthModalOpen } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5B21B6] text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-[#111827]">
            PixelAI
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#4B5563] md:flex">
          <a href="/#tools" className="hover:text-[#111827]">
            Tools
          </a>
          <a href="/#how-it-works" className="hover:text-[#111827]">
            How it Works
          </a>
          <Link to="/pricing" className="hover:text-[#111827]">
            Pricing
          </Link>
          <a href="/#faq" className="hover:text-[#111827]">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <CreditBadge credits={user.credits} />
              <Link
                to="/dashboard"
                className="hidden rounded-lg bg-[#5B21B6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6D28D9] sm:inline-flex"
              >
                Dashboard
              </Link>
              <UserDropdown />
            </>
          ) : (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="rounded-lg bg-[#5B21B6] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#6D28D9]"
            >
              Continue with Google
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
