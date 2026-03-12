import React from 'react';

const COLORS = {
  deepNavy: '#1A374D',
  ocean: '#406882',
  accentGold: '#C5A059'
};

const AboutUs = () => {
  return (
    <section id="about" style={{ padding: '80px 8%', backgroundColor: '#fff' }}>
      <style>{`
        @media (max-width: 768px) {
          .about-item { flex-direction: column !important; gap: 30px !important; text-align: center; }
          .about-text { padding: 0 !important; }
        }
      `}</style>
      
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '2.2rem', color: COLORS.deepNavy, marginBottom: '20px' }}>Our Mission</h2>
        <div style={{ width: '50px', height: '4px', backgroundColor: COLORS.accentGold, margin: '0 auto' }}></div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
        {/* 첫 번째 섹션 */}
        <div className="about-item" style={{ display: 'flex', alignItems: 'center', gap: '60px' }}>
          <div style={{ flex: 1 }}>
            <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=800" 
                 alt="Network" style={{ width: '100%', borderRadius: '15px' }} />
          </div>
          <div className="about-text" style={{ flex: 1 }}>
            <h4 style={{ fontSize: '1.6rem', color: COLORS.deepNavy, marginBottom: '15px' }}>Global Network</h4>
            <p style={{ color: '#555', fontSize: '0.95rem' }}>전 세계 20개국 이상의 주요 항구 및 물류 거점과 협력하여 중단 없는 공급망을 보장합니다.</p>
          </div>
        </div>

        {/* 두 번째 섹션: PC에선 row-reverse, 모바일선 column */}
        <div className="about-item" style={{ display: 'flex', alignItems: 'center', gap: '60px', flexDirection: 'row-reverse' }}>
          <div style={{ flex: 1 }}>
            <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800" 
                 alt="Team" style={{ width: '100%', borderRadius: '15px' }} />
          </div>
          <div className="about-text" style={{ flex: 1 }}>
            <h4 style={{ fontSize: '1.6rem', color: COLORS.deepNavy, marginBottom: '15px' }}>Experts in Trade</h4>
            <p style={{ color: '#555', fontSize: '0.95rem' }}>무역 전문가 그룹이 복잡한 서류 작업부터 검수 절차까지 리스크를 최소화하여 지원합니다.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;