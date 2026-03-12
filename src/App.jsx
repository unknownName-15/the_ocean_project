import React from 'react';
import CountUp from './CountUp';
import ContactForm from './components/ContactForm';
import AboutUs from './components/AboutUs';
import ScrollToTop from './components/ScrollToTop';
import Service from './components/Service';
import Network from './components/Network';
import Testimonials from './components/Testimonials';

const COLORS = {
  deepNavy: '#1A374D',
  ocean: '#406882',
  softBlue: '#B1D0E0',
  lightGray: '#F1F4F6',
  accentGold: '#C5A059'
};

const LogoIcon = ({ name }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.6 }}>
    <div style={{ 
      width: '30px', height: '30px', borderRadius: '4px', 
      backgroundColor: COLORS.deepNavy, display: 'flex', 
      justifyContent: 'center', alignItems: 'center', color: '#fff',
      fontWeight: 'bold', fontSize: '14px'
    }}>{name[0]}</div>
    <span style={{ fontSize: '1.2rem', fontWeight: '800', color: COLORS.deepNavy }}>{name}</span>
  </div>
);

// 1. 반응형을 위한 핵심 CSS
const globalStyle = `
  @keyframes scroll { 0% { transform: translateX(0); } 100% { transform: translateX(calc(-250px * 5)); } }
  body { margin: 0; padding: 0; overflow-x: hidden; font-family: 'Pretendard', sans-serif; }
  html { scroll-behavior: smooth; }
  * { box-sizing: border-box; }

  /* 모바일 환경 설정 (768px 이하) */
  @media (max-width: 768px) {
    .hero-section { flex-direction: column !important; text-align: center; padding: 100px 5% !important; }
    .hero-text { padding-right: 0 !important; margin-bottom: 50px; }
    .hero-text h2 { fontSize: 2.5rem !important; }
    .hero-image { width: 100% !important; height: 300px !important; }
    
    .nav-menu { display: none !important; } /* 모바일에서는 일단 메뉴를 숨깁니다 (햄버거 버튼용) */
    .stats-container { flex-direction: column; gap: 40px; }
    .footer-container { flex-direction: column; text-align: center; gap: 30px; }
    .footer-right { text-align: center !important; }
  }
`;

function App() {
  const partnerNames = ['MAERSK', 'SAMSUNG', 'HYUNDAI', 'HMM', 'FEDEX'];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ backgroundColor: '#fff', color: COLORS.deepNavy, lineHeight: '1.6' }}>
      <link href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css" rel="stylesheet" />
      <style>{globalStyle}</style>

      {/* 1. 헤더 */}
      <nav style={{ 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0 8%', height: '80px', position: 'fixed', top: 0, left: 0, right: 0,
        backgroundColor: 'rgba(255,255,255,0.98)', zIndex: 1000,
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '2px', cursor: 'pointer' }} onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>GLOBAL LOGICS</div>
        {/* nav-menu */}
        <div className="nav-menu" style={{ display: 'flex', gap: '40px', fontSize: '0.9rem', fontWeight: '500' }}>
          <span onClick={() => scrollToSection('service')} style={{ cursor: 'pointer' }}>SERVICE</span>
          <span onClick={() => scrollToSection('network')} style={{ cursor: 'pointer' }}>NETWORK</span>
          <span onClick={() => scrollToSection('about')} style={{ cursor: 'pointer' }}>ABOUT US</span>
          <span onClick={() => scrollToSection('contact')} style={{ color: COLORS.accentGold, fontWeight: 'bold', cursor: 'pointer' }}>CONTACT</span>
        </div>
      </nav>

      <div style={{ height: '80px' }}></div>

      {/* 2. 메인 히어로 */}
      <section className="hero-section" style={{ display: 'flex', minHeight: '85vh', alignItems: 'center', padding: '0 8%', background: `linear-gradient(135deg, #ffffff 60%, ${COLORS.lightGray} 100%)` }}>
        <div className="hero-text" style={{ flex: 1, paddingRight: '50px', zIndex: 2 }}>
          <h2 style={{ fontSize: '3.8rem', fontWeight: '800', margin: '0 0 25px 0', lineHeight: '1.1' }}>세계를 연결하는 <br /> <span style={{ color: COLORS.ocean }}>최상의 물류 가치</span></h2>
          <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '45px' }}>파트너사의 비즈니스가 안정적으로 안착할 수 있도록 정교하고 신뢰할 수 있는 물류 환경을 설계합니다.</p>
          <button onClick={() => scrollToSection('contact')} style={{ backgroundColor: COLORS.deepNavy, color: '#fff', padding: '20px 50px', border: 'none', cursor: 'pointer', fontWeight: 'bold', borderRadius: '5px' }}>
            사업 신청하기
          </button>
        </div>
        <div className="hero-image" style={{ flex: 1.2, height: '550px', boxShadow: '0 30px 60px rgba(0,0,0,0.15)', borderRadius: '20px', overflow: 'hidden' }}>
          <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000" alt="Warehouse" style={{ width: '100%', height: '100%', objectFit: 'cover', borderLeft: `12px solid ${COLORS.accentGold}` }} />
        </div>
      </section>

      {/* 3. 로고 슬라이드 */}
      <section style={{ padding: '80px 0', backgroundColor: '#fff', overflow: 'hidden' }}>
        <div style={{ display: 'flex', width: 'calc(250px * 10)', animation: 'scroll 30s linear infinite' }}>
          {[...partnerNames, ...partnerNames].map((name, index) => (
            <div key={index} style={{ width: '250px', display: 'flex', justifyContent: 'center' }}><LogoIcon name={name} /></div>
          ))}
        </div>
      </section>

      {/* 4. 서비스 */}
      <Service />

      {/* 5. 회사 소개 */}
      <AboutUs />

      {/* 6. 네트워크 */}
      <Network />

      {/* 7. 숫자로 보는 신뢰 */}
      <section style={{ backgroundColor: '#fff', padding: '100px 8%' }}>
        <div className="stats-container" style={{ display: 'flex', justifyContent: 'space-between', textAlign: 'center' }}>
          {[{ label: '누적 거래액 ($)', value: 500, suffix: 'M+' }, { label: '글로벌 파트너', value: 120, suffix: '+' }, { label: '물류 센터', value: 35, suffix: '개' }].map((stat, i) => (
            <div key={i} style={{ flex: 1 }}>
              <div style={{ fontSize: '3.5rem', fontWeight: 'bold', color: COLORS.accentGold }}><CountUp end={stat.value} />{stat.suffix}</div>
              <div style={{ fontSize: '1.2rem', color: COLORS.ocean, fontWeight: '600' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <Testimonials />

      <ContactForm />

      {/* 8. 푸터 */}
      <footer style={{ backgroundColor: COLORS.deepNavy, color: '#fff', padding: '80px 8% 40px 8%' }}>
        <div className="footer-container" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '25px' }}>GLOBAL LOGICS</div>
            <p style={{ color: COLORS.softBlue, fontSize: '0.9rem' }}>서울특별시 강남구 테헤란로 000 | T. 02-0000-0000</p>
          </div>
          <p className="footer-right" style={{ color: '#666', fontSize: '0.85rem', marginTop: 'auto' }}>© 2026 Global Logics Inc. All rights reserved.</p>
        </div>
      </footer>

      <ScrollToTop />
    </div>
  );
}

export default App;