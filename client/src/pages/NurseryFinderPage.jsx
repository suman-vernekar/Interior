import { useEffect, useState } from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import GardeningSubnav from '../components/GardeningSubnav.jsx';
import { ArchitecturalThumbnail } from '../components/ArtworkVisual.jsx';
import GooglePlacesFinder, {
  buildGoogleMapEmbedUrl,
  buildGoogleMapsLink,
} from '../components/GooglePlacesFinder.jsx';
import { apiRequest } from '../api.js';
import OSMNurseryFinder from '../components/OSMNurseryFinder.jsx';

export default function NurseryFinderPage() {
  const [city, setCity] = useState('all');
  const [nurseries, setNurseries] = useState([]);
  const [selectedNursery, setSelectedNursery] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const query = city !== 'all' ? `?city=${encodeURIComponent(city)}` : '';
    setLoading(true);
    apiRequest(`/api/gardening/nurseries${query}`)
      .then((data) => {
        const list = data.nurseries || [];
        setNurseries(list);
        setSelectedNursery(list[0] || null);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [city]);

  return (
    <>
      <GardeningSubnav />

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h1>Nursery Finder &amp; Google Maps Places</h1>
            <p>
              Search real-time plant nurseries using the Google Maps Places API or browse our
              featured partner nurseries in Hassan and Bangalore.
            </p>
          </div>

          <GooglePlacesFinder
            category="nursery"
            title="Live Google Maps Places — Plant Nurseries & Garden Centers"
            subtitle="Search any city or use your current location to find nurseries, ratings, hours, and directions."
            defaultQuery="plant nursery in Bangalore"
            quickCities={['Hassan', 'Bengaluru', 'Mysuru', 'Mumbai']}
          />

          <div className="section-header" style={{ marginTop: '2.5rem', marginBottom: '1.5rem' }}>
            <h2>Featured Partner Nurseries (MongoDB Directory)</h2>
            <p>Local nurseries from our database with embedded Google Map locations.</p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: 'All Cities' },
              { id: 'hassan', label: 'Hassan' },
              { id: 'bangalore', label: 'Bangalore' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`btn btn-sm ${city === item.id ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setCity(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {loading ? (
            <p style={{ textAlign: 'center', color: 'var(--muted)' }}>Loading nurseries...</p>
          ) : (
            <div className="grid-2">
              <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
                {nurseries.map((nursery) => (
                  <button
                    key={nursery.slug}
                    type="button"
                    className="card"
                    onClick={() => setSelectedNursery(nursery)}
                    style={{
                      textAlign: 'left',
                      borderColor: selectedNursery?.slug === nursery.slug ? 'var(--forest)' : 'var(--border)',
                      background: selectedNursery?.slug === nursery.slug ? 'var(--forest-soft)' : 'var(--surface)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                      <h3>{nursery.name}</h3>
                      <span className="tag tag-green">{nursery.cityDisplay}</span>
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginBottom: '0.4rem' }}>
                      <MapPin size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                      {nursery.address}
                    </p>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink)', fontWeight: 600 }}>
                      <Phone size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                      {nursery.phone}
                    </p>
                  </button>
                ))}
              </div>

              {selectedNursery && (
                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
                    <span className="tag tag-green">{selectedNursery.cityDisplay}</span>
                    <a
                      href={buildGoogleMapsLink(selectedNursery)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <ExternalLink size={14} /> Open in Google Maps
                    </a>
                  </div>
                  <h2 style={{ marginBottom: '0.35rem' }}>Welcome to {selectedNursery.name}</h2>
                  <p style={{ color: 'var(--muted)', fontSize: '0.92rem', marginBottom: '1rem' }}>
                    {selectedNursery.specialty}
                  </p>
                  <div style={{ padding: '0.9rem', background: 'var(--surface-alt)', borderRadius: '10px', marginBottom: '1rem', fontSize: '0.9rem' }}>
                    <div><strong>Address:</strong> {selectedNursery.address}</div>
                    <div><strong>Contact:</strong> {selectedNursery.phone}</div>
                  </div>
                  <iframe
                    title={`Google Map for ${selectedNursery.name}`}
                    src={buildGoogleMapEmbedUrl(selectedNursery)}
                    width="100%"
                    height="200"
                    style={{ border: 0, borderRadius: '10px', marginBottom: '1.15rem', display: 'block' }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <h3 style={{ marginBottom: '0.75rem', fontSize: '1.05rem' }}>Collection Highlights</h3>
                  <div className="grid-2">
                    {selectedNursery.galleryItems.map((item, idx) => (
                      <div key={item.title}>
                        <ArchitecturalThumbnail category="nursery" label={item.subtitle} index={idx + 1} />
                        <div style={{ fontWeight: 600, fontSize: '0.88rem', marginTop: '0.35rem' }}>{item.title}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* OpenStreetMap Nursery Finder — free, no API key required */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px 60px' }}>
        <OSMNurseryFinder category="nursery" title="Find Nurseries via OpenStreetMap" />
      </section>
    </>
  );
}
