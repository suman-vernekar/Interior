import { Link } from 'react-router-dom';
import { Calculator, CalendarCheck, Compass, LayoutGrid, Sparkles } from 'lucide-react';
import InteriorSubnav from '../components/InteriorSubnav.jsx';
import { ArchitecturalThumbnail } from '../components/ArtworkVisual.jsx';
import GooglePlacesFinder from '../components/GooglePlacesFinder.jsx';
import OSMNurseryFinder from '../components/OSMNurseryFinder.jsx';

export default function InteriorHomePage() {
  return (
    <>
      <InteriorSubnav />

      <section className="hero-banner interior-theme">
        <div className="container hero-content">
          <span className="hero-eyebrow">Interia Studio</span>
          <h1>Bring Home Beautiful Interiors That Fit Your Budget</h1>
          <p>
            From full-home interior estimations to modular kitchen planning and 80+ curated room
            inspirations across living rooms, bedrooms, kitchens, wardrobes, and pooja spaces.
          </p>
          <div className="hero-actions">
            <Link to="/interior/estimate" className="btn btn-primary">
              <Calculator size={17} /> Full Home Estimator
            </Link>
            <Link to="/interior/kitchen-estimate" className="btn btn-terracotta">
              <Sparkles size={17} /> Kitchen Calculator
            </Link>
            <Link to="/interior/book" className="btn btn-outline">
              <CalendarCheck size={17} /> Talk to a Designer
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>End-to-end interior architecture, execution, and installation tailored to your home.</p>
          </div>

          <div className="grid-3">
            <div className="card">
              <ArchitecturalThumbnail category="living-room" label="Cozy & elegant home spaces" index={1} />
              <h3 style={{ margin: '1rem 0 0.5rem' }}>Residential Design</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>
                Creating cozy and elegant spaces across 1BHK to 5BHK+ residences with custom finishes.
              </p>
            </div>
            <div className="card">
              <ArchitecturalThumbnail category="wardrobe" label="Functional studio layouts" index={2} />
              <h3 style={{ margin: '1rem 0 0.5rem' }}>Office Design</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>
                Enhancing productivity with ergonomic layouts, acoustic zones, and modular storage.
              </p>
            </div>
            <div className="card">
              <ArchitecturalThumbnail category="kitchen" label="Complete space makeovers" index={3} />
              <h3 style={{ margin: '1rem 0 0.5rem' }}>Renovations</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>
                Transforming older interiors with fresh cabinetry, lighting, and modern surface finishes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <h2>Explore Room Catalog &amp; Planning Tools</h2>
            <p>Jump straight into room galleries or run an interactive cost calculation.</p>
          </div>

          <div className="grid-4">
            <Link to="/interior/catalog?topic=living-room" className="card">
              <LayoutGrid size={22} color="var(--terracotta)" />
              <h3 style={{ margin: '0.65rem 0 0.35rem', fontSize: '1.08rem' }}>Living Rooms</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>10 curated ideas from ₹56,137</p>
            </Link>
            <Link to="/interior/catalog?topic=kitchen" className="card">
              <LayoutGrid size={22} color="var(--terracotta)" />
              <h3 style={{ margin: '0.65rem 0 0.35rem', fontSize: '1.08rem' }}>Modular Kitchens</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>10 layouts from ₹393,808</p>
            </Link>
            <Link to="/interior/catalog?topic=master-bedroom" className="card">
              <LayoutGrid size={22} color="var(--terracotta)" />
              <h3 style={{ margin: '0.65rem 0 0.35rem', fontSize: '1.08rem' }}>Master Bedrooms</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>10 suites from ₹92,002</p>
            </Link>
            <Link to="/interior/how-it-works" className="card">
              <Compass size={22} color="var(--forest)" />
              <h3 style={{ margin: '0.65rem 0 0.35rem', fontSize: '1.08rem' }}>5-Step Process</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>See how installation works</p>
            </Link>
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <GooglePlacesFinder
              category="interior"
              title="Explore Interior Experience Centers via Google Maps Places API"
              subtitle="Locate interior design showrooms and studios across Mumbai, New Delhi, Kolkata, and Bengaluru."
              defaultQuery="interior design studio in Bengaluru"
              quickCities={['Mumbai', 'New Delhi', 'Kolkata', 'Bengaluru']}
            />
          </div>
        </div>
      </section>

      {/* OpenStreetMap Interior Studios Finder */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px 60px' }}>
        <OSMNurseryFinder category="interior" title="Find Interior Studios via OpenStreetMap" />
      </section>
    </>
  );
}
