import React from 'react';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Schedule from './components/Schedule';
import { Ticket, ExternalLink } from 'lucide-react';

function App() {
  return (
    <div className="app">
      <Hero />
      <Highlights />
      <Schedule />

      <section className="section container" style={{ textAlign: 'center', paddingBottom: '100px' }}>
        <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'radial-gradient(circle, rgba(14, 165, 233, 0.1) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>チケットを予約する</h2>
          <p style={{ marginBottom: '2.5rem', fontSize: '1.1rem', color: '#cbd5e1' }}>
            参加は無料。オンライン開催なので、どこからでも参加可能です。<br />
            Peatixにてチケットのお申し込みを受け付けています。
          </p>
          <button className="btn btn-primary" style={{ fontSize: '1.3rem', padding: '18px 48px' }}>
            <Ticket size={24} style={{ marginRight: '10px' }} />
            Peatixで申し込む (無料)
            <ExternalLink size={18} style={{ marginLeft: '10px', opacity: 0.7 }} />
          </button>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#64748b' }}>
            ※ 定員になり次第、締め切らせていただきます。
          </p>
        </div>
      </section>

      <footer style={{ padding: '40px', textAlign: 'center', color: '#64748b', borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '0.9rem' }}>
        <p>&copy; 2025 育休コミュニティ MIRAIS. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
