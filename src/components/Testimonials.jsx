import React from 'react';

const COLORS = {
  deepNavy: '#1A374D',
  ocean: '#406882'
};

const Testimonials = () => {
  return (
    <section style={{ padding: '60px 8%', backgroundColor: '#fff' }}>
      <style>{`
        .review-container { display: flex; gap: 20px; }
        @media (max-width: 768px) {
          .review-container { flex-direction: column; }
        }
      `}</style>

      <div className="review-container">
        {[
          { company: 'A 가전 수입사', text: '복잡한 통관 절차가 한결 쉬워졌습니다.' },
          { company: 'B 의류 브랜드', text: '납기 준수율이 정말 만족스럽습니다.' },
          { company: 'C 반도체 부품사', text: '실시간 화물 추적이 매우 정교합니다.' }
        ].map((r, i) => (
          <div key={i} style={{ 
            flex: 1, padding: '25px', borderLeft: `4px solid ${COLORS.ocean}`, 
            backgroundColor: '#f9f9f9', borderRadius: '0 10px 10px 0' 
          }}>
            <p style={{ fontStyle: 'italic', color: '#444', marginBottom: '15px', fontSize: '0.9rem' }}>"{r.text}"</p>
            <span style={{ fontWeight: 'bold', color: COLORS.deepNavy, fontSize: '0.85rem' }}>- {r.company}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;