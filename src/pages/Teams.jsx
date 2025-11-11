import React, { useEffect, useState } from 'react';
import { TeamsAPI } from '../lib/api.js';
 
export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [name, setName] = useState('');
 
  const fetchTeams = () => {
    TeamsAPI.list()
      .then((res) => setTeams(res.data || []))
      .catch((err) => console.error(err));
  };
 
  useEffect(fetchTeams, []);
 
  const addTeam = async () => {
    if (!name.trim()) return alert('Enter team name');
    await TeamsAPI.create({ name });
    setName('');
    fetchTeams();
  };
 
  const deleteTeam = async (id) => {
    await TeamsAPI.remove(id);
    fetchTeams();
  };
 
  return (
    <div>
      <h2>Teams Management</h2>
      <div style={{ marginBottom: '20px' }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Team Name"
          style={{ padding: '8px' }}
        />
        <button onClick={addTeam} style={{ marginLeft: '8px' }}>Add</button>
      </div>
 
      <ul>
        {teams.map((t) => (
          <li key={t.id}>
            {t.name}{' '}
            <button onClick={() => deleteTeam(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}