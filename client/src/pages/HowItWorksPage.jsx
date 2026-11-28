import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import InteriorSubnav from '../components/InteriorSubnav.jsx';

const STEPS = [
  {
    step: 1,
    title: 'Meet Your Designer',
    points: [
      'It all begins with a form — share your home layout, room sizes, and style preferences.',
      'Get free consultation — talk to your designer and receive personalised designs and a quote.',
    ],
  },
  {
    step: 2,
    title: 'Book at Interia',
    points: [
      'Pay the booking amount (5% of the final quote or ₹25,000, whichever is higher) to seal the deal.',
      'Finalise your home design — pick materials, laminates, hardware, and finishes.',
    ],
  },
  {
    step: 3,
    title: 'Place the Order',
    points: [
      'Start the order process with 50% payment once the design is approved.',
      'Work commences — civil work begins on site and you can track status in your dashboard.',
    ],
  },
  {
    step: 4,
    title: 'Execution & Installation',
    points: [
      'Pay 100% at execution when factory manufacturing completes.',
      'Orders are delivered on-site and installed cleanly as per design.',
    ],
  },
  {
    step: 5,
    title: 'Move In!',
    points: [
      'Your dream home is now ready for new memories with a complimentary photoshoot session.',
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <InteriorSubnav />

      <section className="page-section">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="section-header">
            <h1>Your Dream Home in 5 Simple Steps</h1>
            <p>We make home interiors transparent and stress-free from consultation to handover.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {STEPS.map((item) => (
              <div key={item.step} className="card" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: 'var(--terracotta)',
                    color: '#fff',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {item.step}
                </div>
                <div>
                  <h3 style={{ marginBottom: '0.5rem' }}>{item.title}</h3>
                  <ul style={{ paddingLeft: '1.2rem', color: 'var(--muted)', display: 'grid', gap: '0.35rem' }}>
                    {item.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: '2rem', textAlign: 'center', background: 'var(--forest-soft)' }}>
            <CheckCircle2 size={32} color="var(--forest)" style={{ marginBottom: '0.5rem' }} />
            <h2 style={{ marginBottom: '0.5rem' }}>Your Dream Home is Just a Click Away</h2>
            <p style={{ color: 'var(--muted)', marginBottom: '1.25rem' }}>
              Start by booking a designer consultation or estimating your apartment budget.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/interior/book" className="btn btn-terracotta">
                Fill Consultation Form
              </Link>
              <Link to="/interior/estimate" className="btn btn-primary">
                Launch Home Estimator
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
