"use client";

import { useState } from "react";
import Image from "next/image";
import { BRAINDUMP_DATA, BRAINDUMP_YEARS, type BraindumpItem } from "@/lib/braindump-data";
import { FadeIn } from "./FadeIn";
import { LazyVideo } from "./LazyVideo";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function formatDate(date: string) {
  const [year, month] = date.split("-");
  return `${MONTHS[Number(month) - 1] ?? ""} ${year}`;
}

function Item({ type, src, width, height, label, date }: BraindumpItem) {
  return (
    <div className="group break-inside-avoid">
      {type === "video" ? (
        <LazyVideo src={src} width={width} height={height} className="block w-full h-auto" />
      ) : (
        <Image src={src} alt={label ?? ""} width={width} height={height} sizes="(max-width: 768px) 100vw, 16rem" className="block w-full h-auto" />
      )}
      {/* always shown on mobile, on hover elsewhere */}
      <div className="flex items-center gap-2.5 h-4 mb-1.5 md:mb-0 text-[11px] md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
        {label && <span className="text-foreground tracking-[0.01em]">{label}</span>}
        {date && <span className="text-subtle tracking-[0.02em]">{formatDate(date)}</span>}
      </div>
    </div>
  );
}

export function BraindumpGallery() {
  const [activeYear, setActiveYear] = useState(BRAINDUMP_YEARS[0]);

  return (
    <div className="pb-16">
      <FadeIn>
        <div className="flex items-center gap-6 mb-8 pb-3">
          {BRAINDUMP_YEARS.map((year) => (
            <button
              key={year}
              onClick={() => setActiveYear(year)}
              className={`text-sm transition-colors duration-150 cursor-pointer ${activeYear === year ? "text-foreground wiggle-active" : "text-subtle hover:text-muted"}`}
            >
              {year}
            </button>
          ))}
        </div>
      </FadeIn>
      <FadeIn step={1}>
        <div className="columns-[3_200px] gap-x-4">
          {BRAINDUMP_DATA[activeYear].map((item) => <Item key={item.src} {...item} />)}
        </div>
      </FadeIn>
    </div>
  );
}
