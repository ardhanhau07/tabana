"use client";

import { useEffect, useRef, useState } from "react";

export interface MapMarker {
  lat: number;
  lon: number;
  label: string;
  color: string;
  icon?: "incident" | "evacuation" | "resource" | "team";
  pulse?: boolean;
  showLabel?: boolean;
}

interface OsmMapProps {
  center: { lat: number; lon: number };
  zoom?: number;
  markers?: MapMarker[];
  route?: Array<{ lat: number; lon: number }>;
  className?: string;
  showAttribution?: boolean;
  showMarkerLabels?: boolean;
  onMarkerClick?: (marker: MapMarker) => void;
}

const TILE_SIZE = 256;

function project(lat: number, lon: number, zoom: number) {
  const scale = TILE_SIZE * Math.pow(2, zoom);
  const x = ((lon + 180) / 360) * scale;
  const sinLat = Math.sin((lat * Math.PI) / 180);
  const y =
    (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale;
  return { x, y };
}

export function OsmMap({
  center,
  zoom = 13,
  markers = [],
  route = [],
  className = "",
  showAttribution = true,
  showMarkerLabels = false,
  onMarkerClick,
}: OsmMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 800, height: 420 });

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const update = () => {
      const rect = element.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        });
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const centerPoint = project(center.lat, center.lon, zoom);
  const left = centerPoint.x - size.width / 2;
  const top = centerPoint.y - size.height / 2;

  const tileMinX = Math.floor(left / TILE_SIZE);
  const tileMaxX = Math.floor((left + size.width) / TILE_SIZE);
  const tileMinY = Math.floor(top / TILE_SIZE);
  const tileMaxY = Math.floor((top + size.height) / TILE_SIZE);
  const maxTile = Math.pow(2, zoom) - 1;

  const tiles: Array<{ key: string; url: string; x: number; y: number }> = [];

  for (let x = tileMinX; x <= tileMaxX; x += 1) {
    for (let y = tileMinY; y <= tileMaxY; y += 1) {
      const wrappedX = ((x % (maxTile + 1)) + maxTile + 1) % (maxTile + 1);
      if (y < 0 || y > maxTile) continue;
      tiles.push({
        key: `${zoom}-${wrappedX}-${y}`,
        url: `https://tile.openstreetmap.org/${zoom}/${wrappedX}/${y}.png`,
        x: x * TILE_SIZE - left,
        y: y * TILE_SIZE - top,
      });
    }
  }

  return (
    <div
      ref={containerRef}
      className={`relative isolate overflow-hidden bg-[#e8ece3] ${className}`}
    >
      {tiles.map((tile) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={tile.key}
          src={tile.url}
          alt=""
          aria-hidden
          width={TILE_SIZE}
          height={TILE_SIZE}
          draggable={false}
          className="pointer-events-none absolute select-none"
          style={{ left: tile.x, top: tile.y }}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/10" />

      {route.length > 1 ? (
        <svg
          className="pointer-events-none absolute inset-0"
          width={size.width}
          height={size.height}
          aria-hidden
        >
          <polyline
            points={route
              .map((point) => {
                const projected = project(point.lat, point.lon, zoom);
                return `${projected.x - left},${projected.y - top}`;
              })
              .join(" ")}
            fill="none"
            stroke="#f97316"
            strokeWidth={3}
            strokeLinejoin="round"
            strokeLinecap="round"
            opacity={0.9}
          />
        </svg>
      ) : null}

      {markers.map((marker) => {
        const point = project(marker.lat, marker.lon, zoom);
        const x = point.x - left;
        const y = point.y - top;

        if (x < -40 || y < -60 || x > size.width + 40 || y > size.height + 60) {
          return null;
        }

        const content = (
          <>
            {marker.pulse ? (
              <span
                className="absolute left-1/2 top-[26px] size-8 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full opacity-30"
                style={{ backgroundColor: marker.color }}
              />
            ) : null}
            <svg width="32" height="38" viewBox="0 0 30 35" fill="none">
              <path
                d="M15 3C8.71429 3 4 7.67308 4 13.9038C4 21.1731 15 30 15 30C15 30 26 21.1731 26 13.9038C26 7.67308 21.2857 3 15 3Z"
                fill={marker.color}
                stroke="white"
                strokeWidth="2"
              />
            </svg>
            <span className="absolute left-1/2 top-[12px] flex -translate-x-1/2">
              <MarkerGlyph icon={marker.icon} />
            </span>
            {showMarkerLabels && (marker.showLabel ?? true) ? (
              <span className="absolute left-1/2 top-[32px] -translate-x-1/2 whitespace-nowrap rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-gray-800 shadow-sm">
                {marker.label}
              </span>
            ) : null}
          </>
        );
        const markerClassName =
          "absolute -translate-x-1/2 -translate-y-full drop-shadow-sm";
        const markerStyle = { left: x, top: y };

        return onMarkerClick ? (
          <button
            key={`${marker.lat}-${marker.lon}-${marker.label}`}
            type="button"
            className={`${markerClassName} cursor-pointer border-0 bg-transparent p-0`}
            style={markerStyle}
            aria-label={marker.label}
            onClick={() => onMarkerClick(marker)}
          >
            {content}
          </button>
        ) : (
          <span
            key={`${marker.lat}-${marker.lon}-${marker.label}`}
            className={markerClassName}
            style={markerStyle}
            role="img"
            aria-label={marker.label}
          >
            {content}
          </span>
        );
      })}

      {showAttribution ? (
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-1.5 right-2 rounded bg-white/85 px-1.5 py-0.5 text-[9px] leading-none text-gray-600 hover:text-gray-900"
        >
          © OpenStreetMap contributors
        </a>
      ) : null}
    </div>
  );
}

function MarkerGlyph({ icon }: { icon?: MapMarker["icon"] }) {
  if (icon === "evacuation") {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="M9 22V12h6v10" />
      </svg>
    );
  }

  if (icon === "resource") {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    );
  }

  if (icon === "team") {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }

  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}
