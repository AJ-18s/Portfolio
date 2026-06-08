"use client";

import React from "react";

interface HeadingCardProps {
  content: string;
  desktopX: number;
  desktopY: number;
  desktopW: number;
  desktopH: number;
  mobileX: number;
  mobileY: number;
  mobileW: number;
  mobileH: number;
}

export default function HeadingCard({
  content,
  desktopX,
  desktopY,
  desktopW,
  desktopH,
  mobileX,
  mobileY,
  mobileW,
  mobileH,
}: HeadingCardProps) {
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
      className="own-grid-placement flex items-center justify-start h-full py-2 select-none"
    >
      <h3 className="font-sans font-bold text-zinc-950 text-xl xl:text-2xl tracking-tight leading-[1.2] ml-2">
        {content}
      </h3>
    </div>
  );
}
