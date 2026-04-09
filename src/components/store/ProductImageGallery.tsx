"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductImageGalleryProps {
  images: string[];
  name: string;
}

export default function ProductImageGallery({ images, name }: ProductImageGalleryProps) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const hasImages = images.length > 0;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div
        className="relative w-full aspect-[3/4] overflow-hidden bg-ink-surface"
        style={{ cursor: zoomed ? "zoom-out" : "zoom-in" }}
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        onMouseMove={handleMouseMove}
      >
        {hasImages ? (
          <Image
            key={active}
            src={images[active]}
            alt={`${name} — view ${active + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
            style={{
              objectFit: "cover",
              transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
              transform: zoomed ? "scale(1.65)" : "scale(1)",
              transition: zoomed ? "transform 0.1s ease" : "transform 0.5s ease",
            }}
            priority
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-ink-border">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.75">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21,15 16,10 5,21" />
            </svg>
          </div>
        )}

        {hasImages && images.length > 1 && (
          <div className="absolute bottom-4 right-4 font-mono text-[0.6rem] tracking-[0.15em] text-cream-muted bg-ink/70 px-2 py-1">
            {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {hasImages && images.length > 1 && (
        <div className="flex gap-2">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative w-20 aspect-[3/4] shrink-0 overflow-hidden bg-ink-surface border-0 p-0 cursor-pointer transition-[outline-color] duration-200 outline-offset-2 ${active === i ? "outline outline-1 outline-gold" : "outline outline-1 outline-transparent"}`}
            >
              <Image
                src={src}
                alt={`${name} thumbnail ${i + 1}`}
                fill
                sizes="80px"
                className={`object-cover transition-opacity duration-200 ${active === i ? "opacity-100" : "opacity-50"}`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
