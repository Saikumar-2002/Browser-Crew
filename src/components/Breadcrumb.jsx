import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (location.pathname === '/') return null;

  return (
    <div className="container" style={{ padding: '1rem 1.5rem', background: 'transparent' }}>
      <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', color: 'inherit', textDecoration: 'none' }}>
          <Home size={16} style={{ marginRight: '4px' }} />
          Home
        </Link>
        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const label = name.charAt(0).toUpperCase() + name.slice(1).replace('-', ' ');

          return (
            <React.Fragment key={name}>
              <ChevronRight size={14} />
              {isLast ? (
                <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{label}</span>
              ) : (
                <Link to={routeTo} style={{ color: 'inherit', textDecoration: 'none' }}>
                  {label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </nav>
    </div>
  );
};

export default Breadcrumb;
