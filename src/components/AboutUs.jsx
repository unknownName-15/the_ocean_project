import React from 'react';

const COLORS = {
  deepNavy: '#1A374D',
  ocean: '#406882',
  lightGray: '#F1F4F6',
  accentGold: '#C5A059'
};

const AboutUs = () => {
  return (
    <section id="about" style={{ padding: '120px 8%', backgroundColor: '#fff' }}>
      {/* 상단 타이틀 */}
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h2 style={{ fontSize: '2.5rem', color: COLORS.deepNavy, marginBottom: '20px' }}>Our Mission</h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: COLORS.accentGold, margin: '0 auto 30px' }}></div>
        <p style={{ fontSize: '1.2rem', color: '#666', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto' }}>
          "우리는 단순한 물류를 넘어, 국경 없는 비즈니스의 가능성을 실현합니다." <br />
          정직한 검수와 신속한 통관을 통해 파트너사의 든든한 글로벌 엔진이 되겠습니다.
        </p>
      </div>

      {/* 이미지와 설명 섹션 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '100px' }}>
        
        {/* 첫 번째 섹션: 글로벌 네트워크 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '60px' }}>
          <div style={{ flex: 1 }}>
            <img 
              src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=800" 
              alt="Global Network" 
              style={{ width: '100%', borderRadius: '15px', boxShadow: '0 15px 30px rgba(0,0,0,0.1)' }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '1.8rem', color: COLORS.deepNavy, marginBottom: '20px' }}>Global Network</h4>
            <p style={{ color: '#555', marginBottom: '25px' }}>
              전 세계 20개국 이상의 주요 항구 및 물류 거점과 협력 관계를 맺고 있습니다. 
              어떠한 환경에서도 중단 없는 공급망을 보장하며, 현지 사정에 정통한 전문가들이 실시간으로 상황을 관리합니다.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, color: COLORS.ocean, fontWeight: '600' }}>
              <li>✓ 아시아 전역 직영 라인 운영</li>
              <li>✓ 미주 및 유럽 주요 포트 파트너십</li>
              <li>✓ 실시간 화물 추적 시스템 제공</li>
            </ul>
          </div>
        </div>

        {/* 두 번째 섹션: 전문 인력 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '60px', flexDirection: 'row-reverse' }}>
          <div style={{ flex: 1 }}>
            <img 
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800" 
              alt="Professional Team" 
              style={{ width: '100%', borderRadius: '15px', boxShadow: '0 15px 30px rgba(0,0,0,0.1)' }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '1.8rem', color: COLORS.deepNavy, marginBottom: '20px' }}>Experts in Trade</h4>
            <p style={{ color: '#555', marginBottom: '25px' }}>
              관세사, 물류 관리사, 무역 영어 전문가로 구성된 핵심 인재들이 귀사의 수입 업무를 지원합니다. 
              복잡한 서류 작업부터 까다로운 검수 절차까지, 전문가의 손길로 리스크를 최소화합니다.
            </p>
            <button style={{ 
              padding: '12px 30px', border: `1px solid ${COLORS.deepNavy}`, 
              backgroundColor: 'transparent', color: COLORS.deepNavy, 
              fontWeight: 'bold', cursor: 'pointer' 
            }}>
              팀원 소개 보기
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;