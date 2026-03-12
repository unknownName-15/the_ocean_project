import React from 'react';

const COLORS = {
  deepNavy: '#1A374D',
  ocean: '#406882',
  lightGray: '#F1F4F6',
  accentGold: '#C5A059'
};

const services = [
  {
    title: '수입 및 무역 대행',
    desc: '해외 공급사 발굴부터 계약, 결제까지 모든 과정을 투명하게 대행합니다. 복잡한 무역 절차를 단순화하여 귀사의 비즈니스 효율을 높입니다.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: '글로벌 스마트 물류',
    desc: '전 세계 주요 거점의 파트너십을 통해 해상, 항공, 육상 운송 전 과정을 최적의 경로로 설계하며 실시간 화물 추적 서비스를 제공합니다.',
    image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: '전문 통관 및 검수',
    desc: '까다로운 통관 절차와 관세 업무를 전문가가 직접 관리합니다. 철저한 현지 검수를 통해 불량 리스크를 사전 차단하여 안전한 수입을 보장합니다.',
    image: 'https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&q=80&w=800'
  }
];

const Service = () => {
  return (
    <section id="service" style={{ padding: '80px 8%', backgroundColor: '#fff' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '2.2rem', color: COLORS.deepNavy, marginBottom: '20px' }}>Core Services</h2>
        <div style={{ width: '50px', height: '4px', backgroundColor: COLORS.accentGold, margin: '0 auto' }}></div>
      </div>

      {/* flex-wrap을 사용해 모바일에서 자동으로 줄바꿈됩니다 */}
      <div style={{ 
        display: 'flex', 
        gap: '30px', 
        flexWrap: 'wrap', 
        justifyContent: 'center' 
      }}>
        {services.map((s, i) => (
          <div key={i} style={{ 
            flex: '1 1 300px', // 최소 300px 너비를 유지하며 공간을 채움
            maxWidth: '400px',
            backgroundColor: '#fff', 
            borderRadius: '15px', 
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
          }}>
            <div style={{ height: '200px', overflow: 'hidden' }}>
              <img src={s.image} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ padding: '30px' }}>
              <h4 style={{ fontSize: '1.2rem', color: COLORS.deepNavy, marginBottom: '15px' }}>{s.title}</h4>
              <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '20px' }}>{s.desc}</p>
              <span style={{ color: COLORS.accentGold, fontWeight: 'bold', fontSize: '0.85rem' }}>자세히 보기 +</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Service;