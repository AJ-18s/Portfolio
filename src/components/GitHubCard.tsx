"use client";

import React, { useEffect, useState } from "react";
import { ActivityCalendar, ThemeInput } from "react-activity-calendar";

interface GitHubCardProps {
  desktopX: number;
  desktopY: number;
  desktopW: number;
  desktopH: number;
  mobileX: number;
  mobileY: number;
  mobileW: number;
  mobileH: number;
}

interface ActivityDay {
  date: string;
  count: number;
  level: number;
}

// Custom theme for the contribution graph colors
const calendarTheme: ThemeInput = {
  light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
};

export default function GitHubCard({
  desktopX,
  desktopY,
  desktopW,
  desktopH,
  mobileX,
  mobileY,
  mobileW,
  mobileH,
}: GitHubCardProps) {
  const [data, setData] = useState<ActivityDay[]>([]);
  const [loading, setLoading] = useState(true);

  // Generate robust fallback mock data for the past 365 days
  const generateMockData = (): ActivityDay[] => {
    const result: ActivityDay[] = [];
    const today = new Date();
    for (let i = 365; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateString = date.toISOString().split("T")[0];

      // Generate realistic patterns (e.g. more activity on weekdays, random commit count)
      const dayOfWeek = date.getDay(); // 0 is Sunday, 6 is Saturday
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      let level = 0;

      const rand = Math.random();
      if (isWeekend) {
        if (rand > 0.85) level = 1;
      } else {
        if (rand > 0.85) level = 4;
        else if (rand > 0.65) level = 3;
        else if (rand > 0.45) level = 2;
        else if (rand > 0.25) level = 1;
      }

      result.push({
        date: dateString,
        count: level * 2 + (level > 0 ? Math.floor(Math.random() * 2) : 0),
        level: level,
      });
    }
    return result;
  };

  useEffect(() => {
    async function fetchContributions() {
      try {
        setLoading(true);
        // Simplistic method: try to fetch from deno public contributions API
        const response = await fetch("https://github-contributions-api.deno.dev/AJ-18s.json");
        if (!response.ok) throw new Error("API failed");
        const json = await response.json();

        // Transform the api response into the format needed by react-activity-calendar
        if (json.contributions && Array.isArray(json.contributions)) {
          // Contributions are a 2D array, let's flatten and map
          const flattened = json.contributions.flat().map((c: { date: string; count: number; color: string }) => {
            let level = 0;
            // Map colors to levels
            if (c.count > 10) level = 4;
            else if (c.count > 5) level = 3;
            else if (c.count > 2) level = 2;
            else if (c.count > 0) level = 1;

            return {
              date: c.date,
              count: c.count,
              level: level,
            };
          });
          setData(flattened);
        } else {
          throw new Error("Invalid format");
        }
      } catch (err) {
        console.warn("GitHub API error, using mock fallback contributions graph:", err);
        setData(generateMockData());
      } finally {
        setLoading(false);
      }
    }

    fetchContributions();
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
      className="own-grid-placement tile-style-inner overflow-hidden select-none"
    >
      <a
        href="https://github.com/AJ-18s"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full h-full flex flex-row items-center p-6 relative group overflow-hidden bg-white border border-black/[0.05]"
      >
        {/* Shadow overlays and GitHub branding items */}
        <div className="absolute top-4 left-4 z-20 text-white bg-black/90 hover:bg-black rounded-full w-10 h-10 flex items-center justify-center shadow-lg transition-all backdrop-blur-md">
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
        </div>

        <div className="absolute bottom-4 left-4 z-20 bg-white border border-black/[0.08] text-zinc-800 text-[13px] font-semibold px-4 py-1.5 rounded-full shadow-md font-sans">
          AJ-18s
        </div>

        {/* Shading gradients to make name/logo readable */}
        <div className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Contribution Calendar Scrollable Wrapper */}
        <div
          className="w-full h-full flex items-center overflow-x-auto overflow-y-hidden pr-2 scrollbar-none"
          style={{ direction: "rtl" }}
        >
          <div className="flex shrink-0 pr-28 pl-4 select-none pointer-events-none" style={{ direction: "ltr" }}>
            {loading ? (
              <div className="flex gap-1 items-end h-[68px]">
                {Array.from({ length: 45 }).map((_, i) => (
                  <div key={i} className="w-[10px] bg-zinc-100 rounded-[2px]" style={{ height: `${20 + ((i * 17) % 40)}px` }} />
                ))}
              </div>
            ) : (
              <ActivityCalendar
                data={data}
                theme={calendarTheme}
                showColorLegend={false}
                showTotalCount={false}
                showMonthLabels={false}
                labels={{ weekdays: ["", "", "", "", "", "", ""] }}
                blockMargin={2}
                blockSize={10}
                blockRadius={2}
              />
            )}
          </div>
        </div>
      </a>
    </div>
  );
}
