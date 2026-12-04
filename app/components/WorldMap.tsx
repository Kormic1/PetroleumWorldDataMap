"use client";

import { useState } from "react";
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps";
import { Country } from "../types/types";

import isoToContinent from "../data/isoToContinent.json";

interface WorldMapProps {
  selected: Record<string, Country>;
  onToggleOne: (code: string, name: string) => void;
  onToggleMany: (countries: Country[]) => void;
}

const GEO_URL = "/maps/geoBoundariesCGAZ_ADM0.json";
const CONTINENTS: Record<string, string> = isoToContinent;

export function WorldMap({ selected, onToggleOne, onToggleMany }: WorldMapProps) {
  const [hovered, setHovered] = useState("");

  const handleContinentShiftClick = (
    clickedCode: string,
    allMapCountries: Country[]
  ) => {
    const continent = CONTINENTS[clickedCode];
    if (!continent) return;

    const matching = allMapCountries.filter(
      (c) => c.code && CONTINENTS[c.code] === continent
    );

    onToggleMany(matching);
  };

  return (
    <>
      <ComposableMap
        className="w-full h-full"
        projection="geoEqualEarth"
        projectionConfig={{ scale: 225, center: [10, 0] }}
      >
        <ZoomableGroup translateExtent={[[0, 0], [800, 600]]}>
          <Geographies geography={GEO_URL}>
            {({ geographies, borders }) => {
              
              const mapCountries: Country[] = geographies.map((geo) => ({
                code: String(geo.properties?.shapeGroup ?? geo.id ?? geo.rsmKey),
                name: String(geo.properties?.shapeName ?? geo.properties?.name ?? ""),
              }));

              return (
                <>
                  {geographies.map((geo) => {
                    const code = String(geo.properties?.shapeGroup ?? geo.id ?? geo.rsmKey);
                    const name = String(geo.properties?.shapeName ?? geo.properties?.name ?? code);
                    const isSelected = Boolean(selected[code]);

                    return (
                      <Geography
                        key={geo.rsmKey}
                        tabIndex={-1}
                        data-selected={isSelected ? "true" : "false"}
                        geography={geo}
                        onClick={(e) => {
                          if (e.shiftKey) {
                            handleContinentShiftClick(code, mapCountries);
                          } else {
                            onToggleOne(code, name);
                          }
                        }}
                        onMouseEnter={() => setHovered(name)}
                        onMouseLeave={() => setHovered("")}
                      />
                    );
                  })}
                  <path d={borders?.svgPath || ""} />
                </>
              )
            }}
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      <p className="font-semibold absolute right-4 bottom-4 text-white">{hovered}</p>
    </>
  );
}