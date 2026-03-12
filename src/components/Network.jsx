import React from 'react';

const COLORS = {
  deepNavy: '#1A374D',
  ocean: '#406882',
  accentGold: '#C5A059',
  lightGray: '#F1F4F6'
};

const Network = () => {
  const offices = [
    { city: 'Seoul', desc: 'Headquarters' },
    { city: 'Shanghai', desc: 'East Asia Hub' },
    { city: 'Singapore', desc: 'SE Asia Logistics' },
    { city: 'Rotterdam', desc: 'Europe Gateway' },
    { city: 'Los Angeles', desc: 'North America Port' }
  ];

  return (
    <section id="network" style={{ padding: '120px 8%', backgroundColor: COLORS.lightGray }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '2.5rem', color: COLORS.deepNavy, marginBottom: '20px' }}>Global Network</h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: COLORS.accentGold, margin: '0 auto' }}></div>
      </div>

      <div style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', height: '500px' }}>
        {/* 글로벌 네트워크 지도 이미지 */}
        <img 
          src="https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&q=80&w=1200" 
          alt="World Map" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }}
        />
        
        {/* 지도 위에 오버레이되는 주요 거점 포인트들 */}
        <div style={{ 
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'linear-gradient(rgba(26, 55, 77, 0.4), rgba(26, 55, 77, 0.2))',
          display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '20px', padding: '20px'
        }}>
          {offices.map((office, i) => (
            <div key={i} style={{ 
              backgroundColor: 'rgba(255,255,255,0.95)', padding: '20px 30px', 
              borderRadius: '8px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
              textAlign: 'center', minWidth: '160px'
            }}>
              <div style={{ color: COLORS.accentGold, fontWeight: 'bold', fontSize: '1.2rem' }}>{office.city}</div>
              <div style={{ color: '#666', fontSize: '0.8rem', marginTop: '5px' }}>{office.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Network;