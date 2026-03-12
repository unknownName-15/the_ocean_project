import React from 'react';

const COLORS = {
  deepNavy: '#1A374D',
  ocean: '#406882'
};

const Testimonials = () => {
  const reviews = [
    { company: 'A 가전 수입사', text: '복잡한 통관 절차 때문에 매번 고생했는데, 이곳을 만난 후 물류 걱정이 사라졌습니다.' },
    { company: 'B 의류 브랜드', text: '납기 준수율 100%입니다. 덕분에 시즌 제품 판매 시기를 한 번도 놓치지 않았어요.' },
    { company: 'C 반도체 부품사', text: '실시간 화물 추적 시스템이 정말 정교합니다. 물류 흐름이 한눈에 보여서 안심됩니다.' }
  ];

  return (
    <section style={{ padding: '80px 8%', backgroundColor: '#fff' }}>
      <div style={{ display: 'flex', gap: '30px' }}>
        {reviews.map((r, i) => (
          <div key={i} style={{ 
            flex: 1, padding: '30px', borderLeft: `4px solid ${COLORS.ocean}`, 
            backgroundColor: '#f9f9f9', borderRadius: '0 10px 10px 0' 
          }}>
            <p style={{ fontStyle: 'italic', color: '#444', marginBottom: '20px', fontSize: '0.95rem' }}>"{r.text}"</p>
            <span style={{ fontWeight: 'bold', color: COLORS.deepNavy }}>- {r.company}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;