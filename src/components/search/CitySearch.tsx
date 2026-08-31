'use client';

import { useState, useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import { useAqiSearch } from '@/hooks/useAqi';

export default function CitySearch() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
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
        setIsFocused(false);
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

  const containerStyle: React.CSSProperties = {
    position: 'absolute',
    top: '16px',
    left: '16px',
    zIndex: 1000,
    width: '300px',
  };

  const inputContainerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 10, 15, 0.92)',
    borderRadius: '12px',
    border: isFocused
      ? '1px solid rgba(0, 240, 255, 0.5)'
      : '1px solid rgba(0, 240, 255, 0.15)',
    padding: '0 12px',
    backdropFilter: 'blur(16px)',
    boxShadow: isFocused
      ? '0 0 12px rgba(0, 240, 255, 0.2), 0 0 24px rgba(0, 240, 255, 0.08), 0 4px 12px rgba(0, 0, 0, 0.3)'
      : '0 4px 12px rgba(0, 0, 0, 0.3)',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  };

  const dropdownStyle: React.CSSProperties = {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: '4px',
    backgroundColor: 'rgba(10, 10, 15, 0.97)',
    borderRadius: '12px',
    border: '1px solid rgba(0, 240, 255, 0.2)',
    overflow: 'hidden',
    maxHeight: '300px',
    overflowY: 'auto',
    boxShadow: '0 0 12px rgba(0, 240, 255, 0.1), 0 8px 24px rgba(0, 0, 0, 0.5)',
    backdropFilter: 'blur(16px)',
  };

  return (
    <div style={containerStyle}>
      <div style={{ position: 'relative' }}>
        <div style={inputContainerStyle}>
          <svg
            style={{
              width: '16px',
              height: '16px',
              color: isFocused ? '#00f0ff' : '#4a4a6a',
              flexShrink: 0,
              transition: 'color 0.2s',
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
              setIsFocused(true);
              if (query.length > 0) {
                setIsOpen(true);
              }
            }}
            onBlur={() => {
              // Delay to allow dropdown click to register
              setTimeout(() => setIsFocused(false), 200);
            }}
            style={{
              width: '100%',
              padding: '10px 8px',
              fontSize: '14px',
              color: '#e0e0e0',
              backgroundColor: 'transparent',
              border: 'none',
              outline: 'none',
              fontFamily: 'var(--font-jetbrains), monospace',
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
                color: '#4a4a6a',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#ff00aa';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#4a4a6a';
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
          <div ref={dropdownRef} style={dropdownStyle}>
            {results.map((result) => (
              <button
                key={result.id}
                onClick={() => handleResultClick(result.lat, result.lng)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  textAlign: 'left',
                  color: '#e0e0e0',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid rgba(0, 240, 255, 0.06)',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontFamily: 'var(--font-jetbrains), monospace',
                  transition: 'background-color 0.15s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(0, 240, 255, 0.08)';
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
              ...dropdownStyle,
              padding: '12px 14px',
              textAlign: 'center',
              fontSize: '13px',
              color: '#00f0ff',
              fontFamily: 'var(--font-jetbrains), monospace',
            }}
          >
            <span style={{ opacity: 0.7 }}>Searching...</span>
          </div>
        )}

        {/* No results */}
        {isOpen &&
          !isLoading &&
          debouncedQuery.length >= 2 &&
          results.length === 0 && (
            <div
              style={{
                ...dropdownStyle,
                padding: '12px 14px',
                textAlign: 'center',
                fontSize: '13px',
                color: '#4a4a6a',
                fontFamily: 'var(--font-jetbrains), monospace',
              }}
            >
              No cities found
            </div>
          )}
      </div>
    </div>
  );
}
