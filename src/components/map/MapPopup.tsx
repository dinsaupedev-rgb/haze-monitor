'use client';

import { Popup } from 'react-leaflet';
import Link from 'next/link';
import type { MapStation } from '@/lib/types';
import { getAqiCategory, slugify } from '@/lib/utils';

interface MapPopupProps {
  station: MapStation;
}

export default function MapPopup({ station }: MapPopupProps) {
  const category = getAqiCategory(station.aqi);
  const citySlug = slugify(station.stationName, '');

  return (
    <Popup>
      <div
        style={{
          fontFamily: 'var(--font-jetbrains), monospace',
          minWidth: '220px',
          padding: '14px',
          backgroundColor: 'rgba(10, 10, 15, 0.95)',
          color: '#e0e0e0',
          borderRadius: '8px',
        }}
      >
        {/* Station name */}
        <div
          style={{
            fontSize: '14px',
            fontWeight: 600,
            color: '#ffffff',
            marginBottom: '6px',
            textShadow: '0 0 6px rgba(255, 255, 255, 0.1)',
          }}
        >
          {station.stationName}
        </div>

        {/* AQI Number + Label */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '8px',
          }}
        >
          <span
            style={{
              fontSize: '32px',
              fontWeight: 700,
              color: category.color,
              lineHeight: 1,
              textShadow: `0 0 10px ${category.color}, 0 0 20px ${category.color}80`,
              fontFamily: 'var(--font-jetbrains), monospace',
            }}
          >
            {station.aqi}
          </span>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 500,
              color: '#4a4a6a',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            AQI
          </span>
        </div>

        {/* Category badge */}
        <div
          style={{
            display: 'inline-block',
            padding: '3px 10px',
            borderRadius: '9999px',
            backgroundColor: `${category.color}20`,
            border: `1px solid ${category.color}60`,
            color: category.color,
            fontSize: '11px',
            fontWeight: 600,
            marginBottom: '10px',
            textShadow: `0 0 6px ${category.color}40`,
            boxShadow: `0 0 6px ${category.color}20`,
          }}
        >
          {category.label}
        </div>

        {/* Dominant pollutant */}
        <div
          style={{
            fontSize: '11px',
            color: '#4a4a6a',
            marginBottom: '12px',
          }}
        >
          Dominant:{' '}
          <span
            style={{
              fontWeight: 600,
              color: '#00f0ff',
              textShadow: '0 0 4px rgba(0, 240, 255, 0.3)',
            }}
          >
            {station.dominantPollutant.toUpperCase()}
          </span>
        </div>

        {/* View Details Link */}
        <Link
          href={`/city/${citySlug}`}
          style={{
            display: 'inline-block',
            padding: '6px 14px',
            backgroundColor: 'rgba(0, 240, 255, 0.1)',
            color: '#00f0ff',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: 600,
            textDecoration: 'none',
            border: '1px solid rgba(0, 240, 255, 0.3)',
            transition: 'all 0.2s',
            boxShadow: '0 0 6px rgba(0, 240, 255, 0.1)',
            textShadow: '0 0 4px rgba(0, 240, 255, 0.3)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(0, 240, 255, 0.2)';
            e.currentTarget.style.boxShadow = '0 0 12px rgba(0, 240, 255, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(0, 240, 255, 0.1)';
            e.currentTarget.style.boxShadow = '0 0 6px rgba(0, 240, 255, 0.1)';
          }}
        >
          View Details →
        </Link>
      </div>
    </Popup>
  );
}
