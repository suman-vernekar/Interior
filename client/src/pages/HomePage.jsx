import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Sprout, Send, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../api.js';

export default function HomePage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });
    try {
      const data = await apiRequest('/api/contacts', {
        method: 'POST',
        body: { ...form, source: 'homepage' },
      });
      setStatus({ type: 'success', text: data.message });
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="hero-banner">
        <div className="container hero-content">
          <span className="hero-eyebrow">Heritage Interior &amp; Garden Studio</span>
          <h1>Craft Harmonious Living Spaces — Indoors &amp; Outdoors</h1>
          <p>
            Combining traditional warmth and modern precision across full-home interior design,
            modular kitchens, lawn care planning, local nurseries, and a community plant marketplace.
          </p>
          <div className="hero-actions">
            <Link to="/interior" className="btn btn-terracotta">
              Explore Interior Design <ArrowRight size={17} />
            </Link>
            <Link to="/gardening" className="btn btn-outline">
              Explore Garden Ideas <Sprout size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container grid-2">
          <article className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
              <span className="tag tag-terracotta">
                <Home size={14} /> Interior Design
              </span>
            </div>
            <h2 style={{ marginBottom: '0.75rem' }}>Functional &amp; Aesthetic Spaces</h2>
            <p style={{ color: 'var(--muted)', marginBottom: '1.25rem' }}>
              Interior design blends color, furniture, lighting, and textures to transform every
              room into an inviting space. Browse 80 curated room ideas, estimate full-home or
              modular kitchen costs, and book online consultations.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <Link to="/interior" className="btn btn-terracotta btn-sm">
                Interior Hub
              </Link>
              <Link to="/interior/estimate" className="btn btn-outline btn-sm">
                Home Estimator
              </Link>
              <Link to="/interior/kitchen-estimate" className="btn btn-outline btn-sm">
                Kitchen Calculator
              </Link>
            </div>
          </article>

          <article className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
              <span className="tag tag-green">
                <Sprout size={14} /> Garden Ideas
              </span>
            </div>
            <h2 style={{ marginBottom: '0.75rem' }}>Lush Lawns &amp; Vibrant Gardens</h2>
            <p style={{ color: 'var(--muted)', marginBottom: '1.25rem' }}>
              Transform outdoor areas into peaceful retreats. Compare natural vs. artificial turf,
              calculate lawn grass costs per square foot, locate nurseries in Hassan &amp; Bangalore,
              and buy or sell plants in the marketplace.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <Link to="/gardening" className="btn btn-primary btn-sm">
                Gardening Hub
              </Link>
              <Link to="/gardening/lawn" className="btn btn-outline btn-sm">
                Grass Calculator
              </Link>
              <Link to="/gardening/marketplace" className="btn btn-outline btn-sm">
                Plant Store
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="page-section" style={{ background: 'var(--surface-alt)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '1rem' }}>
            <h2>About Us</h2>
            <p>
              At Heritage Design, we combine tradition and innovation to craft interiors and gardens
              that reflect culture, comfort, and timeless natural beauty.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="page-section">
        <div className="container" style={{ maxWidth: '680px' }}>
          <div className="section-header">
            <h2>Contact Us</h2>
            <p>
              Have a project inquiry or question? Send us a message and it will be saved directly to
              our MongoDB database.
            </p>
          </div>

          <div className="card">
            {status.text && (
              <div className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-error'}`}>
                {status.type === 'success' && <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />}
                {status.text}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  className="form-control"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    id="contact-email"
                    className="form-control"
                    type="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-phone">Your Phone Number</label>
                  <input
                    id="contact-phone"
                    className="form-control"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  className="form-control"
                  rows={4}
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <Send size={16} /> {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
