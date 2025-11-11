import React, { useEffect, useState } from 'react';
import { TeamsAPI, PlayersAPI, FixturesAPI } from '../lib/api.js';
 
export default function Dashboard() {
  const [stats, setStats] = useState({
    teams: 0,
    players: 0,
    fixtures: 0,
  });
 
  useEffect(() => {
    Promise.all([
      TeamsAPI.list(),
      PlayersAPI.list(),
      FixturesAPI.list(),
    ])
      .then(([teams, players, fixtures]) => {
        setStats({
          teams: teams.data?.length || 0,
          players: players.data?.length || 0,
          fixtures: fixtures.data?.length || 0,
        });
      })
      .catch((err) => console.error('Error fetching stats:', err));
  }, []);
 
  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Dashboard Overview</h1>
      <div style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
      }}>
        <div style={cardStyle}>Teams: {stats.teams}</div>
        <div style={cardStyle}>Players: {stats.players}</div>
        <div style={cardStyle}>Fixtures: {stats.fixtures}</div>
      </div>
    </div>
  );
}
 
const cardStyle = {
  background: '#1e293b',
  color: '#22d3ee',
  padding: '20px',
  borderRadius: '10px',
  width: '200px',
  textAlign: 'center',
  fontSize: '18px',
};