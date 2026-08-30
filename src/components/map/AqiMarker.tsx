'use client';

import { CircleMarker, Popup } from 'react-leaflet';
import type { MapStation } from '@/lib/types';
import { getAqiCategory } from '@/lib/utils';
import MapPopup from './MapPopup';

interface AqiMarkerProps {
  station: MapStation;
}

export default function AqiMarker({ station }: AqiMarkerProps) {
  const category = getAqiCategory(station.aqi);

  // Scale radius based on AQI severity
  let radius: number;
  if (station.aqi <= 100) {
    radius = 8;
  } else if (station.aqi <= 200) {
    radius = 10;
  } else {
    radius = 12;
  }

  return (
    <CircleMarker
      center={[station.lat, station.lng]}
      radius={radius}
      fillColor={category.color}
      color={category.color}
      fillOpacity={0.7}
      weight={2}
      opacity={0.9}
    >
      <MapPopup station={station} />
    </CircleMarker>
  );
}
