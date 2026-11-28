import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Trash2 } from 'lucide-react';
import { apiRequest } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState({
    estimates: [],
    kitchenEstimates: [],
    consultations: [],
    contacts: [],
    savedPlaces: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      apiRequest('/api/interior/estimates'),
      apiRequest('/api/interior/kitchen-estimates'),
      apiRequest('/api/interior/consultations'),
      apiRequest('/api/contacts'),
      apiRequest('/api/places/saved'),
    ])
      .then(([est, kit, con, msg, places]) => {
        setData({
          estimates: est.estimates || [],
          kitchenEstimates: kit.kitchenEstimates || [],
          consultations: con.consultations || [],
          contacts: msg.contacts || [],
          savedPlaces: places.places || [],
        });
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  async function removeSavedPlace(placeId) {
    try {
      await apiRequest(`/api/places/saved/${encodeURIComponent(placeId)}`, { method: 'DELETE' });
      setData((prev) => ({
        ...prev,
        savedPlaces: prev.savedPlaces.filter((p) => p.placeId !== placeId),
      }));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1>Saved Estimates &amp; Inquiries</h1>
          <p>
            {user
              ? `Signed in as ${user.firstName} ${user.lastName} (${user.email}).`
              : 'Showing recent submissions persisted in MongoDB.'}
          </p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {loading ? (
          <p style={{ textAlign: 'center', color: 'var(--muted)' }}>Loading MongoDB records...</p>
        ) : (
          <div style={{ display: 'grid', gap: '2rem' }}>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2>Saved Google Maps Places ({data.savedPlaces.length})</h2>
                <Link to="/gardening/nurseries" className="btn btn-primary btn-sm">
                  Explore Nurseries
                </Link>
              </div>
              {data.savedPlaces.length === 0 ? (
                <p style={{ color: 'var(--muted)' }}>No saved nurseries or interior studios yet.</p>
              ) : (
                <div className="grid-2">
                  {data.savedPlaces.map((place) => (
                    <div key={place.placeId} style={{ padding: '1rem', borderRadius: '10px', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
                      <div>
                        <strong>{place.name}</strong>
                        <div style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>{place.address}</div>
                        {place.googleMapsUri && (
                          <a href={place.googleMapsUri} target="_blank" rel="noreferrer" style={{ fontSize: '0.84rem', color: 'var(--forest)', fontWeight: 600 }}>
                            <ExternalLink size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                            Open in Google Maps
                          </a>
                        )}
                      </div>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        aria-label={`Remove ${place.name}`}
                        onClick={() => removeSavedPlace(place.placeId)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2>Full Home Interior Estimates ({data.estimates.length})</h2>
                <Link to="/interior/estimate" className="btn btn-primary btn-sm">
                  + New Estimate
                </Link>
              </div>
              {data.estimates.length === 0 ? (
                <p style={{ color: 'var(--muted)' }}>No home estimates saved yet.</p>
              ) : (
                <div className="grid-2">
                  {data.estimates.map((est) => (
                    <div key={est._id} style={{ padding: '1rem', borderRadius: '10px', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                        <strong>{est.apartmentType} — {est.contact.firstName}</strong>
                        <span className="tag tag-green">₹{est.minEstimateLakh}L – ₹{est.maxEstimateLakh}L</span>
                      </div>
                      <div style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>
                        {est.rooms.length} rooms &bull; {est.contact.propertyAddress}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2>Modular Kitchen Estimates ({data.kitchenEstimates.length})</h2>
                <Link to="/interior/kitchen-estimate" className="btn btn-terracotta btn-sm">
                  + New Kitchen Quote
                </Link>
              </div>
              {data.kitchenEstimates.length === 0 ? (
                <p style={{ color: 'var(--muted)' }}>No kitchen estimates saved yet.</p>
              ) : (
                <div className="grid-2">
                  {data.kitchenEstimates.map((kit) => (
                    <div key={kit._id} style={{ padding: '1rem', borderRadius: '10px', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                        <strong>{kit.layout} ({kit.packageTier})</strong>
                        <span className="tag tag-terracotta">₹{kit.minEstimateLakh}L – ₹{kit.maxEstimateLakh}L</span>
                      </div>
                      <div style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>
                        {kit.measurementA} ft + {kit.measurementB} ft &bull; {kit.contact.name} ({kit.contact.property})
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid-2">
              <div className="card">
                <h2 style={{ marginBottom: '1rem' }}>Consultations ({data.consultations.length})</h2>
                {data.consultations.length === 0 ? (
                  <p style={{ color: 'var(--muted)' }}>No consultations booked yet.</p>
                ) : (
                  <div style={{ display: 'grid', gap: '0.75rem' }}>
                    {data.consultations.map((c) => (
                      <div key={c._id} style={{ padding: '0.85rem', borderRadius: '8px', background: 'var(--surface-alt)' }}>
                        <strong>{c.name}</strong> ({c.mobile})
                        <div style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>{c.property}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="card">
                <h2 style={{ marginBottom: '1rem' }}>Contact Messages ({data.contacts.length})</h2>
                {data.contacts.length === 0 ? (
                  <p style={{ color: 'var(--muted)' }}>No contact messages yet.</p>
                ) : (
                  <div style={{ display: 'grid', gap: '0.75rem' }}>
                    {data.contacts.map((m) => (
                      <div key={m._id} style={{ padding: '0.85rem', borderRadius: '8px', background: 'var(--surface-alt)' }}>
                        <strong>{m.name}</strong> &bull; {m.email}
                        <div style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>{m.message}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
