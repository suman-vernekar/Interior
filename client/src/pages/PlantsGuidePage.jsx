import { Link } from 'react-router-dom';
import GardeningSubnav from '../components/GardeningSubnav.jsx';
import { ArchitecturalThumbnail } from '../components/ArtworkVisual.jsx';

const AESTHETIC_PLANTS = [
  {
    name: 'Roses',
    description: 'Timeless and available in many colors and varieties, perfect for any garden.',
    care: 'Full sun (6+ hrs) and well-draining loamy soil.',
  },
  {
    name: 'Lavender',
    description: 'Offers a fragrant and calming appeal with its soft purple flowers.',
    care: 'Low water once established; thrives in sunny borders.',
  },
  {
    name: 'Hydrangeas',
    description: 'Large blooms in a range of colors that naturally shift with soil pH.',
    care: 'Morning sun, afternoon shade, and consistent moisture.',
  },
  {
    name: 'Peonies',
    description: 'Big, lush blooms that bring classic elegance to romantic gardens.',
    care: 'Rich organic compost and sheltered wind protection.',
  },
  {
    name: 'Dahlias',
    description: 'Known for their intricate petal patterns and vibrant seasonal colors.',
    care: 'Full sun and regular deadheading for continuous blooms.',
  },
];

export default function PlantsGuidePage() {
  return (
    <>
      <GardeningSubnav />

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h1>Aesthetic Plants for Your Garden</h1>
            <p>
              Transform any courtyard or balcony into a lush, visually stunning space with classic
              flowering perennials.
            </p>
          </div>

          <div className="grid-3">
            {AESTHETIC_PLANTS.map((plant, idx) => (
              <article key={plant.name} className="card">
                <ArchitecturalThumbnail category="floral" label={plant.name} index={idx + 1} />
                <h3 style={{ margin: '1rem 0 0.4rem' }}>{plant.name}</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.92rem', marginBottom: '0.6rem' }}>
                  {plant.description}
                </p>
                <p style={{ fontSize: '0.84rem', color: 'var(--forest)', fontWeight: 500 }}>
                  Care Tip: {plant.care}
                </p>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
            <Link to="/gardening/marketplace" className="btn btn-primary">
              Browse or Sell Plants in Marketplace
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
