"use client";

import React, { useEffect, useState } from "react";

interface Goal {
  id: string;
  type: "metric" | "boolean";
  title: string;
  target?: number;
  current?: number;
  done?: boolean;
}

interface GoalsCardProps {
  desktopX: number;
  desktopY: number;
  desktopW: number;
  desktopH: number;
  mobileX: number;
  mobileY: number;
  mobileW: number;
  mobileH: number;
}

const deadlineDate = new Date("2027-01-01T00:00:00.000Z");

const initialGoals: Goal[] = [
  { id: "g-coyh87", type: "metric", title: "TalkBetter for 10 Colleges", target: 10, current: 0 },
  { id: "g-ziz70w", type: "metric", title: "1000 Users for JobHunter", target: 10000, current: 0 },
  { id: "g-uehxs7", type: "boolean", title: "Hustle Ecosystem Expansion", done: false },
  { id: "g-qq4z21", type: "boolean", title: "VSRN Fund Raising", done: false },
  { id: "g-lyeah3", type: "boolean", title: "Mail Bridge: 2000+ Github stars", done: false },
];

export default function GoalsCard({
  desktopX,
  desktopY,
  desktopW,
  desktopH,
  mobileX,
  mobileY,
  mobileW,
  mobileH,
}: GoalsCardProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    function calculateTime() {
      const difference = +deadlineDate - +new Date();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    }

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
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
      className="own-grid-placement tile-style-inner p-6 flex flex-col justify-between overflow-hidden bg-white border border-black/[0.05] select-none"
    >
      {/* Card Header & Countdown */}
      <div className="flex flex-row justify-between items-baseline mb-4">
        <h2 className="font-sans font-bold text-zinc-900 text-lg xl:text-xl">
          Goals of 2026
        </h2>
        <div className="font-sans font-medium text-xs text-zinc-500 tabular-nums">
          {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s left
        </div>
      </div>

      {/* Goals List */}
      <div className="flex flex-col gap-3.5 flex-1 justify-center">
        {initialGoals.map((goal) => {
          if (goal.type === "metric") {
            const pct = Math.min(
              100,
              Math.max(0, ((goal.current || 0) / (goal.target || 1)) * 100)
            );
            return (
              <div key={goal.id} className="flex flex-col gap-1 w-full">
                <div className="flex flex-row justify-between items-center text-xs font-sans">
                  <span className="font-medium text-zinc-700">{goal.title}</span>
                  <span className="text-zinc-500 font-semibold tabular-nums">
                    {goal.current} / {goal.target}
                  </span>
                </div>
                <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden relative">
                  <div
                    className="h-full bg-black rounded-full transition-all duration-1000"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          } else {
            return (
              <div key={goal.id} className="flex flex-row items-center gap-2.5 text-xs font-sans">
                {goal.done ? (
                  <span className="w-4 h-4 rounded-full bg-black flex items-center justify-center text-white text-[9px] shrink-0 font-bold">
                    ✓
                  </span>
                ) : (
                  <span className="w-4 h-4 rounded-full border-2 border-zinc-300 flex items-center justify-center shrink-0" />
                )}
                <span className={`font-medium ${goal.done ? "text-zinc-400 line-through" : "text-zinc-700"}`}>
                  {goal.title}
                </span>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
}
