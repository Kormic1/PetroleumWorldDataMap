"use client";

import { Country } from "../types/types";

interface SidePanelProps {
  countries: Country[];
  onClearAll: () => void;
}

export function SidePanel({
  countries,
  onClearAll
} : SidePanelProps) {
  return (
    <nav className="absolute top-4 left-4 bottom-4 w-72 z-10 rounded-xl border border-white/10 bg-[#151515]/90 text-white p-3">
      <h2 className="text-lg font-semibold m-1">
        Data Analysis
      </h2>

      <div className="flex items-center gap-2">
        <div className="m-1 w-4/5 min-w-0">
          <p className={`${countries.length === 0 ? "text-gray-400" : "text-gray-200"}`}>
            {countries.length === 0 ? "No countries selected." : `${countries.length} ${countries.length > 1 ? "countries" : "country"} selected.`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (countries.length > 0) onClearAll();
          }}
          className={`shrink-0 text-xs font-medium border-2 rounded border-[#835d17] p-2 m-2
             ${countries.length > 0 ? "bg-[#353535] hover:bg-[#454545]" : "bg-[#252525]"}`}
          disabled={countries.length === 0}
        >
          Clear all
        </button>
      </div>
    </nav>
  )
}
