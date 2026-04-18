import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Camera, User, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass" style={{ 
      position: 'sticky', 
      top: 0, 
      zIndex: 100, 
      padding: '1rem 0',
      marginBottom: '0' 
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.75rem', 
          textDecoration: 'none', 
          color: 'var(--text-main)',
          fontSize: '1.5rem',
          fontWeight: 800
        }}>
          <Camera size={32} color="var(--primary)" />
          <span>CREW<span style={{ color: 'var(--primary)' }}>HUB</span></span>
        </Link>
        
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link to="/" className="btn-outline" style={{ textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '6px' }}>Home</Link>
          <Link to="/browse" className="btn-outline" style={{ textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '6px' }}>Browse Crew</Link>
          <Link to="/dashboard" className="btn btn-primary">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
