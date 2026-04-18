import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, CheckCircle, Calendar, Phone, MessageSquare, User as UserIcon, ArrowLeft } from 'lucide-react';
import mockData from '../mockData.json';

const ProfilePage = ({ onBook }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const person = mockData.find(p => p.id === parseInt(id));
  const [showBooking, setShowBooking] = useState(false);
  const [formData, setFormData] = useState({
    userName: '',
    contactNumber: '',
    description: '',
    date: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  if (!person) return <div className="container">Professional not found.</div>;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      onBook({
        ...formData,
        professionalName: person.name,
        professionalRole: person.role,
        professionalImg: person.profileImage,
        price: person.price
      });
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    }, 1500);
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <button onClick={() => navigate(-1)} className="btn btn-outline" style={{ marginBottom: '2rem' }}>
        <ArrowLeft size={18} /> Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '3rem' }}>
        {/* Profile Info */}
        <div>
          <div style={{ display: 'flex', gap: '2.5rem', marginBottom: '3rem' }}>
            <img src={person.profileImage} alt={person.name} style={{ width: '240px', height: '240px', borderRadius: '16px', objectFit: 'cover', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                <h1 style={{ fontSize: '2.5rem' }}>{person.name}</h1>
                {person.verified && <CheckCircle color="var(--primary)" size={32} fill="rgba(99, 102, 241, 0.2)" />}
              </div>
              <p style={{ color: 'var(--primary)', fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>{person.role}</p>
              
              <div style={{ display: 'flex', gap: '2rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', fontWeight: 700 }}>
                  <Star fill="currentColor" size={20} /> {person.rating} / 5.0
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                  <MapPin size={20} /> {person.location}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {person.skills.map(skill => (
                  <span key={skill} style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', fontSize: '0.85rem' }}>{skill}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="glass" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>About {person.name}</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1.1rem' }}>{person.bio}</p>
          </div>
        </div>

        {/* Booking Card */}
        <aside>
          <div className="glass" style={{ padding: '2rem', position: 'sticky', top: '100px', border: '1px solid var(--primary)' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 800 }}>${person.price}</span>
              <span style={{ color: 'var(--text-muted)' }}> / day</span>
            </div>
            
            {!showBooking ? (
              <button 
                onClick={() => setShowBooking(true)}
                className="btn btn-primary" 
                style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}
              >
                Hire Now
              </button>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem' }}>Your Name</label>
                  <input 
                    required type="text" 
                    value={formData.userName}
                    onChange={(e) => setFormData({...formData, userName: e.target.value})}
                    placeholder="Enter your full name" 
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', color: 'white' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem' }}>Contact Number</label>
                  <input 
                    required type="tel" 
                    value={formData.contactNumber}
                    onChange={(e) => setFormData({...formData, contactNumber: e.target.value})}
                    placeholder="+1 (555) 000-0000" 
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', color: 'white' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem' }}>Booking Date</label>
                  <input 
                    required type="date" 
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', color: 'white' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem' }}>Project Description</label>
                  <textarea 
                    required rows="3" 
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Describe your project requirements..." 
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', color: 'white', resize: 'none' }} 
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn btn-primary" 
                  style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', opacity: isSubmitting ? 0.7 : 1 }}
                >
                  {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                </button>
                <button type="button" onClick={() => setShowBooking(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.85rem' }}>Cancel</button>
              </form>
            )}
            
            <p style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              No upfront payment required. You'll discuss details with the professional directly.
            </p>
          </div>
        </aside>
      </div>

      {showSuccess && (
        <div style={{ 
          position: 'fixed', 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)', 
          zIndex: 1000,
          background: 'rgba(15, 23, 42, 0.95)',
          padding: '3rem',
          borderRadius: '24px',
          border: '1px solid var(--primary)',
          textAlign: 'center',
          boxShadow: '0 0 50px rgba(99,102,241,0.5)',
          animation: 'fadeIn 0.3s ease'
        }}>
          <CheckCircle size={64} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
          <h2 style={{ marginBottom: '1rem' }}>Booking Successful!</h2>
          <p style={{ color: 'var(--text-muted)' }}>Redirecting to your dashboard...</p>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
