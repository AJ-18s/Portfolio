"use client";

import React, { useEffect, useState } from "react";
import ProfileSidebar from "@/components/ProfileSidebar";
import BentoGrid from "@/components/BentoGrid";

export default function Home() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <main className="w-full flex flex-col xl:flex-row max-w-[1728px] mx-auto relative items-stretch">
        
        {/* Left Side: fixed profile info */}
        <div className="w-full xl:w-[var(--profile-width)] xl:shrink-0 relative">
          <div className="xl:fixed xl:w-[var(--profile-width)] xl:top-0 xl:bottom-0 xl:overflow-y-auto">
            <ProfileSidebar />
          </div>
        </div>

        {/* Right Side: scrollable bento grid */}
        <div className="flex-1 w-full flex items-start justify-center xl:justify-start xl:pl-4 xl:py-16 xl:pr-16">
          <BentoGrid />
        </div>
      </main>

      {/* Floating Scroll-to-Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="vertical-bounce fixed bottom-8 right-8 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-zinc-950 text-white shadow-xl hover:bg-zinc-800 transition-all cursor-pointer border border-white/10"
          aria-label="Scroll to top"
        >
          <svg
            className="w-5 h-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 256 256"
          >
            <path d="M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" />
          </svg>
        </button>
      )}
    </div>
  );
}
