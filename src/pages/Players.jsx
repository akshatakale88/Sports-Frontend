import React, { useEffect, useState } from 'react';
import { PlayersAPI } from '../lib/api.js';
 
export default function Players() {
  const [players, setPlayers] = useState([]);
  const [name, setName] = useState('');
 
  const fetchPlayers = () => {
    PlayersAPI.list()
      .then((res) => setPlayers(res.data || []))
      .catch((err) => console.error(err));
  };
 
  useEffect(fetchPlayers, []);
 
  const addPlayer = async () => {
    if (!name.trim()) return alert('Enter player name');
    await PlayersAPI.create({ name });
    setName('');
    fetchPlayers();
  };
 
  const deletePlayer = async (id) => {
    await PlayersAPI.remove(id);
    fetchPlayers();
  };
 
  return (
    <div>
      <h2>Players Management</h2>
      <div style={{ marginBottom: '20px' }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Player Name"
          style={{ padding: '8px' }}
        />
        <button onClick={addPlayer} style={{ marginLeft: '8px' }}>Add</button>
      </div>
 
      <ul>
        {players.map((p) => (
          <li key={p.id}>
            {p.name}{' '}
            <button onClick={() => deletePlayer(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}