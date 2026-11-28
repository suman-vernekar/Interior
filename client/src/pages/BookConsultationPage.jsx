import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, CalendarCheck } from 'lucide-react';
import InteriorSubnav from '../components/InteriorSubnav.jsx';
import AddressAutocomplete from '../components/AddressAutocomplete.jsx';
import { apiRequest } from '../api.js';

export default function BookConsultationPage() {
  const [searchParams] = useSearchParams();
  const prefilledDesign = searchParams.get('design') || '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    property: prefilledDesign ? `Quote for: ${prefilledDesign}` : '',
    whatsappUpdates: true,
    designTopic: prefilledDesign,
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });
    try {
      const data = await apiRequest('/api/interior/consultations', {
        method: 'POST',
        body: form,
      });
      setStatus({ type: 'success', text: data.message });
      setForm({
        name: '',
        email: '',
        mobile: '',
        property: '',
        whatsappUpdates: true,
        designTopic: '',
      });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <InteriorSubnav />

      <section className="page-section">
        <div className="container" style={{ maxWidth: '620px' }}>
          <div className="section-header">
            <h1>Talk to a Designer</h1>
            <p>Book a free online consultation and get personalised quotes for your interiors.</p>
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
                <label htmlFor="book-name">Name</label>
                <input
                  id="book-name"
                  className="form-control"
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="book-email">Email</label>
                  <input
                    id="book-email"
                    className="form-control"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="book-mobile">Mobile Number (10 digits)</label>
                  <input
                    id="book-mobile"
                    className="form-control"
                    type="tel"
                    pattern="[0-9]{10}"
                    placeholder="9876543210"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="book-prop">Looking For / Property Address</label>
                <AddressAutocomplete
                  id="book-prop"
                  placeholder="e.g., 3BHK Full Home Interior in Bengaluru"
                  value={form.property}
                  onChange={(val) => setForm({ ...form, property: val })}
                  required
                />
              </div>

              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  id="book-whatsapp"
                  type="checkbox"
                  checked={form.whatsappUpdates}
                  onChange={(e) => setForm({ ...form, whatsappUpdates: e.target.checked })}
                />
                <label htmlFor="book-whatsapp" style={{ margin: 0, fontWeight: 500 }}>
                  Send me updates on WhatsApp
                </label>
              </div>

              <button type="submit" className="btn btn-terracotta" style={{ width: '100%' }} disabled={submitting}>
                <CalendarCheck size={17} /> {submitting ? 'Booking...' : 'Book Online Consultation'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
