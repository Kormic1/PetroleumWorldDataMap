"use client";

import { useState } from "react";
import { WorldMap } from "./WorldMap";
import { SidePanel } from "./SidePanel";
import { Country } from "../types/types"
import styles from "../css/WorldMap.module.css";

export function PageWrapper() {
  const [selected, setSelected] = useState<Record<string, Country>>({});

  function toggleOne(code: string, name: string) {
    setSelected((prev) => {
      const next = { ...prev };
      if (next[code]) {
        delete next[code];
      } else {
        next[code] = { code, name };
      }
      return next;
    });
  }

  function toggleMany(countries: Country[]) {
    if (countries.length === 0) return;

    setSelected((prev) => {
      const next = { ...prev };
      const allSelected = countries.every((c) => Boolean(next[c.code]));

      for (const c of countries) {
        if (allSelected) {
          delete next[c.code];
        } else {
          next[c.code] = { code: c.code, name: c.name };
        }
      }

      return next;
    });
  };

  function removeAll() {
    setSelected({})
  };

  const sortedCountries = Object.values(selected).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return (
    <div className={`relative h-dvh w-screen overflow-hidden bg-[#080808] ${styles.map}`}>
      <WorldMap
        selected={selected}
        onToggleOne={toggleOne}
        onToggleMany={toggleMany}
      />
      <SidePanel
        countries={sortedCountries}
        onRemoveOne={toggleOne}
        onRemoveAll={removeAll}
      />
    </div>
  );
}