'use client';

import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import type { MapStation } from '@/lib/types';
import { DEFAULT_MAP_CENTER, DEFAULT_MAP_ZOOM } from '@/lib/constants';
import { useAqiBounds } from '@/hooks/useAqi';
import AqiMarker from './AqiMarker';
import CitySearch from '@/components/search/CitySearch';
import 'leaflet/dist/leaflet.css';

function MapEventHandler() {
  const map = useMap();
  const [rawBounds, setRawBounds] = useState<{
    lat1: number;
    lng1: number;
    lat2: number;
    lng2: number;
  } | null>(null);
  const [debouncedBounds, setDebouncedBounds] = useState<{
    lat1: number;
    lng1: number;
    lat2: number;
    lng2: number;
  } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initializedRef = useRef(false);

  // Debounce bounds by 500ms
  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    if (!rawBounds) return;

    timerRef.current = setTimeout(() => {
      setDebouncedBounds(rawBounds);
    }, 500);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [rawBounds]);

  // Fetch initial bounds on first map load
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    const b = map.getBounds();
    const initial = {
      lat1: b.getSouthWest().lat,
      lng1: b.getSouthWest().lng,
      lat2: b.getNorthEast().lat,
      lng2: b.getNorthEast().lng,
    };
    setRawBounds(initial);
    // Skip debounce for initial load
    setDebouncedBounds(initial);
  }, [map]);

  useMapEvents({
    moveend() {
      const b = map.getBounds();
      setRawBounds({
        lat1: b.getSouthWest().lat,
        lng1: b.getSouthWest().lng,
        lat2: b.getNorthEast().lat,
        lng2: b.getNorthEast().lng,
      });
    },
  });

  return <StationMarkers bounds={debouncedBounds} />;
}

function StationMarkers({
  bounds,
}: {
  bounds: {
    lat1: number;
    lng1: number;
    lat2: number;
    lng2: number;
  } | null;
}) {
  const { data } = useAqiBounds(bounds);

  const stations: MapStation[] = data?.stations ?? [];

  return (
    <>
      {stations.map((station) => (
        <AqiMarker key={station.id} station={station} />
      ))}
    </>
  );
}

export default function AqiMap() {
  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <MapContainer
        center={DEFAULT_MAP_CENTER}
        zoom={DEFAULT_MAP_ZOOM}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <MapEventHandler />
        <CitySearch />
      </MapContainer>
    </div>
  );
}
