import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import InteriorSubnav from '../components/InteriorSubnav.jsx';
import { ArchitecturalThumbnail } from '../components/ArtworkVisual.jsx';
import { apiRequest } from '../api.js';

export default function DesignCatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTopic = searchParams.get('topic') || 'living-room';

  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/api/interior/catalog')
      .then((data) => setCategories(data.categories || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const currentCategory = categories.find((c) => c.slug === activeTopic) || categories[0];
  const filteredDesigns = (currentCategory?.designs || []).filter((item) =>
    item.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <InteriorSubnav />

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h1>{currentCategory ? currentCategory.bannerTitle : 'Design Ideas'}</h1>
            <p>
              {currentCategory
                ? currentCategory.subtitle
                : 'Explore inspiration across modular kitchens, bedrooms, living rooms, wardrobes, and more.'}
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              justifyContent: 'center',
              marginBottom: '1.5rem',
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                className={`btn btn-sm ${
                  currentCategory?.slug === cat.slug ? 'btn-terracotta' : 'btn-outline'
                }`}
                onClick={() => setSearchParams({ topic: cat.slug })}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div style={{ maxWidth: '420px', margin: '0 auto 2rem', position: 'relative' }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}
            />
            <input
              type="text"
              className="form-control"
              style={{ paddingLeft: '2.2rem' }}
              placeholder={`Filter ${currentCategory?.name || 'room'} designs...`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {loading ? (
            <p style={{ textAlign: 'center', color: 'var(--muted)' }}>Loading catalog...</p>
          ) : (
            <div className="grid-3">
              {filteredDesigns.map((design) => (
                <article key={design.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <ArchitecturalThumbnail
                    category={currentCategory.slug}
                    label={currentCategory.name}
                    index={design.id}
                  />
                  <h3 style={{ fontSize: '1.03rem', lineHeight: 1.4 }}>{design.title}</h3>
                  <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--forest)' }}>
                      ₹{design.price.toLocaleString('en-IN')}
                    </span>
                    <Link
                      to={`/interior/book?design=${encodeURIComponent(design.title)}`}
                      className="btn btn-terracotta btn-sm"
                    >
                      Get Quote
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
