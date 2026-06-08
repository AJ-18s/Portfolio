"use client";

import React from "react";

interface LinkCardProps {
  url: string;
  title: string;
  favicon?: string;
  appleIcon?: string;
  desktopX: number;
  desktopY: number;
  desktopW: number;
  desktopH: number;
  mobileX: number;
  mobileY: number;
  mobileW: number;
  mobileH: number;
}

export default function LinkCard({
  url,
  title,
  favicon,
  appleIcon,
  desktopX,
  desktopY,
  desktopW,
  desktopH,
  mobileX,
  mobileY,
  mobileW,
  mobileH,
}: LinkCardProps) {
  // Use apple icon or favicon or fallback to domain letter
  const iconSrc = appleIcon || favicon;
  
  // Extract domain name for the subtitle
  const getDomain = (linkUrl: string) => {
    try {
      const parsed = new URL(linkUrl);
      return parsed.hostname.replace("www.", "");
    } catch {
      return "";
    }
  };
  
  const domain = getDomain(url);
  const isSquare = desktopH === 2;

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
      className="own-grid-placement tile-style-inner overflow-hidden"
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full h-full flex bg-white border border-black/[0.05] p-5 select-none ${
          isSquare ? "flex-col justify-between items-start" : "flex-row items-center"
        }`}
      >
        {/* Icon wrapper */}
        <div
          className={`rounded-[10px] bg-white flex items-center justify-center shrink-0 border border-black/[0.06] ${
            isSquare ? "w-10 h-10" : "w-7 h-7 mr-3.5"
          }`}
          style={{ boxShadow: "0 1px 2px rgba(0,0,0,.04)" }}
        >
          {iconSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={iconSrc}
              alt={title}
              className="w-full h-full p-1.5 object-contain"
              draggable={false}
            />
          ) : (
            <span className="font-sans font-bold text-xs uppercase text-zinc-500">
              {title.charAt(0)}
            </span>
          )}
        </div>

        {/* Text Section */}
        <div className={`flex flex-col min-w-0 ${isSquare ? "w-full" : "flex-1 justify-center"}`}>
          <div className="font-sans font-semibold text-zinc-900 text-sm break-words whitespace-pre-wrap leading-tight line-clamp-2">
            {title}
          </div>
          {domain && (
            <div className="font-sans font-normal text-zinc-400 text-xs mt-0.5 break-all line-clamp-1">
              {domain}
            </div>
          )}
        </div>
      </a>
    </div>
  );
}
