import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, LayoutDashboard, CreditCard, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function UserDropdown() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white py-1 pl-1.5 pr-3 text-sm font-medium text-[#111827] hover:bg-[#F8FAFC]"
      >
        <img
          src={user.avatar}
          alt={user.name}
          className="h-7 w-7 rounded-full object-cover"
        />
        <span className="hidden max-w-[120px] truncate sm:inline">{user.name}</span>
        <ChevronDown className="h-4 w-4 text-[#4B5563]" />
      </button>

      {open && (
        <div className="absolute right-0 z-40 mt-2 w-56 rounded-xl border border-[#E5E7EB] bg-white p-1.5 shadow-lg">
          <div className="border-b border-[#E5E7EB] px-3 py-2">
            <p className="truncate text-sm font-semibold text-[#111827]">{user.name}</p>
            <p className="truncate text-xs text-[#4B5563]">{user.email}</p>
          </div>
          <Link
            to="/dashboard"
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#111827] hover:bg-[#F1F5F9]"
          >
            <LayoutDashboard className="h-4 w-4 text-[#4B5563]" />
            Dashboard
          </Link>
          <Link
            to="/pricing"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#111827] hover:bg-[#F1F5F9]"
          >
            <CreditCard className="h-4 w-4 text-[#4B5563]" />
            Buy Credits
          </Link>
          <button
            onClick={() => {
              setOpen(false);
              logout();
              navigate('/');
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#DC2626] hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
