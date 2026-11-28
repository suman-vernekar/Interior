import { useState, useCallback } from 'react';
import OSMMap from './OSMMap.jsx';
import { apiRequest } from '../api.js';

const QUICK_CITIES = [
  { label: 'Hassan', q: 'Hassan Karnataka India' },
  { label: 'Bengaluru', q: 'Bengaluru Karnataka India' },
  { label: 'Mumbai', q: 'Mumbai Maharashtra India' },
  { label: 'Mysuru', q: 'Mysuru Karnataka India' },
  { label: 'Pune', q: 'Pune Maharashtra India' },
];

const CATEGORY_LABELS = {
  nursery: '🌿 Nurseries & Garden Centres',
  interior: '🛋️ Interior Design Studios',
  all: '🔍 All (Nurseries + Interior)',
};

const RADIUS_OPTIONS = [
  { label: '5 km', value: 5000 },
  { label: '10 km', value: 10000 },
  { label: '15 km', value: 15000 },
  { label: '25 km', value: 25000 },
];

/**
 * OSMNurseryFinder — search POIs via OpenStreetMap Nominatim + Overpass API.
 *
 * Props:
 *   category : 'nursery' | 'interior' | 'all'   (default 'nursery')
 *   title    : optional heading string
 */
export default function OSMNurseryFinder({ category: defaultCategory = 'nursery', title }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const [radius, setRadius] = useState(10000);
  const [results, setResults] = useState([]);
  const [mapCenter, setMapCenter] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  const searchByCoords = useCallback(
    async (lat, lon, label = '') => {
      setLoading(true);
      setError('');
      setStatus(`Searching near ${label || `${lat.toFixed(4)}, ${lon.toFixed(4)}`}…`);
      setMapCenter([lat, lon]);

      try {
        const data = await apiRequest('/api/osm/search', {
          method: 'POST',
          body: { lat, lon, radius, category },
        });
        setResults(data.elements || []);
        setStatus(
          data.count > 0
            ? `Found ${data.count} place${data.count !== 1 ? 's' : ''} near ${label || 'location'}`
            : `No results near ${label || 'location'} — try a larger radius or different category`
        );
      } catch (e) {
        setError(e.message || 'Search failed');
        setStatus('');
      } finally {
        setLoading(false);
      }
    },
    [category, radius]
  );

  const handleSearch = async (e) => {
    e?.preventDefault();
    const q = query.trim();
    if (!q) return;

    setLoading(true);
    setError('');
    setStatus('Geocoding location…');

    try {
      const geo = await apiRequest(`/api/osm/geocode?q=${encodeURIComponent(q)}`);
      if (!geo || geo.length === 0) {
        setError('Location not found. Try a more specific name.');
        setStatus('');
        setLoading(false);
        return;
      }
      const { lat, lon, display_name } = geo[0];
      await searchByCoords(parseFloat(lat), parseFloat(lon), display_name.split(',')[0]);
    } catch (e) {
      setError(e.message || 'Geocoding failed');
      setStatus('');
      setLoading(false);
    }
  };

  const handleNearMe = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setStatus('Getting your location…');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => searchByCoords(coords.latitude, coords.longitude, 'your location'),
      () => {
        setError('Unable to get your location. Please allow location access.');
        setStatus('');
      }
    );
  };

  const handleQuickCity = async (cityQ) => {
    setQuery(cityQ.split(' ')[0]);
    setLoading(true);
    setError('');
    setStatus(`Geocoding ${cityQ.split(' ')[0]}…`);

    try {
      const geo = await apiRequest(`/api/osm/geocode?q=${encodeURIComponent(cityQ)}`);
      if (!geo || geo.length === 0) {
        setError('City not found.');
        setStatus('');
        setLoading(false);
        return;
      }
      const { lat, lon } = geo[0];
      await searchByCoords(parseFloat(lat), parseFloat(lon), cityQ.split(' ')[0]);
    } catch (e) {
      setError(e.message || 'Failed');
      setStatus('');
      setLoading(false);
    }
  };

  return (
    <section style={{ background: '#f0fdf4', borderRadius: 16, padding: '28px 24px', marginBottom: 32 }}>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0, color: '#166534', fontSize: 22, fontWeight: 700 }}>
          🗺️ {title || CATEGORY_LABELS[category]}
        </h2>
        <p style={{ margin: '4px 0 0', color: '#4b7c59', fontSize: 14 }}>
          Powered by{' '}
          <a href="https://www.openstreetmap.org" target="_blank" rel="noopener" style={{ color: '#16a34a' }}>
            OpenStreetMap
          </a>{' '}
          + Overpass API · No API key required · Free &amp; open data
        </p>
      </div>

      {/* Controls */}
      <form onSubmit={handleSearch} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city or area…"
          style={{
            flex: '1 1 220px',
            padding: '10px 14px',
            borderRadius: 8,
            border: '1.5px solid #bbf7d0',
            fontSize: 15,
            outline: 'none',
          }}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: '10px 12px', borderRadius: 8, border: '1.5px solid #bbf7d0', fontSize: 14 }}
        >
          {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <select
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
          style={{ padding: '10px 12px', borderRadius: 8, border: '1.5px solid #bbf7d0', fontSize: 14 }}
        >
          {RADIUS_OPTIONS.map((r) => (
            <option key={r.value} value={r.value}>{r.label}</option>
          ))}
        </select>
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '10px 22px',
            background: loading ? '#86efac' : '#16a34a',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            fontWeight: 600,
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: 15,
          }}
        >
          {loading ? '⏳ Searching…' : '🔍 Search'}
        </button>
        <button
          type="button"
          onClick={handleNearMe}
          disabled={loading}
          style={{
            padding: '10px 18px',
            background: '#fff',
            color: '#16a34a',
            border: '1.5px solid #16a34a',
            borderRadius: 8,
            fontWeight: 600,
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: 14,
          }}
        >
          📍 Near Me
        </button>
      </form>

      {/* Quick city buttons */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        <span style={{ fontSize: 13, color: '#4b7c59', alignSelf: 'center' }}>Quick:</span>
        {QUICK_CITIES.map((c) => (
          <button
            key={c.label}
            type="button"
            onClick={() => handleQuickCity(c.q)}
            disabled={loading}
            style={{
              padding: '5px 14px',
              background: '#dcfce7',
              color: '#15803d',
              border: '1px solid #bbf7d0',
              borderRadius: 20,
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Status / error */}
      {status && !error && (
        <p style={{ color: '#15803d', fontSize: 14, margin: '0 0 12px', fontStyle: 'italic' }}>{status}</p>
      )}
      {error && (
        <p style={{ color: '#dc2626', fontSize: 14, margin: '0 0 12px', background: '#fee2e2', padding: '8px 12px', borderRadius: 8 }}>
          ⚠️ {error}
        </p>
      )}

      {/* Map */}
      {mapCenter && (
        <div style={{ marginBottom: 20, borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 12px #0001' }}>
          <OSMMap center={mapCenter} zoom={12} markers={results} height="420px" />
        </div>
      )}

      {/* Results list */}
      {results.length > 0 && (
        <div>
          <h3 style={{ color: '#166534', marginBottom: 12, fontSize: 16 }}>
            {results.length} Result{results.length !== 1 ? 's' : ''} Found
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 14,
            }}
          >
            {results.map((place) => (
              <div
                key={`${place.type}-${place.id}`}
                style={{
                  background: '#fff',
                  borderRadius: 10,
                  padding: '14px 16px',
                  boxShadow: '0 1px 6px #0001',
                  borderLeft: '4px solid #16a34a',
                }}
              >
                <h4 style={{ margin: '0 0 6px', fontSize: 15, color: '#1a3c2a' }}>{place.name}</h4>
                {place.address && (
                  <p style={{ margin: '0 0 4px', fontSize: 13, color: '#6b7280' }}>📍 {place.address}</p>
                )}
                {place.phone && (
                  <p style={{ margin: '0 0 4px', fontSize: 13, color: '#374151' }}>📞 {place.phone}</p>
                )}
                {place.opening_hours && (
                  <p style={{ margin: '0 0 4px', fontSize: 12, color: '#6b7280' }}>🕐 {place.opening_hours}</p>
                )}
                <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                  {place.website && (
                    <a
                      href={place.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: 12, color: '#2563eb', textDecoration: 'none' }}
                    >
                      🌐 Website
                    </a>
                  )}
                  <a
                    href={place.osm_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: 12, color: '#16a34a', textDecoration: 'none' }}
                  >
                    🗺 View on OSM
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Attribution */}
      <p style={{ marginTop: 20, fontSize: 11, color: '#9ca3af' }}>
        Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style={{ color: '#6b7280' }}>OpenStreetMap contributors</a>.
        Search powered by{' '}
        <a href="https://overpass-api.de" target="_blank" rel="noopener" style={{ color: '#6b7280' }}>Overpass API</a> &amp;{' '}
        <a href="https://nominatim.org" target="_blank" rel="noopener" style={{ color: '#6b7280' }}>Nominatim</a>.
      </p>
    </section>
  );
}

