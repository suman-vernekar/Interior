import GardeningSubnav from '../components/GardeningSubnav.jsx';
import { ArchitecturalThumbnail } from '../components/ArtworkVisual.jsx';

const HOME_STYLES = [
  {
    style: 'Modern House',
    summary: 'Minimalist designs with sleek planters and low-maintenance plants.',
    tips: [
      'Use geometric planters for a clean architectural look.',
      'Opt for drought-tolerant succulents and sculptural cacti.',
      'Include a compact water feature for courtyard tranquility.',
    ],
  },
  {
    style: 'Cottage Style',
    summary: 'Overflowing flower beds and a charming mix of textures and colors.',
    tips: [
      'Plant roses, lavender, and daisies for layered blooms.',
      'Add a wooden bench or climbing rose arbor.',
      'Use winding paths framed with natural stepping stones.',
    ],
  },
  {
    style: 'Traditional Home',
    summary: 'Classic landscaping with trimmed hedges and symmetrical layouts.',
    tips: [
      'Incorporate boxwood or clipped hedges for strong structure.',
      'Use seasonal marigold and jasmine beds for fragrance and color.',
      'Maintain a well-manicured lawn border.',
    ],
  },
];

export default function GardenTipsPage() {
  return (
    <>
      <GardeningSubnav />

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h1>Gardening Tips for Every Home</h1>
            <p>Design your outdoor landscape to complement your home&apos;s architectural style.</p>
          </div>

          <div className="grid-3">
            {HOME_STYLES.map((item, idx) => (
              <article key={item.style} className="card">
                <ArchitecturalThumbnail category="lawn" label={item.style} index={idx + 1} />
                <h3 style={{ margin: '1rem 0 0.4rem' }}>{item.style}</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.92rem', marginBottom: '0.85rem' }}>
                  {item.summary}
                </p>
                <ul style={{ paddingLeft: '1.15rem', color: 'var(--muted)', fontSize: '0.88rem', display: 'grid', gap: '0.35rem' }}>
                  {item.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
