"use client";

export interface SelectedCountry {
  code: string;
  name: string;
}

interface SidePanelProps {
  countries: SelectedCountry[];
  onClearAll: () => void;
}

export function SidePanel({
  countries,
  onClearAll
} : SidePanelProps) {
  return (
    <nav className="absolute top-4 left-4 bottom-4 w-72 z-10 rounded-xl border border-white/10 bg-[#151515]/90 text-white p-4">
    <h2 className="text-lg font-semibold">
      Data Analysis
    </h2>
    {countries.length > 0 && (
      <button
        type="button"
        onClick={onClearAll}
        className="text-xs font-medium"
      >
        Clear all
      </button>
    )}
    <div className="m-4">
      <p className="text-white">
        {countries.length == 0 ? "No countries selected yet." : countries.map(country => country.name).join(', ')}
      </p>
    </div>
  </nav>
  )
}
