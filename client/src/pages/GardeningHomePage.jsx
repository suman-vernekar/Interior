import { Link } from 'react-router-dom';
import { Calculator, MapPin, ShoppingBag, Sprout } from 'lucide-react';
import GardeningSubnav from '../components/GardeningSubnav.jsx';
import GooglePlacesFinder from '../components/GooglePlacesFinder.jsx';
import OSMNurseryFinder from '../components/OSMNurseryFinder.jsx';

const COMPARISON_ROWS = [
  ['Aesthetic Feel', 'Soft, cool, and natural', 'Consistent but artificial'],
  ['Maintenance', 'High (watering, mowing)', 'Low (occasional rinsing)'],
  ['Environmental Impact', 'Positive (oxygen, habitats)', 'Negative (non-biodegradable)'],
  ['Durability', 'Susceptible to heavy wear', 'Highly durable'],
  ['Cost', 'Ongoing maintenance expenses', 'High initial cost, low upkeep'],
];

export default function GardeningHomePage() {
  return (
    <>
      <GardeningSubnav />

      <section className="hero-banner garden-theme">
        <div className="container hero-content">
          <span className="hero-eyebrow">Heritage Gardening Blog &amp; Tools</span>
          <h1>Discover Tips, Turf Calculators &amp; Local Nurseries</h1>
          <p>
            Gardening connects your home with nature, enhances curb appeal, and creates peaceful
            outdoor retreats. Explore lawn grass comparisons, calculate turf costs, find nurseries,
            and trade plants in the community marketplace.
          </p>
          <div className="hero-actions">
            <Link to="/gardening/lawn" className="btn btn-terracotta">
              <Calculator size={17} /> Lawn Cost Calculator
            </Link>
            <Link to="/gardening/nurseries" className="btn btn-outline">
              <MapPin size={17} /> Find Nurseries
            </Link>
            <Link to="/gardening/marketplace" className="btn btn-outline">
              <ShoppingBag size={17} /> Plant Marketplace
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <Sprout size={20} color="var(--forest)" />
              <h2>About Home Gardening</h2>
            </div>
            <p style={{ color: 'var(--muted)' }}>
              Home gardens enhance property value, cool surrounding microclimates, and inspire
              neighborhood greenery. Whether you prefer warm-season Bermuda lawns, fragrant rose
              beds, or minimalist courtyard planters, thoughtful planning makes upkeep effortless.
            </p>
          </div>

          <div className="section-header" style={{ marginBottom: '1.5rem' }}>
            <h2>Natural Grass vs. Artificial Turf</h2>
            <p>Compare maintenance, sustainability, and long-term cost before choosing your lawn.</p>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Natural Grass</th>
                  <th>Artificial Turf</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map(([feature, natural, artificial]) => (
                  <tr key={feature}>
                    <td><strong>{feature}</strong></td>
                    <td>{natural}</td>
                    <td>{artificial}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid-2" style={{ marginTop: '2rem' }}>
            <div className="card">
              <h3 style={{ marginBottom: '0.5rem' }}>Natural Grass Highlights</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.93rem', marginBottom: '0.75rem' }}>
                Warm-season varieties (Bermudagrass, Zoysia, St. Augustine) thrive in sunny warm
                climates, while cool-season grasses (Kentucky Bluegrass, Tall Fescue) excel in
                milder or shaded yards.
              </p>
              <Link to="/gardening/lawn" className="btn btn-primary btn-sm">
                Estimate Lawn Cost
              </Link>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: '0.5rem' }}>Artificial Turf Highlights</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.93rem', marginBottom: '0.75rem' }}>
                Nylon turf resists heavy foot traffic while Polyethylene turf offers a softer,
                realistic blade texture suited for play areas and covered balconies.
              </p>
              <Link to="/gardening/tips" className="btn btn-outline btn-sm">
                Read Home Style Tips
              </Link>
            </div>
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <GooglePlacesFinder
              category="nursery"
              title="Find Nearby Nurseries via Google Maps Places API"
              subtitle="Search live nurseries and garden supply centers by city or your current GPS location."
              defaultQuery="plant nursery in Hassan"
              quickCities={['Hassan', 'Bengaluru', 'Mumbai', 'New Delhi']}
            />
          </div>
        </div>
      </section>

      {/* OpenStreetMap Nursery Finder */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px 60px' }}>
        <OSMNurseryFinder category="nursery" title="OpenStreetMap Nursery Finder — Free & Open" />
      </section>
    </>
  );
}
