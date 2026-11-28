import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, Upload } from 'lucide-react';
import InteriorSubnav from '../components/InteriorSubnav.jsx';
import AddressAutocomplete from '../components/AddressAutocomplete.jsx';
import { apiRequest } from '../api.js';

const APARTMENT_TYPES = ['1BHK', '2BHK', '3BHK', '4BHK', '5BHK+'];

export default function HomeEstimateWizardPage() {
  const [step, setStep] = useState(1);
  const [apartmentType, setApartmentType] = useState('2BHK');
  const [extraDiningCount, setExtraDiningCount] = useState(0);
  const [rooms, setRooms] = useState([
    { roomName: 'Bedroom 1', width: '12', height: '14', file: null },
    { roomName: 'Hall', width: '16', height: '18', file: null },
    { roomName: 'Kitchen', width: '10', height: '12', file: null },
  ]);
  const [contact, setContact] = useState({
    firstName: '',
    email: '',
    phoneCode: '+91',
    phone: '',
    propertyAddress: '',
    whatsappUpdates: true,
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  function addBedroom() {
    const count = rooms.filter((r) => r.roomName.startsWith('Bedroom')).length + 1;
    setRooms([...rooms, { roomName: `Bedroom ${count}`, width: '12', height: '12', file: null }]);
  }

  function addOtherRoom() {
    setRooms([...rooms, { roomName: 'Study / Pooja Room', width: '10', height: '10', file: null }]);
  }

  function updateRoom(index, field, value) {
    setRooms(rooms.map((r, i) => (i === index ? { ...r, [field]: value } : r)));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('apartmentType', apartmentType);
      formData.append('extraDiningCount', String(extraDiningCount));

      let uploadIdx = 0;
      const serializedRooms = rooms.map((room) => {
        if (room.file) {
          formData.append('roomImages', room.file);
          const idx = uploadIdx++;
          return { roomName: room.roomName, width: Number(room.width), height: Number(room.height), fileIndex: idx };
        }
        return { roomName: room.roomName, width: Number(room.width), height: Number(room.height), fileIndex: -1 };
      });

      formData.append('rooms', JSON.stringify(serializedRooms));
      formData.append('contact', JSON.stringify(contact));

      const data = await apiRequest('/api/interior/estimates', {
        method: 'POST',
        body: formData,
      });
      setResult(data.estimate);
      setStep(5);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <InteriorSubnav />

      <section className="page-section">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="section-header">
            <h1>Full Home Interior Estimator</h1>
            <p>Step {Math.min(step, 4)} of 4 — Configure your home dimensions for an instant estimate.</p>
          </div>

          <div className="progress-track" style={{ marginBottom: '1.75rem' }}>
            <div className="progress-fill" style={{ width: `${Math.min(step, 4) * 25}%` }} />
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {step === 1 && (
            <div className="card">
              <h2 style={{ marginBottom: '1rem' }}>1. Select Your Apartment Type</h2>
              <div className="form-group">
                <label htmlFor="apt-type">Apartment Configuration</label>
                <select
                  id="apt-type"
                  className="form-control"
                  value={apartmentType}
                  onChange={(e) => setApartmentType(e.target.value)}
                >
                  {APARTMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <button type="button" className="btn btn-primary" onClick={() => setStep(2)}>
                Save &amp; Next
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="card">
              <h2 style={{ marginBottom: '1rem' }}>2. Other / Dining Rooms</h2>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem',
                  background: 'var(--surface-alt)',
                  borderRadius: '10px',
                  marginBottom: '1.5rem',
                }}
              >
                <span style={{ fontWeight: 600 }}>Additional Dining or Utility Rooms</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setExtraDiningCount((c) => Math.max(0, c - 1))}
                  >
                    <Minus size={16} />
                  </button>
                  <strong style={{ minWidth: '24px', textAlign: 'center' }}>{extraDiningCount}</strong>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setExtraDiningCount((c) => c + 1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
                  Back
                </button>
                <button type="button" className="btn btn-primary" onClick={() => setStep(3)}>
                  Save &amp; Next
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="card">
              <h2 style={{ marginBottom: '1rem' }}>3. Room Dimensions &amp; Optional Photos</h2>
              <div className="grid-2" style={{ marginBottom: '1.25rem' }}>
                {rooms.map((room, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '1rem',
                      borderRadius: '10px',
                      border: '1px solid var(--border)',
                      background: idx % 2 === 0 ? '#f6faf8' : '#fcf8f3',
                    }}
                  >
                    <div className="form-group">
                      <label>Room Name</label>
                      <input
                        className="form-control"
                        type="text"
                        value={room.roomName}
                        onChange={(e) => updateRoom(idx, 'roomName', e.target.value)}
                      />
                    </div>
                    <div className="grid-2">
                      <div className="form-group">
                        <label>Width (ft)</label>
                        <input
                          className="form-control"
                          type="number"
                          min="1"
                          value={room.width}
                          onChange={(e) => updateRoom(idx, 'width', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Length (ft)</label>
                        <input
                          className="form-control"
                          type="number"
                          min="1"
                          value={room.height}
                          onChange={(e) => updateRoom(idx, 'height', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Upload size={14} /> Upload Room Photo (Optional)
                      </label>
                      <input
                        className="form-control"
                        type="file"
                        accept="image/*"
                        onChange={(e) => updateRoom(idx, 'file', e.target.files?.[0] || null)}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <button type="button" className="btn btn-outline btn-sm" onClick={addBedroom}>
                  + Add Bedroom
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={addOtherRoom}>
                  + Add Other Room
                </button>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setStep(2)}>
                  Back
                </button>
                <button type="button" className="btn btn-primary" onClick={() => setStep(4)}>
                  Next: Your Details
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="card">
              <h2 style={{ marginBottom: '1rem' }}>4. Your Estimate Is Almost Ready</h2>
              <form onSubmit={handleSubmit}>
                <div className="grid-2">
                  <div className="form-group">
                    <label htmlFor="est-fname">First Name (letters only)</label>
                    <input
                      id="est-fname"
                      className="form-control"
                      type="text"
                      value={contact.firstName}
                      onChange={(e) => setContact({ ...contact, firstName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="est-email">Email</label>
                    <input
                      id="est-email"
                      className="form-control"
                      type="email"
                      value={contact.email}
                      onChange={(e) => setContact({ ...contact, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid-2">
                  <div className="form-group">
                    <label htmlFor="est-phone">10-Digit Phone Number</label>
                    <input
                      id="est-phone"
                      className="form-control"
                      type="tel"
                      pattern="[0-9]{10}"
                      placeholder="9876543210"
                      value={contact.phone}
                      onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="est-prop">Property Address</label>
                    <AddressAutocomplete
                      id="est-prop"
                      placeholder="City / Locality"
                      value={contact.propertyAddress}
                      onChange={(val) => setContact({ ...contact, propertyAddress: val })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input
                    id="est-wa"
                    type="checkbox"
                    checked={contact.whatsappUpdates}
                    onChange={(e) => setContact({ ...contact, whatsappUpdates: e.target.checked })}
                  />
                  <label htmlFor="est-wa" style={{ margin: 0, fontWeight: 500 }}>
                    Send me updates on WhatsApp
                  </label>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button type="button" className="btn btn-outline" onClick={() => setStep(3)}>
                    Back
                  </button>
                  <button type="submit" className="btn btn-terracotta" disabled={submitting}>
                    {submitting ? 'Calculating...' : 'Generate & Save Estimate'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {step === 5 && result && (
            <div className="card" style={{ textAlign: 'center' }}>
              <CheckCircle2 size={40} color="var(--forest)" style={{ marginBottom: '0.75rem' }} />
              <h2>Here&apos;s Your Full Home Interior Estimate!</h2>
              <p style={{ color: 'var(--muted)', margin: '0.5rem 0 1.25rem' }}>
                Saved for {result.contact.firstName} ({result.apartmentType}, {result.rooms.length} rooms).
              </p>

              <div
                style={{
                  display: 'inline-block',
                  padding: '1.25rem 2.25rem',
                  borderRadius: '12px',
                  background: 'var(--forest-soft)',
                  color: 'var(--forest)',
                  fontSize: '1.85rem',
                  fontWeight: 700,
                  marginBottom: '1rem',
                }}
              >
                ₹{result.minEstimateLakh}L – ₹{result.maxEstimateLakh}L*
              </div>

              <p style={{ fontSize: '0.84rem', color: 'var(--muted)', maxWidth: '580px', margin: '0 auto 1.5rem' }}>
                *Indicative range based on apartment configuration, room area, and finish level. Final
                pricing depends on material choices and civil scope.
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/interior/book" className="btn btn-terracotta">
                  Book Consultation
                </Link>
                <Link to="/dashboard" className="btn btn-outline">
                  View Saved Estimates
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
