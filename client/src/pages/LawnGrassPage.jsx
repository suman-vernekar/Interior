import { useEffect, useState } from 'react';
import { Calculator } from 'lucide-react';
import GardeningSubnav from '../components/GardeningSubnav.jsx';
import { ArchitecturalThumbnail } from '../components/ArtworkVisual.jsx';
import { apiRequest } from '../api.js';

export default function LawnGrassPage() {
  const [grassTypes, setGrassTypes] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState('kentucky');
  const [areaSqFt, setAreaSqFt] = useState('250');
  const [calculatedCost, setCalculatedCost] = useState(2000);
  const [calcError, setCalcError] = useState('');

  useEffect(() => {
    apiRequest('/api/gardening/grass-types')
      .then((data) => {
        const list = data.grassTypes || [];
        setGrassTypes(list);
        if (list.length > 0) {
          setSelectedSlug(list[0].slug);
          setCalculatedCost(250 * list[0].costPerSqFt);
        }
      })
      .catch(() => {});
  }, []);

  const activeGrass = grassTypes.find((g) => g.slug === selectedSlug) || grassTypes[0];

  function handleCalculate(e) {
    e.preventDefault();
    const numericArea = Number(areaSqFt);
    if (!Number.isFinite(numericArea) || numericArea <= 0) {
      setCalcError('Please enter a valid positive area in square feet.');
      return;
    }
    setCalcError('');
    setCalculatedCost(numericArea * (activeGrass?.costPerSqFt || 0));
  }

  return (
    <>
      <GardeningSubnav />

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h1>Lawn Grass Types &amp; Cost Calculator</h1>
            <p>Choose the right grass variety for your climate and calculate total installation cost.</p>
          </div>

          <div className="card" style={{ maxWidth: '680px', margin: '0 auto 2.5rem', background: 'var(--forest-soft)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Calculator size={20} color="var(--forest)" />
              <h2>Interactive Grass Cost Calculator</h2>
            </div>

            {calcError && <div className="alert alert-error">{calcError}</div>}

            <form onSubmit={handleCalculate} className="grid-2" style={{ alignItems: 'end' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="grass-select">Grass Variety</label>
                <select
                  id="grass-select"
                  className="form-control"
                  value={selectedSlug}
                  onChange={(e) => {
                    const slug = e.target.value;
                    setSelectedSlug(slug);
                    const g = grassTypes.find((item) => item.slug === slug);
                    if (g && Number(areaSqFt) > 0) {
                      setCalculatedCost(Number(areaSqFt) * g.costPerSqFt);
                    }
                  }}
                >
                  {grassTypes.map((g) => (
                    <option key={g.slug} value={g.slug}>
                      {g.name} (₹{g.costPerSqFt}/sq.ft.)
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="grass-area">Lawn Area (sq. ft.)</label>
                <input
                  id="grass-area"
                  className="form-control"
                  type="number"
                  min="1"
                  value={areaSqFt}
                  onChange={(e) => setAreaSqFt(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Calculate Cost
              </button>

              <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--forest)' }}>
                Total: ₹{Number(calculatedCost).toLocaleString('en-IN')}
              </div>
            </form>
          </div>

          <div className="grid-2">
            {grassTypes.map((grass, idx) => (
              <article key={grass.slug} className="card">
                <ArchitecturalThumbnail category="lawn" label={grass.season} index={idx + 1} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', marginBottom: '0.5rem' }}>
                  <h3>{grass.name}</h3>
                  <span className="tag tag-green">₹{grass.costPerSqFt} / sq.ft.</span>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginBottom: '0.75rem' }}>
                  <strong>Optimal Temp:</strong> {grass.optimalTemp} &bull; {grass.climate}
                </p>

                <ul style={{ paddingLeft: '1.15rem', fontSize: '0.88rem', color: 'var(--muted)', display: 'grid', gap: '0.3rem', marginBottom: '1rem' }}>
                  <li><strong>Cold:</strong> {grass.tolerance.cold}</li>
                  <li><strong>Heat:</strong> {grass.tolerance.heat}</li>
                  <li><strong>Shade:</strong> {grass.tolerance.shade}</li>
                </ul>

                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setSelectedSlug(grass.slug);
                    const area = Number(areaSqFt) > 0 ? Number(areaSqFt) : 250;
                    setCalculatedCost(area * grass.costPerSqFt);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Select in Calculator
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
