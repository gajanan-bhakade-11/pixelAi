import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = 'Original',
  afterLabel = 'Processed',
  checkerboardAfter = false,
  afterFilterStyle = {},
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F1F5F9] select-none">
      <div className="relative aspect-[4/3] w-full">
        {/* After Layer */}
        <div
          className={`absolute inset-0 ${checkerboardAfter ? 'checkerboard-bg' : ''}`}
        >
          <img
            src={afterSrc}
            alt={afterLabel}
            className="h-full w-full object-contain"
            style={afterFilterStyle}
          />
        </div>

        {/* Before Layer (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt={beforeLabel}
            className="h-full w-full object-contain bg-[#F1F5F9]"
          />
        </div>

        {/* Divider Line */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(15,23,42,0.4)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#5B21B6] shadow-md">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-[#111827]/75 px-2.5 py-1 text-xs font-medium text-white">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-[#5B21B6]/90 px-2.5 py-1 text-xs font-medium text-white">
          {afterLabel}
        </span>

        {/* Range Input */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare before and after image"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}
