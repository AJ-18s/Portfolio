"use client";

import React from "react";

// TODO: Replace with local assets once provided by the user
const INSTAGRAM_ICON = "https://own.page/platform-icons/instagram.svg";
const PREVIEW_IMAGE = "https://images.own.page/6d24e183-16c5-4de5-a9c7-80695a9312f7/Z3V8aUzsQXrexFgHTXwg2VKxvjBpcrQ2Mvkit8J68hqiLsMhm28.jpg";

interface InstagramCardProps {
  desktopX: number;
  desktopY: number;
  desktopW: number;
  desktopH: number;
  mobileX: number;
  mobileY: number;
  mobileW: number;
  mobileH: number;
}

export default function InstagramCard({
  desktopX,
  desktopY,
  desktopW,
  desktopH,
  mobileX,
  mobileY,
  mobileW,
  mobileH,
}: InstagramCardProps) {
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
      className="own-grid-placement tile-style-inner overflow-hidden select-none"
    >
      <a
        href="https://instagram.com/aj.18.s"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full h-full flex flex-row items-stretch p-6 xs:p-5"
      >
        {/* Background icon pattern for branding */}
        <div
          className="absolute inset-0 pointer-events-none transform-gpu opacity-5 bg-repeat bg-center"
          style={{
            backgroundImage: `url(${INSTAGRAM_ICON})`,
            backgroundSize: "80px",
          }}
        />

        {/* Content Section (Left) */}
        <div className="flex flex-col flex-1 z-10 justify-between items-start">
          <div className="flex flex-col gap-3">
            {/* Instagram logo box */}
            <div
              className="rounded-[10px] w-10 h-10 xs:w-9 xs:h-9 flex items-center justify-center relative overflow-hidden bg-white shrink-0"
              style={{ boxShadow: "0 1px 2px rgba(0,0,0,.1)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={INSTAGRAM_ICON}
                alt="Instagram Logo"
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute inset-0 rounded-[inherit]" style={{ boxShadow: "inset 0 0 0 1px rgba(0,0,0,.06)" }} />
            </div>

            <div className="flex flex-col mt-1">
              <span className="font-sans font-semibold text-brand-secondary text-sm xs:text-xs">
                AJ
              </span>
              <span className="font-sans font-normal text-brand-body text-[11px] opacity-60">
                instagram.com
              </span>
            </div>
          </div>

          <div className="font-sans font-medium text-xs bg-[#3797F0] text-white px-3 py-[6px] rounded-lg shadow-sm hover:bg-[#2e82cf] transition-all">
            Follow 46
          </div>
        </div>

        {/* Media Thumbnail Section (Right) */}
        <div className="relative shrink-0 aspect-square ml-4 xl:ml-6 w-[100px] h-[100px] xl:w-[120px] xl:h-[120px] bg-zinc-50 rounded-xl overflow-hidden self-center border border-black/[0.05]">
          <div className="absolute inset-0 grid grid-cols-2 gap-1.5 p-1.5">
            <div className="relative rounded-[6px] overflow-hidden bg-zinc-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PREVIEW_IMAGE}
                alt="AJ Instagram Preview"
                className="absolute inset-0 w-full h-full object-cover"
                draggable={false}
              />
            </div>
            <div className="relative rounded-[6px] overflow-hidden bg-zinc-100/80" />
            <div className="relative rounded-[6px] overflow-hidden bg-zinc-100/80" />
            <div className="relative rounded-[6px] overflow-hidden bg-zinc-100/80" />
          </div>
        </div>
      </a>
    </div>
  );
}
