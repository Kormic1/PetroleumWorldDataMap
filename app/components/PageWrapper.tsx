"use client";

import { useState } from "react";
import { WorldMap } from "./WorldMap";
import { SidePanel } from "./SidePanel";
import { SelectedCountry } from "./SidePanel";
import styles from "./WorldMap.module.css"

export function PageWrapper() {
  const [selectedCountries, setSelectedCountries] = useState<Record<string, SelectedCountry>>({});

  const toggleCountry = (code: string, name: string) => {
    setSelectedCountries(({ [code]: removed, ...rest }) =>
      removed ? rest : { ...rest, [code]: { code, name } }
    );
  };

  const clearAll = () => setSelectedCountries({});

  const sortedSelectedCountries = Object.values(selectedCountries).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return (
    <div className={`relative h-dvh w-screen overflow-hidden bg-[#080808] ${styles.map}`}>
      <WorldMap 
        countries={selectedCountries}
        toggleCountry={toggleCountry}
      />
      <SidePanel
        countries={sortedSelectedCountries}
        onClearAll={clearAll}
      />
    </div>
  )
}
