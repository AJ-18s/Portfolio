"use client";

import React, { useEffect, useState } from "react";

// TODO: Replace with local assets once provided by the user
const CHESS_ICON = "https://www.chess.com/bundles/web/favicons/apple-touch-icon.7aaa2d1f.png";

interface ChessCardProps {
  desktopX: number;
  desktopY: number;
  desktopW: number;
  desktopH: number;
  mobileX: number;
  mobileY: number;
  mobileW: number;
  mobileH: number;
}

interface ChessStats {
  rapid?: number;
  blitz?: number;
  daily?: number;
}

export default function ChessCard({
  desktopX,
  desktopY,
  desktopW,
  desktopH,
  mobileX,
  mobileY,
  mobileW,
  mobileH,
}: ChessCardProps) {
  const [stats, setStats] = useState<ChessStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchChessStats() {
      try {
        setLoading(true);
        // Fetch player stats from Chess.com's public api
        const response = await fetch("https://api.chess.com/pub/player/aj18s/stats");
        if (!response.ok) throw new Error("Chess.com API failed");
        const json = await response.json();
        
        setStats({
          rapid: json.chess_rapid?.last?.rating || undefined,
          blitz: json.chess_blitz?.last?.rating || undefined,
          daily: json.chess_daily?.last?.rating || undefined,
        });
      } catch (err) {
        console.warn("Chess.com stats fetch failed, using fallback:", err);
        // Fallback placeholder ratings
        setStats({
          rapid: 1420,
          blitz: 1350,
          daily: 1510,
        });
      } finally {
        setLoading(false);
      }
    }

    fetchChessStats();
  }, []);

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
      className="own-grid-placement tile-style-inner overflow-hidden select-none border border-black/[0.05]"
    >
      <a
        href="https://www.chess.com/member/aj18s"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full h-full flex flex-row items-center justify-between p-6 bg-white hover:bg-zinc-50/50 transition-colors"
      >
        {/* Left Side: Branding */}
        <div className="flex flex-row items-center gap-4">
          <div
            className="w-12 h-12 rounded-[12px] bg-[#312e2b] flex items-center justify-center shrink-0 border border-black/[0.08]"
            style={{ boxShadow: "0 2px 4px rgba(0,0,0,.08)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={CHESS_ICON}
              alt="Chess.com"
              className="w-8 h-8 object-contain"
              draggable={false}
            />
          </div>

          <div className="flex flex-col">
            <span className="font-sans font-bold text-zinc-900 text-sm xl:text-base leading-none">
              AJ18s - Chess Profile
            </span>
            <span className="font-sans font-normal text-zinc-400 text-xs mt-1">
              chess.com/member/aj18s
            </span>
          </div>
        </div>

        {/* Right Side: dynamic stats */}
        <div className="flex flex-row gap-4 xl:gap-6 items-center">
          {loading ? (
            <div className="flex gap-2">
              <div className="w-12 h-8 bg-zinc-100 rounded-md animate-pulse" />
              <div className="w-12 h-8 bg-zinc-100 rounded-md animate-pulse" />
            </div>
          ) : (
            <>
              {stats?.rapid && (
                <div className="flex flex-col items-center">
                  <span className="font-sans text-[10px] uppercase font-bold text-zinc-400 tracking-wider">
                    Rapid
                  </span>
                  <span className="font-sans font-bold text-zinc-800 text-sm xl:text-base tabular-nums">
                    {stats.rapid}
                  </span>
                </div>
              )}
              {stats?.blitz && (
                <div className="flex flex-col items-center">
                  <span className="font-sans text-[10px] uppercase font-bold text-zinc-400 tracking-wider">
                    Blitz
                  </span>
                  <span className="font-sans font-bold text-zinc-800 text-sm xl:text-base tabular-nums">
                    {stats.blitz}
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </a>
    </div>
  );
}
