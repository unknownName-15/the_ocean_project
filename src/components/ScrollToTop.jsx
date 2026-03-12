import React, { useState, useEffect } from 'react';

const COLORS = {
  deepNavy: '#1A374D',
  accentGold: '#C5A059'
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // 스크롤 위치에 따라 버튼 표시 여부 결정
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          style={{
            position: 'fixed',
            bottom: '40px',
            right: '40px',
            width: '50px',
            height: '50px',
            backgroundColor: COLORS.deepNavy,
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            zIndex: 1000,
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = COLORS.accentGold}
          onMouseLeave={(e) => e.target.style.backgroundColor = COLORS.deepNavy}
        >
          {/* Remix Icon: arrow-up-s-line */}
          <i className="ri-arrow-up-s-line" style={{ fontSize: '24px' }}></i>
        </button>
      )}
    </>
  );
};

export default ScrollToTop;