import React from 'react';
import { Coins } from 'lucide-react';

export default function CreditBadge({ credits = 0, className = '' }) {
  const isLow = credits <= 2;
  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tabular-nums ${
        isLow
          ? 'border-amber-200 bg-amber-50 text-amber-800'
          : 'border-[#DDD6FE] bg-[#F5F3FF] text-[#5B21B6]'
      } ${className}`}
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      <Coins className="h-3.5 w-3.5" />
      <span>{credits} Credits</span>
    </div>
  );
}
