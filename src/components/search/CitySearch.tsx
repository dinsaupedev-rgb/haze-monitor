'use client';

import { useState, useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import { useAqiSearch } from '@/hooks/useAqi';

export default function CitySearch() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const map = useMap();

  // Debounce search by 300ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const { data, isLoading } = useAqiSearch(debouncedQuery);

  const results = data?.results ?? [];

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleResultClick(lat: number, lng: number) {
    map.flyTo([lat, lng], 12, { duration: 1.5 });
    setIsOpen(false);
    setQuery('');
    setDebouncedQuery('');
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: '16px',
        left: '16px',
        zIndex: 1000,
        width: '300px',
      }}
    >
      <div style={{ position: 'relative' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'rgba(17, 24, 39, 0.95)',
            borderRadius: '12px',
            border: '1px solid rgba(75, 85, 99, 0.5)',
            padding: '0 12px',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
          }}
        >
          <svg
            style={{
              width: '16px',
              height: '16px',
              color: '#9ca3af',
              flexShrink: 0,
            }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search cities..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value.length > 0) {
                setIsOpen(true);
              }
            }}
            onFocus={() => {
              if (query.length > 0) {
                setIsOpen(true);
              }
            }}
            style={{
              width: '100%',
              padding: '10px 8px',
              fontSize: '14px',
              color: '#f9fafb',
              backgroundColor: 'transparent',
              border: 'none',
              outline: 'none',
            }}
          />
          {query && (
            <button
              onClick={() => {
                setQuery('');
                setDebouncedQuery('');
                setIsOpen(false);
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#9ca3af',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <svg
                style={{ width: '14px', height: '14px' }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>

        {/* Results dropdown */}
        {isOpen && results.length > 0 && (
          <div
            ref={dropdownRef}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              marginTop: '4px',
              backgroundColor: 'rgba(17, 24, 39, 0.98)',
              borderRadius: '12px',
              border: '1px solid rgba(75, 85, 99, 0.5)',
              overflow: 'hidden',
              maxHeight: '300px',
              overflowY: 'auto',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
            }}
          >
            {results.map((result) => (
              <button
                key={result.id}
                onClick={() => handleResultClick(result.lat, result.lng)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  textAlign: 'left',
                  color: '#f9fafb',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid rgba(75, 85, 99, 0.3)',
                  cursor: 'pointer',
                  fontSize: '13px',
                  transition: 'background-color 0.15s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    'rgba(59, 130, 246, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                {result.displayName}
              </button>
            ))}
          </div>
        )}

        {/* Loading indicator */}
        {isOpen && isLoading && debouncedQuery.length >= 2 && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              marginTop: '4px',
              backgroundColor: 'rgba(17, 24, 39, 0.98)',
              borderRadius: '12px',
              border: '1px solid rgba(75, 85, 99, 0.5)',
              padding: '12px 14px',
              color: '#9ca3af',
              fontSize: '13px',
              textAlign: 'center',
            }}
          >
            Searching...
          </div>
        )}

        {/* No results */}
        {isOpen &&
          !isLoading &&
          debouncedQuery.length >= 2 &&
          results.length === 0 && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                marginTop: '4px',
                backgroundColor: 'rgba(17, 24, 39, 0.98)',
                borderRadius: '12px',
                border: '1px solid rgba(75, 85, 99, 0.5)',
                padding: '12px 14px',
                color: '#9ca3af',
                fontSize: '13px',
                textAlign: 'center',
              }}
            >
              No cities found
            </div>
          )}
      </div>
    </div>
  );
}
