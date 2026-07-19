'use client';
import { useState } from 'react';
import Quiz from '../components/Quiz';

export default function Home() {
  const [started, setStarted] = useState(false);

  return (
    <main className="app-container">
      {!started ? (
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <h1 className="title">Ghana: News & History</h1>
          <p className="subtitle">Test your knowledge on current events and history!</p>
          
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/1/19/Flag_of_Ghana.svg" 
            alt="Flag of Ghana" 
            style={{ width: '200px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', margin: '0 auto 2rem' }}
          />

          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#444' }}>
            From today's headlines to "On This Day" historical facts, see how well you know the Gateway to Africa. Learn something new with every question!
          </p>
          
          <button className="btn-primary" onClick={() => setStarted(true)}>
            Start Challenge
          </button>
        </div>
      ) : (
        <Quiz />
      )}
    </main>
  );
}
