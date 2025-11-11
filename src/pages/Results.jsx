import React, { useEffect, useState } from 'react';
import { ResultsAPI } from '../lib/api.js';
 
export default function Results() {
  const [results, setResults] = useState([]);
 
  useEffect(() => {
    ResultsAPI.list()
      .then((res) => setResults(res.data || []))
      .catch((err) => console.error(err));
  }, []);
 
  return (
    <div>
      <h2>Results</h2>
      <ul>
        {results.map((r) => (
          <li key={r.id}>{r.teamName} - {r.status}</li>
        ))}
      </ul>
    </div>
  );
}