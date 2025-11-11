import React, { useEffect, useState } from 'react';
import { FixturesAPI } from '../lib/api.js';
 
export default function Fixtures() {
  const [fixtures, setFixtures] = useState([]);
 
  useEffect(() => {
    FixturesAPI.list()
      .then((res) => setFixtures(res.data || []))
      .catch((err) => console.error(err));
  }, []);
 
  return (
    <div>
      <h2>Fixtures</h2>
      <ul>
        {fixtures.map((f) => (
          <li key={f.id}>{f.matchName || 'Match'} - {f.date}</li>
        ))}
      </ul>
    </div>
  );
}