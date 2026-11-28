import { useEffect, useState } from 'react';
import { Bookmark, CheckCircle2, ExternalLink, MapPin, Navigation, Phone, Search, Star } from 'lucide-react';
import { apiRequest } from '../api.js';

export function buildGoogleMapEmbedUrl(place) {
  if (!place) return '';
  if (place.location?.latitude != null && place.location?.longitude != null) {
    return `https://maps.google.com/maps?q=${place.location.latitude},${place.location.longitude}&z=15&output=embed`;
  }
  const query = `${place.name || ''} ${place.address || ''}`.trim();
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;
}

export function buildGoogleMapsLink(place) {
  if (!place) return 'https://www.google.com/maps';
  if (place.googleMapsUri) return place.googleMapsUri;
  const query = `${place.name || ''} ${place.address || ''}`.trim();
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export default function GooglePlacesFinder({
  category = 'nursery',
  title = 'Search Live Locations via Google Maps Places API',
  subtitle = 'Find real-time ratings, phone numbers, directions, and map previews.',
  defaultQuery = 'plant nursery near Bengaluru',
  quickCities = ['Hassan', 'Bengaluru', 'Mumbai', 'New Delhi'],
}) {
  const [statusInfo, setStatusInfo] = useState({ configured: null, provider: 'Google Maps Places API (New)' });
  const [query, setQuery] = useState(defaultQuery);
  const [places, setPlaces] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [providerUsed, setProviderUsed] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [savedIds, setSavedIds] = useState(new Set());
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    apiRequest('/api/places/status')
      .then((data) => {
        setStatusInfo(data);
        if (data.configured) {
          runSearch(defaultQuery);
        }
      })
      .catch(() => {});

    apiRequest('/api/places/saved')
      .then((data) => {
        setSavedIds(new Set((data.places || []).map((p) => p.placeId)));
      })
      .catch(() => {});
  }, [defaultQuery]);

  async function runSearch(searchText, coords = null) {
    setLoading(true);
    setError('');
    setSaveMessage('');
    try {
      const body = {
        query: searchText,
        category,
        ...(coords ? { latitude: coords.latitude, longitude: coords.longitude } : {}),
      };
      const data = await apiRequest('/api/places/search', {
        method: 'POST',
        body,
      });
      const list = data.places || [];
      setPlaces(list);
      setProviderUsed(data.provider || 'Google Maps Places API');
      setSelectedPlace(list[0] || null);
    } catch (err) {
      setError(err.message);
      setPlaces([]);
    } finally {
      setLoading(false);
    }
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    runSearch(query);
  }

  function handleNearMe() {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setLoading(true);
    setError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nearQuery = category === 'interior' ? 'interior design studio' : 'plant nursery garden center';
        setQuery(nearQuery);
        runSearch(nearQuery, {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
      },
      (geoErr) => {
        setLoading(false);
        setError(`Could not access location: ${geoErr.message}`);
      },
      { timeout: 10000 }
    );
  }

  async function handleSavePlace(place) {
    try {
      const data = await apiRequest('/api/places/saved', {
        method: 'POST',
        body: { ...place, category },
      });
      setSavedIds((prev) => new Set([...prev, place.id]));
      setSaveMessage(data.message);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
        <div>
          <h2 style={{ marginBottom: '0.25rem' }}>{title}</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>{subtitle}</p>
        </div>
        <span className={`tag ${statusInfo.configured ? 'tag-green' : 'tag-terracotta'}`}>
          {statusInfo.configured === null
            ? 'Checking Google Places API...'
            : statusInfo.configured
            ? `${providerUsed || statusInfo.provider} Active`
            : 'API Key Required in server/.env'}
        </span>
      </div>

      {statusInfo.configured === false && (
        <div
          style={{
            padding: '1rem',
            borderRadius: '10px',
            background: 'var(--terracotta-soft)',
            border: '1px solid #ecc6b8',
            marginBottom: '1.25rem',
            fontSize: '0.9rem',
          }}
        >
          <strong>Setup Required for Live Google Places Results:</strong> Add{' '}
          <code>GOOGLE_MAPS_API_KEY=your_key</code> to <code>server/.env</code> (with{' '}
          <strong>Places API (New)</strong> enabled in Google Cloud Console) and restart the server.
          Requests stay server-side via <code>/api/places/search</code> so your key is never exposed
          to the browser.
        </div>
      )}

      <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '0.85rem' }}>
        <div style={{ flex: '1 1 260px', position: 'relative' }}>
          <Search
            size={16}
            style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}
          />
          <input
            type="text"
            className="form-control"
            style={{ paddingLeft: '2.2rem' }}
            placeholder={
              category === 'interior'
                ? 'Search interior studios (e.g. interior designer in Mumbai)'
                : 'Search nurseries (e.g. plant nursery in Hassan)'
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Searching...' : 'Search Google Places'}
        </button>
        <button type="button" className="btn btn-outline" onClick={handleNearMe} disabled={loading}>
          <Navigation size={15} /> Near Me
        </button>
      </form>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.25rem' }}>
        {quickCities.map((cityName) => {
          const cityQuery =
            category === 'interior'
              ? `interior design studio in ${cityName}`
              : `plant nursery in ${cityName}`;
          return (
            <button
              key={cityName}
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setQuery(cityQuery);
                runSearch(cityQuery);
              }}
            >
              {cityName}
            </button>
          );
        })}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {saveMessage && (
        <div className="alert alert-success">
          <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          {saveMessage}
        </div>
      )}

      {places.length > 0 && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: '0.85rem', maxHeight: '540px', overflowY: 'auto', paddingRight: '0.25rem' }}>
            {places.map((place) => {
              const isSelected = selectedPlace?.id === place.id;
              const isSaved = savedIds.has(place.id);
              return (
                <div
                  key={place.id}
                  onClick={() => setSelectedPlace(place)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedPlace(place);
                  }}
                  style={{
                    padding: '0.95rem',
                    borderRadius: '10px',
                    border: `1px solid ${isSelected ? 'var(--forest)' : 'var(--border)'}`,
                    background: isSelected ? 'var(--forest-soft)' : 'var(--surface)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <strong style={{ fontSize: '1rem' }}>{place.name}</strong>
                    {place.rating != null && (
                      <span className="tag tag-green" style={{ whiteSpace: 'nowrap' }}>
                        <Star size={12} fill="currentColor" /> {place.rating} ({place.userRatingCount})
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--muted)', margin: '0.35rem 0' }}>
                    <MapPin size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    {place.address}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginTop: '0.5rem' }}>
                    {place.openNow !== null && (
                      <span className={`tag ${place.openNow ? 'tag-green' : 'tag-terracotta'}`}>
                        {place.openNow ? 'Open Now' : 'Closed'}
                      </span>
                    )}
                    {place.phone && (
                      <span style={{ fontSize: '0.82rem', color: 'var(--ink)' }}>
                        <Phone size={12} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                        {place.phone}
                      </span>
                    )}
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      style={{ marginLeft: 'auto' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSavePlace(place);
                      }}
                    >
                      <Bookmark size={13} /> {isSaved ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {selectedPlace && (
            <div style={{ border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden', background: 'var(--surface-alt)' }}>
              {selectedPlace.photoUrl && (
                <img
                  src={selectedPlace.photoUrl}
                  alt={selectedPlace.name}
                  style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }}
                />
              )}
              <div style={{ padding: '1rem' }}>
                <h3 style={{ marginBottom: '0.35rem' }}>{selectedPlace.name}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginBottom: '0.75rem' }}>
                  {selectedPlace.address}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
                  <a
                    href={buildGoogleMapsLink(selectedPlace)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <ExternalLink size={14} /> Open in Google Maps
                  </a>
                  {selectedPlace.websiteUri && (
                    <a
                      href={selectedPlace.websiteUri}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      Website
                    </a>
                  )}
                </div>
                <iframe
                  title={`Map for ${selectedPlace.name}`}
                  src={buildGoogleMapEmbedUrl(selectedPlace)}
                  width="100%"
                  height="240"
                  style={{ border: 0, borderRadius: '8px', display: 'block' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
