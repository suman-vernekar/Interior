import { NavLink } from 'react-router-dom';

export default function GardeningSubnav() {
  return (
    <div className="subnav">
      <div className="container subnav-inner">
        <NavLink to="/gardening" end className="subnav-pill">
          Garden Blog
        </NavLink>
        <NavLink to="/gardening/lawn" className="subnav-pill">
          Lawn Grass &amp; Cost
        </NavLink>
        <NavLink to="/gardening/plants" className="subnav-pill">
          Aesthetic Plants
        </NavLink>
        <NavLink to="/gardening/tips" className="subnav-pill">
          Home Style Tips
        </NavLink>
        <NavLink to="/gardening/nurseries" className="subnav-pill">
          Nursery Finder
        </NavLink>
        <NavLink to="/gardening/marketplace" className="subnav-pill">
          Plant Marketplace
        </NavLink>
      </div>
    </div>
  );
}
