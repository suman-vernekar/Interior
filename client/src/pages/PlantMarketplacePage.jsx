import { useEffect, useState } from 'react';
import { PlusCircle, ShoppingBag, Trash2, CheckCircle2 } from 'lucide-react';
import GardeningSubnav from '../components/GardeningSubnav.jsx';
import { ArchitecturalThumbnail } from '../components/ArtworkVisual.jsx';
import { apiRequest } from '../api.js';

export default function PlantMarketplacePage() {
  const [plants, setPlants] = useState([]);
  const [showSellForm, setShowSellForm] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    name: '',
    price: '',
    category: 'Flowering',
    description: '',
    sellerName: '',
    plantImage: null,
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const [cartNotice, setCartNotice] = useState('');

  async function loadPlants(query = '') {
    const qs = query ? `?search=${encodeURIComponent(query)}` : '';
    const data = await apiRequest(`/api/gardening/plants${qs}`);
    setPlants(data.plants || []);
  }

  useEffect(() => {
    loadPlants().catch((err) => setStatus({ type: 'error', text: err.message }));
  }, []);

  async function handleSellSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });
    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('price', form.price);
      formData.append('category', form.category);
      formData.append('description', form.description);
      if (form.sellerName) formData.append('sellerName', form.sellerName);
      if (form.plantImage) formData.append('plantImage', form.plantImage);

      const data = await apiRequest('/api/gardening/plants', {
        method: 'POST',
        body: formData,
      });

      setStatus({ type: 'success', text: data.message });
      setForm({ name: '', price: '', category: 'Flowering', description: '', sellerName: '', plantImage: null });
      setShowSellForm(false);
      await loadPlants(search);
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    try {
      await apiRequest(`/api/gardening/plants/${id}`, { method: 'DELETE' });
      setPlants((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  }

  return (
    <>
      <GardeningSubnav />

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h1>Plant Store — Buy &amp; Sell Plants</h1>
            <p>Browse nursery &amp; community listings stored in MongoDB, or upload your own plant for sale.</p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flex: 1, maxWidth: '420px' }}>
              <input
                type="text"
                className="form-control"
                placeholder="Search plants..."
                value={search}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearch(val);
                  loadPlants(val).catch(() => {});
                }}
              />
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setShowSellForm((s) => !s)}
            >
              <PlusCircle size={17} /> {showSellForm ? 'Close Sell Form' : 'Sell a Plant'}
            </button>
          </div>

          {status.text && (
            <div className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-error'}`}>
              {status.type === 'success' && <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />}
              {status.text}
            </div>
          )}

          {cartNotice && (
            <div className="alert alert-success">
              {cartNotice}
            </div>
          )}

          {showSellForm && (
            <div className="card" style={{ maxWidth: '640px', margin: '0 auto 2rem' }}>
              <h2 style={{ marginBottom: '1rem' }}>List a Plant for Sale</h2>
              <form onSubmit={handleSellSubmit}>
                <div className="grid-2">
                  <div className="form-group">
                    <label htmlFor="plant-name">Plant Name</label>
                    <input
                      id="plant-name"
                      className="form-control"
                      type="text"
                      placeholder="e.g., Monstera Deliciosa"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="plant-price">Price (₹)</label>
                    <input
                      id="plant-price"
                      className="form-control"
                      type="number"
                      min="1"
                      placeholder="350"
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid-2">
                  <div className="form-group">
                    <label htmlFor="plant-cat">Category</label>
                    <select
                      id="plant-cat"
                      className="form-control"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                    >
                      <option value="Flowering">Flowering</option>
                      <option value="Aromatic">Aromatic</option>
                      <option value="Indoor Foliage">Indoor Foliage</option>
                      <option value="Succulent">Succulent</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="plant-seller">Seller / Nursery Name</label>
                    <input
                      id="plant-seller"
                      className="form-control"
                      type="text"
                      placeholder="Optional"
                      value={form.sellerName}
                      onChange={(e) => setForm({ ...form, sellerName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="plant-desc">Description</label>
                  <input
                    id="plant-desc"
                    className="form-control"
                    type="text"
                    placeholder="Pot size, sunlight, care notes..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="plant-image">Plant Image (Optional)</label>
                  <input
                    id="plant-image"
                    className="form-control"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setForm({ ...form, plantImage: e.target.files?.[0] || null })}
                  />
                </div>

                <button type="submit" className="btn btn-terracotta" disabled={submitting}>
                  {submitting ? 'Publishing...' : 'Publish Listing'}
                </button>
              </form>
            </div>
          )}

          <div className="grid-3">
            {plants.map((plant, idx) => (
              <article key={plant._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {plant.imageUrl ? (
                  <img
                    src={plant.imageUrl}
                    alt={plant.name}
                    style={{ width: '100%', height: '155px', objectFit: 'cover', borderRadius: '10px' }}
                  />
                ) : (
                  <ArchitecturalThumbnail category="floral" label={plant.category} index={idx + 1} />
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3>{plant.name}</h3>
                  <span className="tag tag-green">₹{plant.price}</span>
                </div>

                <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{plant.description}</p>
                <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                  Seller: <strong>{plant.sellerName}</strong>
                </div>

                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() =>
                      setCartNotice(`Order inquiry noted for ${plant.name} (₹${plant.price}) from ${plant.sellerName}.`)
                    }
                  >
                    <ShoppingBag size={14} /> Order Plant
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    aria-label={`Remove ${plant.name}`}
                    onClick={() => handleDelete(plant._id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
