import React from 'react';
import { NavLink } from 'react-router-dom';
// import { logout } from '../utils/authHelper';
// import { useNavigate } from 'react-router-dom';
 
export default function Sidebar() {
  const links = [
    { to: '/', label: 'Dashboard' },
    { to: '/teams', label: 'Teams' },
    { to: '/players', label: 'Players' },
    { to: '/fixtures', label: 'Fixtures' },
    { to: '/results', label: 'Results' },
    

  ];
 
  return (
    <aside style={{
      width: '220px',
      background: '#1e293b',
      color: '#fff',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }}>
      <h2 style={{
        color: '#22d3ee',
        textAlign: 'center',
        marginBottom: '20px'
      }}>
        Sports League
      </h2>
 
      {links.map(link => (
        <NavLink
          key={link.to}
          to={link.to}
          style={({ isActive }) => ({
            padding: '10px 12px',
            borderRadius: '8px',
            background: isActive ? '#0f172a' : 'transparent',
            color: '#fff',
            textDecoration: 'none'
          })}
        >
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
}