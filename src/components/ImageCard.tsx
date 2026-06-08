"use client";

import React from "react";

interface ImageCardProps {
  src: string;
  url?: string;
  caption?: string;
  stretch?: boolean;
  desktopX: number;
  desktopY: number;
  desktopW: number;
  desktopH: number;
  mobileX: number;
  mobileY: number;
  mobileW: number;
  mobileH: number;
}

export default function ImageCard({
  src,
  url,
  caption,
  stretch = true,
  desktopX,
  desktopY,
  desktopW,
  desktopH,
  mobileX,
  mobileY,
  mobileW,
  mobileH,
}: ImageCardProps) {
  // TODO: Replace with local assets once provided by user
  const imageSrc = src;

  const CardWrapper = ({ children }: { children: React.ReactNode }) => {
    if (url) {
      return (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-full block relative group"
        >
          {children}
        </a>
      );
    }
    return <div className="w-full h-full relative group">{children}</div>;
  };

  return (
    <div
      style={{
        "--desktop-x": desktopX,
        "--desktop-y": desktopY,
        "--desktop-w": desktopW,
        "--desktop-h": desktopH,
        "--mobile-x": mobileX,
        "--mobile-y": mobileY,
        "--mobile-w": mobileW,
        "--mobile-h": mobileH,
      } as React.CSSProperties}
      className="own-grid-placement tile-style-inner overflow-hidden border border-black/[0.05]"
    >
      <CardWrapper>
        {/* Main Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt={caption || "Portfolio media"}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 select-none ${
            stretch ? "" : "object-contain p-4"
          }`}
          draggable={false}
        />

        {/* Hover dark overlay */}
        {url && (
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        )}

        {/* Caption Tag (if present) */}
        {caption && (
          <div className="absolute bottom-3 left-3 z-20 bg-white/95 backdrop-blur-sm border border-black/[0.06] shadow-sm rounded-lg px-3.5 py-1.5 font-sans font-medium text-xs text-zinc-800">
            {caption}
          </div>
        )}
      </CardWrapper>
    </div>
  );
}
