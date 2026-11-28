import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>Design Ideas</h4>
            <ul>
              <li><Link to="/interior/catalog?topic=living-room">Living Rooms</Link></li>
              <li><Link to="/interior/catalog?topic=kitchen">Modular Kitchens</Link></li>
              <li><Link to="/interior/catalog?topic=master-bedroom">Master Bedrooms</Link></li>
              <li><Link to="/interior/catalog?topic=kids-bedroom">Kids Bedrooms</Link></li>
              <li><Link to="/interior/catalog?topic=pooja-room">Pooja Rooms</Link></li>
            </ul>
          </div>

          <div>
            <h4>Gardening &amp; Lawns</h4>
            <ul>
              <li><Link to="/gardening/lawn">Lawn Grass &amp; Calculators</Link></li>
              <li><Link to="/gardening/plants">Aesthetic Plants</Link></li>
              <li><Link to="/gardening/tips">Home Style Tips</Link></li>
              <li><Link to="/gardening/nurseries">Find Local Nurseries</Link></li>
              <li><Link to="/gardening/marketplace">Plant Marketplace</Link></li>
            </ul>
          </div>

          <div>
            <h4>Explore Tools</h4>
            <ul>
              <li><Link to="/interior/estimate">Full Home Estimator</Link></li>
              <li><Link to="/interior/kitchen-estimate">Kitchen Estimator</Link></li>
              <li><Link to="/interior/book">Book a Designer</Link></li>
              <li><Link to="/interior/how-it-works">How It Works</Link></li>
              <li><Link to="/dashboard">Saved Activity</Link></li>
            </ul>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <ul>
              <li>Phone: +91 7625086715</li>
              <li>Email: interior@heritagedesign.local</li>
              <li>Cities: Mumbai, New Delhi, Kolkata, Bengaluru, Hassan</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Heritage Design — Interior Design &amp; Gardening Studio (MERN Stack)</span>
          <span>MongoDB &bull; Express &bull; React &bull; Node.js</span>
        </div>
      </div>
    </footer>
  );
}
