import React from 'react';
import { ImageOff } from 'lucide-react';

export default function EmptyState({
  icon: Icon = ImageOff,
  title = 'No items yet',
  description = 'Get started by uploading an image in the studio.',
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E5E7EB] bg-white px-6 py-12 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F1F5F9] text-[#4B5563]">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold text-[#111827]">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-[#4B5563]">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
