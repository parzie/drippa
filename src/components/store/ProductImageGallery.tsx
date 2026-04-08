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
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      {/* Main image */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "3/4",
          overflow: "hidden",
          background: "#141414",
          cursor: zoomed ? "zoom-out" : "zoom-in",
        }}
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
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#2A2A2A",
            }}
          >
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.75">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21,15 16,10 5,21" />
            </svg>
          </div>
        )}

        {/* Image counter */}
        {hasImages && images.length > 1 && (
          <div
            style={{
              position: "absolute",
              bottom: "1rem",
              right: "1rem",
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.6rem",
              letterSpacing: "0.15em",
              color: "#A89F92",
              background: "rgba(12,12,12,0.7)",
              padding: "0.25rem 0.5rem",
            }}
          >
            {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {hasImages && images.length > 1 && (
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                position: "relative",
                width: "80px",
                aspectRatio: "3/4",
                flexShrink: 0,
                overflow: "hidden",
                background: "#141414",
                border: "none",
                padding: 0,
                cursor: "pointer",
                outline: active === i ? "1px solid #C9983A" : "1px solid transparent",
                outlineOffset: "2px",
                transition: "outline-color 0.2s ease",
              }}
            >
              <Image
                src={src}
                alt={`${name} thumbnail ${i + 1}`}
                fill
                sizes="80px"
                style={{
                  objectFit: "cover",
                  opacity: active === i ? 1 : 0.5,
                  transition: "opacity 0.2s ease",
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
