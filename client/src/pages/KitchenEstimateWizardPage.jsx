import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import InteriorSubnav from '../components/InteriorSubnav.jsx';
import { KitchenLayoutDiagram } from '../components/ArtworkVisual.jsx';
import AddressAutocomplete from '../components/AddressAutocomplete.jsx';
import { apiRequest } from '../api.js';

const LAYOUTS = ['L-shaped', 'Straight', 'U-shaped', 'Parallel'];
const PACKAGES = [
  { id: 'essentials', title: 'Essentials (₹₹)', desc: 'Essential modular solutions for everyday home needs.' },
  { id: 'premium', title: 'Premium (₹₹₹)', desc: 'Superior finishes and soft-close hardware for enhanced interiors.' },
  { id: 'luxury', title: 'Luxury (₹₹₹₹)', desc: 'High-end bespoke finishes and imported fittings for refined living.' },
];

export default function KitchenEstimateWizardPage() {
  const [step, setStep] = useState(1);
  const [layout, setLayout] = useState('L-shaped');
  const [measurementA, setMeasurementA] = useState('10');
  const [measurementB, setMeasurementB] = useState('8');
  const [packageTier, setPackageTier] = useState('premium');
  const [contact, setContact] = useState({
    name: '',
    email: '',
    phoneCode: '+91',
    phone: '',
    property: '',
    whatsappUpdates: true,
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const data = await apiRequest('/api/interior/kitchen-estimates', {
        method: 'POST',
        body: {
          layout,
          measurementA: Number(measurementA),
          measurementB: Number(measurementB),
          packageTier,
          contact,
        },
      });
      setResult(data.kitchenEstimate);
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
            <h1>Modular Kitchen Cost Estimator</h1>
            <p>Step {Math.min(step, 4)}/4 — Select layout, wall lengths, and finish package.</p>
          </div>

          <div className="progress-track" style={{ marginBottom: '1.75rem' }}>
            <div className="progress-fill" style={{ width: `${Math.min(step, 4) * 25}%` }} />
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {step === 1 && (
            <div className="card">
              <h2 style={{ marginBottom: '1rem' }}>1. Select Kitchen Layout</h2>
              <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
                {LAYOUTS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setLayout(item)}
                    className="card"
                    style={{
                      textAlign: 'center',
                      borderColor: layout === item ? 'var(--accent-purple)' : 'var(--border)',
                      background: layout === item ? '#faf5ff' : 'var(--surface)',
                      boxShadow: 'none',
                    }}
                  >
                    <KitchenLayoutDiagram layout={item} />
                    <div style={{ marginTop: '0.65rem', fontWeight: 700 }}>{item}</div>
                  </button>
                ))}
              </div>
              <button type="button" className="btn btn-primary" onClick={() => setStep(2)}>
                Next: Measurements
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="card">
              <h2 style={{ marginBottom: '1rem' }}>2. Enter Kitchen Wall Measurements (Feet)</h2>
              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="meas-a">Wall A Length (ft)</label>
                  <input
                    id="meas-a"
                    className="form-control"
                    type="number"
                    min="2"
                    value={measurementA}
                    onChange={(e) => setMeasurementA(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="meas-b">Wall B Length (ft)</label>
                  <input
                    id="meas-b"
                    className="form-control"
                    type="number"
                    min="2"
                    value={measurementB}
                    onChange={(e) => setMeasurementB(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
                  Back
                </button>
                <button type="button" className="btn btn-primary" onClick={() => setStep(3)}>
                  Next: Pick Package
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="card">
              <h2 style={{ marginBottom: '1rem' }}>3. Pick Your Package</h2>
              <div style={{ display: 'grid', gap: '0.85rem', marginBottom: '1.5rem' }}>
                {PACKAGES.map((pkg) => (
                  <label
                    key={pkg.id}
                    className="card"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.85rem',
                      cursor: 'pointer',
                      boxShadow: 'none',
                      borderColor: packageTier === pkg.id ? 'var(--accent-purple)' : 'var(--border)',
                      background: packageTier === pkg.id ? '#faf5ff' : 'var(--surface)',
                    }}
                  >
                    <input
                      type="radio"
                      name="packageTier"
                      checked={packageTier === pkg.id}
                      onChange={() => setPackageTier(pkg.id)}
                      style={{ marginTop: '0.35rem' }}
                    />
                    <div>
                      <h3 style={{ fontSize: '1.05rem', marginBottom: '0.2rem' }}>{pkg.title}</h3>
                      <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{pkg.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setStep(2)}>
                  Back
                </button>
                <button type="button" className="btn btn-primary" onClick={() => setStep(4)}>
                  Next: Contact Details
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="card">
              <h2 style={{ marginBottom: '1rem' }}>4. Get Your Kitchen Estimate</h2>
              <form onSubmit={handleSubmit}>
                <div className="grid-2">
                  <div className="form-group">
                    <label htmlFor="kit-name">Name</label>
                    <input
                      id="kit-name"
                      className="form-control"
                      type="text"
                      value={contact.name}
                      onChange={(e) => setContact({ ...contact, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="kit-email">Email</label>
                    <input
                      id="kit-email"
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
                    <label htmlFor="kit-phone">Phone (10 digits)</label>
                    <input
                      id="kit-phone"
                      className="form-control"
                      type="tel"
                      pattern="[0-9]{10}"
                      value={contact.phone}
                      onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="kit-prop">Property Name / City</label>
                    <AddressAutocomplete
                      id="kit-prop"
                      placeholder="Property Name / City"
                      value={contact.property}
                      onChange={(val) => setContact({ ...contact, property: val })}
                      required
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button type="button" className="btn btn-outline" onClick={() => setStep(3)}>
                    Back
                  </button>
                  <button type="submit" className="btn btn-terracotta" disabled={submitting}>
                    {submitting ? 'Saving...' : 'Calculate Kitchen Estimate'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {step === 5 && result && (
            <div className="card" style={{ textAlign: 'center' }}>
              <CheckCircle2 size={40} color="var(--forest)" style={{ marginBottom: '0.75rem' }} />
              <h2>Your Modular Kitchen Estimate Is Ready!</h2>
              <p style={{ color: 'var(--muted)', margin: '0.5rem 0 1.25rem' }}>
                {result.layout} kitchen ({result.measurementA} ft + {result.measurementB} ft) &bull;{' '}
                <strong style={{ textTransform: 'capitalize' }}>{result.packageTier}</strong> package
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
                  marginBottom: '1.5rem',
                }}
              >
                ₹{result.minEstimateLakh}L – ₹{result.maxEstimateLakh}L*
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
                <Link to="/interior/book" className="btn btn-terracotta">
                  Schedule Designer Call
                </Link>
                <Link to="/dashboard" className="btn btn-outline">
                  View Saved Activity
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
