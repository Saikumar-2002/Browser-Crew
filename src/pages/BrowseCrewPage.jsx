import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Star, MapPin, X } from 'lucide-react';
import mockData from '../mockData.json';

const BrowseCrewPage = () => {
  const [filters, setFilters] = useState({
    role: '',
    location: '',
    minRating: 0,
    maxRating: 5
  });

  const roles = useMemo(() => [...new Set(mockData.map(item => item.role))], []);
  const locations = useMemo(() => [...new Set(mockData.map(item => item.location))], []);

  const filteredCrew = useMemo(() => {
    return mockData.filter(person => {
      const matchRole = !filters.role || person.role === filters.role;
      const matchLocation = !filters.location || person.location.toLowerCase().includes(filters.location.toLowerCase());
      const matchRating = person.rating >= filters.minRating && person.rating <= filters.maxRating;
      return matchRole && matchLocation && matchRating;
    });
  }, [filters]);

  const resetFilters = () => setFilters({ role: '', location: '', minRating: 0, maxRating: 5 });

  return (
    <div className="container animate-fade-in" style={{ display: 'flex', gap: '2rem', paddingBottom: '4rem' }}>
      {/* Filter Sidebar */}
      <aside className="glass" style={{ width: '300px', height: 'fit-content', padding: '1.5rem', position: 'sticky', top: '100px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={18} /> Filters
          </h3>
          <button onClick={resetFilters} style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.85rem' }}>
            Reset
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Role</label>
            <select
              value={filters.role}
              onChange={(e) => setFilters({ ...filters, role: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--glass-border)' }}
            >
              <option value="" style={{ color: '#000' }}>All Roles</option>
              {roles.map(r => <option key={r} value={r} style={{ color: '#000' }}>{r}</option>)}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Location</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Search city..."
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--glass-border)' }}
              />
              <MapPin size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              Min Rating: {filters.minRating}
            </label>
            <input
              type="range" min="0" max="5" step="0.1"
              value={filters.minRating}
              onChange={(e) => setFilters({ ...filters, minRating: parseFloat(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--primary)' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              Max Rating: {filters.maxRating}
            </label>
            <input
              type="range" min="0" max="5" step="0.1"
              value={filters.maxRating}
              onChange={(e) => setFilters({ ...filters, maxRating: parseFloat(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--primary)' }}
            />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2>{filteredCrew.length} Professionals Found</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {filteredCrew.map(person => (
            <div key={person.id} className="glass" style={{ padding: '1rem', transition: 'var(--transition)' }}>
              <div style={{ position: 'relative', marginBottom: '1rem' }}>
                <img src={person.profileImage} alt={person.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px' }} />
                {person.verified && (
                  <span style={{ position: 'absolute', top: '10px', right: '10px', background: 'var(--primary)', color: 'white', padding: '2px 8px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 700 }}>VERIFIED</span>
                )}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h4 style={{ fontSize: '1.1rem' }}>{person.name}</h4>
                  <p style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}>{person.role}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent)' }}>
                  <Star size={14} fill="currentColor" />
                  <span style={{ fontWeight: 700 }}>{person.rating}</span>
                </div>
              </div>
              <div style={{ margin: '1rem 0', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                <MapPin size={14} />
                {person.location}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '3em' }}>
                {person.bio}
              </p>
              <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>${person.price}<span style={{ fontSize: '0.75rem', fontWeight: 400, color: 'var(--text-muted)' }}>/day</span></span>
                <Link to={`/profile/${person.id}`} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredCrew.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
            <Search size={48} style={{ marginBottom: '1rem' }} />
            <h3>No professionals found matching your criteria</h3>
            <button onClick={resetFilters} className="btn btn-outline" style={{ marginTop: '1rem' }}>Clear All Filters</button>
          </div>
        )}
      </main>
    </div>
  );
};

export default BrowseCrewPage;
