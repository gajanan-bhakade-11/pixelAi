import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ label = 'Processing...', size = 'md' }) {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-10 w-10',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-2.5 text-[#4B5563]">
      <Loader2 className={`${sizes[size]} animate-spin text-[#5B21B6]`} />
      {label && <p className="text-sm font-medium">{label}</p>}
    </div>
  );
}
