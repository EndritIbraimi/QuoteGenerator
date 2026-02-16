import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container">
      <h2>Welcome to the Quote Generator</h2>
      <p>
        <Link to="/random">Click here for a random quote</Link>
      </p>
    </div>
  );
}