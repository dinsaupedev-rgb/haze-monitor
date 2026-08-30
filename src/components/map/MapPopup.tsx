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
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          minWidth: '200px',
          padding: '12px',
        }}
      >
        <div
          style={{
            fontSize: '14px',
            fontWeight: 600,
            color: '#1f2937',
            marginBottom: '4px',
          }}
        >
          {station.stationName}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '6px',
          }}
        >
          <span
            style={{
              fontSize: '32px',
              fontWeight: 700,
              color: category.color,
              lineHeight: 1,
            }}
          >
            {station.aqi}
          </span>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 500,
              color: '#6b7280',
            }}
          >
            AQI
          </span>
        </div>

        <div
          style={{
            display: 'inline-block',
            padding: '2px 8px',
            borderRadius: '9999px',
            backgroundColor: category.color,
            color: '#ffffff',
            fontSize: '11px',
            fontWeight: 600,
            marginBottom: '8px',
          }}
        >
          {category.label}
        </div>

        <div
          style={{
            fontSize: '12px',
            color: '#6b7280',
            marginBottom: '10px',
          }}
        >
          Dominant pollutant:{' '}
          <span style={{ fontWeight: 600, color: '#374151' }}>
            {station.dominantPollutant.toUpperCase()}
          </span>
        </div>

        <Link
          href={`/city/${citySlug}`}
          style={{
            display: 'inline-block',
            padding: '6px 12px',
            backgroundColor: '#3b82f6',
            color: '#ffffff',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: 500,
            textDecoration: 'none',
            transition: 'background-color 0.15s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#2563eb';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#3b82f6';
          }}
        >
          View Details
        </Link>
      </div>
    </Popup>
  );
}
