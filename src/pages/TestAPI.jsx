import React, { useEffect, useState } from 'react';
import api from '../lib/api.js';
 
export default function TestAPI() {
  const [teams, setTeams] = useState([]);
 
  useEffect(() => {
    api.get('/api/teams')
      .then((res) => {
        console.log(res.data);
        setTeams(res.data);
      })
      .catch((err) => console.error('Error fetching teams', err));
  }, []);
 
  return (
    <div style={{ padding: 20 }}>
      <h2>Backend Test</h2>
      <ul>
        {teams.map((team) => (
          <li key={team.id}>{team.name}</li>
        ))}
      </ul>
    </div>
  );
}