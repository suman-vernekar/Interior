import { NavLink } from 'react-router-dom';

export default function InteriorSubnav() {
  return (
    <div className="subnav">
      <div className="container subnav-inner">
        <NavLink to="/interior" end className="subnav-pill">
          Overview
        </NavLink>
        <NavLink to="/interior/catalog" className="subnav-pill">
          Design Ideas
        </NavLink>
        <NavLink to="/interior/how-it-works" className="subnav-pill">
          How It Works
        </NavLink>
        <NavLink to="/interior/estimate" className="subnav-pill">
          Home Estimator
        </NavLink>
        <NavLink to="/interior/kitchen-estimate" className="subnav-pill">
          Kitchen Calculator
        </NavLink>
        <NavLink to="/interior/book" className="subnav-pill">
          Book Consultation
        </NavLink>
      </div>
    </div>
  );
}
