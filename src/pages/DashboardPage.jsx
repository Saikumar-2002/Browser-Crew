import React from 'react';
import { Calendar, Phone, Mail, User, Clock, CheckCircle, ChevronRight } from 'lucide-react';

const DashboardPage = ({ bookings }) => {
  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>My Bookings</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage your professional hires and project schedule</p>
      </header>

      {bookings.length === 0 ? (
        <div className="glass" style={{ padding: '4rem', textAlign: 'center' }}>
          <Clock size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
          <h3>No bookings yet</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Start browsing our crew to find the perfect match for your project.</p>
          <a href="/browse" className="btn btn-primary" style={{ marginTop: '2rem' }}>Browse Professionals</a>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {bookings.map((booking) => (
            <div key={booking.id} className="glass" style={{ display: 'flex', gap: '2rem', padding: '1.5rem', alignItems: 'center' }}>
              <img src={booking.professionalImg} alt={booking.professionalName} style={{ width: '100px', height: '100px', borderRadius: '12px', objectFit: 'cover' }} />
              
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem' }}>{booking.professionalName}</h3>
                    <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>{booking.professionalRole}</p>
                  </div>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700 }}>
                    <CheckCircle size={14} /> Confirmed
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <Calendar size={16} />
                    <span><strong>Booked for:</strong> {new Date(booking.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <User size={16} />
                    <span><strong>Client:</strong> {booking.userName}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <Phone size={16} />
                    <span><strong>Contact:</strong> {booking.contactNumber}</span>
                  </div>
                </div>
                
                <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <strong>Requirement:</strong> {booking.description}
                  </p>
                </div>
              </div>
              
              <button className="btn btn-outline" style={{ padding: '0.75rem' }}>
                <ChevronRight />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
