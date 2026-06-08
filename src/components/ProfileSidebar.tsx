"use client";

import React from "react";
import Image from "next/image";

// TODO: Replace with local asset path once provided by user
const AVATAR_SRC = "https://images.own.page/6d24e183-16c5-4de5-a9c7-80695a9312f7/Z3V8aUzy9NMTVFXSBhG47gVfesRbnQRhP8dGDwfgj32N6cGue5B.gif";

export default function ProfileSidebar() {
  return (
    <div className="w-full flex flex-col items-start justify-start px-10 pt-12 pb-7 xl:p-16 xl:fixed xl:w-[var(--profile-width)] max-w-[var(--profile-width)] select-none">
      {/* Avatar Container */}
      <div className="relative overflow-visible shrink-0 w-[120px] h-[120px] min-w-[120px] min-h-[120px] xl:w-[184px] xl:h-[184px] xl:min-w-[184px] xl:min-h-[184px] transition-all duration-500 hover:scale-105">
        <div className="rounded-full overflow-hidden size-full shrink-0 border-2 border-zinc-100 shadow-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={AVATAR_SRC}
            alt="AJ"
            className="object-cover size-full"
            style={{ objectPosition: "50% 50%" }}
            draggable={false}
          />
        </div>
      </div>

      {/* Profile Text Details */}
      <div className="w-full mt-6 xl:mt-8">
        <h1 className="font-sans font-bold text-brand-main text-[32px] xl:text-[44px] leading-[1.2] break-words ml-2 tracking-tight">
          AJ
        </h1>
        <p className="font-sans font-normal text-brand-body text-[0.95rem] xl:text-[1.125rem] leading-[1.5] xl:leading-[1.6] text-left whitespace-pre-wrap break-words mt-4 ml-2 max-w-sm">
          Founder & Technical Architect focused on solving complex problems through scalable backend systems, authentication architecture, and AI-powered platforms.
          {"\n\n"}
          My experience in trading and risk analysis heavily influences how I approach building end-to-end systems and products.
        </p>
      </div>
    </div>
  );
}
