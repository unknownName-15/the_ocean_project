import React from 'react';

const COLORS = {
  deepNavy: '#1A374D',
  ocean: '#406882',
  lightGray: '#F1F4F6',
  accentGold: '#C5A059'
};

const ContactForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('문의가 접수되었습니다. 담당자가 곧 연락드리겠습니다.');
  };

  return (
    <section id="contact" style={{ padding: '100px 8%', backgroundColor: COLORS.lightGray }}>
      <div style={{ 
        maxWidth: '800px', margin: '0 auto', backgroundColor: '#fff', 
        padding: '50px', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' 
      }}>
        <h3 style={{ fontSize: '2rem', textAlign: 'center', color: COLORS.deepNavy, marginBottom: '10px' }}>사업 문의하기</h3>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '40px' }}>협업 및 수입 대행 문의를 남겨주시면 신속히 답변해 드립니다.</p>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', gap: '20px' }}>
            <input type="text" placeholder="성함/업체명" required style={inputStyle} />
            <input type="email" placeholder="이메일 주소" required style={inputStyle} />
          </div>
          <input type="text" placeholder="연락처" style={inputStyle} />
          <textarea placeholder="문의 내용을 상세히 적어주세요." rows="5" required style={{...inputStyle, resize: 'none'}} />
          
          <button type="submit" style={{ 
            backgroundColor: COLORS.deepNavy, color: '#fff', padding: '18px', 
            border: 'none', borderRadius: '8px', fontWeight: 'bold', 
            fontSize: '1rem', cursor: 'pointer', marginTop: '10px',
            transition: '0.3s'
          }}>
            문의 제출하기
          </button>
        </form>
      </div>
    </section>
  );
};

const inputStyle = {
  width: '100%',
  padding: '15px',
  borderRadius: '8px',
  border: '1px solid #ddd',
  fontSize: '1rem',
  outline: 'none',
  backgroundColor: '#fdfdfd'
};

export default ContactForm;