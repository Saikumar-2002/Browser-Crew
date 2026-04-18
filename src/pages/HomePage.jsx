import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Star, MapPin, ArrowRight } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="section-padding" style={{ 
        textAlign: 'center', 
        minHeight: '80vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center',
        background: 'radial-gradient(circle at top right, rgba(99, 102, 241, 0.15), transparent 40%), radial-gradient(circle at bottom left, rgba(245, 158, 11, 0.05), transparent 40%)'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Find Your Perfect <br />
            <span style={{ color: 'var(--primary)' }}>Production Crew</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.6 }}>
            The all-in-one platform to discover, filter, and book verified film professionals. 
            From Directors to Assistant Directors, we've got you covered.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/browse" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Browse Crew <ArrowRight size={20} />
            </Link>
            <Link to="/dashboard" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              My Bookings
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="section-padding" style={{ background: 'rgba(255, 255, 255, 0.02)' }}>
        <div className="container">
          <h2 style={{ marginBottom: '3rem', textAlign: 'center' }}>Popular Roles</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '2rem' 
          }}>
            {[
              { role: 'Director', count: '150+ Verified', icon: <Star /> },
              { role: 'Assistant Director', count: '240+ Verified', icon: <Users /> },
              { role: 'Cinematographer', count: '90+ Verified', icon: <MapPin /> }
            ].map((cat, i) => (
              <div key={i} className="glass" style={{ padding: '2rem', transition: 'var(--transition)', cursor: 'pointer' }}>
                <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}>
                  {React.cloneElement(cat.icon, { size: 40 })}
                </div>
                <h3>{cat.role}</h3>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>{cat.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
