# 🌊 The Ocean — Global Logics

> 해운·무역 회사 브랜드 랜딩 페이지

글로벌 해운·무역 기업 **Global Logics**의 브랜드 아이덴티티를 담은 반응형 원페이지 랜딩 사이트입니다.  
신뢰감 있는 기업 이미지 표현과 사용자 경험에 집중하여 구성했습니다.

🔗 **[라이브 데모 보기](https://ocean-project-tawny.vercel.app)**

---

## 📁 프로젝트 구조

```
the_ocean_project/
├── public/
├── src/
│   ├── App.jsx              # 메인 레이아웃 및 섹션 조립
│   ├── CountUp.jsx          # 숫자 카운터 애니메이션 컴포넌트
│   └── components/
│       ├── Service.jsx      # 서비스 소개 카드 섹션
│       ├── AboutUs.jsx      # 미션 및 회사 소개 섹션
│       ├── Network.jsx      # 글로벌 거점 네트워크 섹션
│       ├── Testimonials.jsx # 고객 후기 섹션
│       ├── ContactForm.jsx  # 사업 문의 폼 섹션
│       └── ScrollToTop.jsx  # 상단 이동 플로팅 버튼
├── index.html
├── vite.config.js
└── package.json
```

---

## 🛠️ 기술 스택

| 구분 | 기술 |
|------|------|
| Frontend | React, Vite |
| 아이콘 | Remix Icon (CDN) |
| 배포 | Vercel |

---

## 🚀 로컬 실행

```bash
git clone https://github.com/unknownName-15/the_ocean_project.git
cd the_ocean_project

npm install
npm run dev
# → http://localhost:5173
```

---

## 📌 주요 구현 내용

- **원페이지 스크롤 내비게이션**: `scrollIntoView`로 섹션 간 부드러운 이동 구현
- **파트너 로고 무한 슬라이더**: CSS `@keyframes` 애니메이션으로 좌우 무한 슬라이드 구현
- **CountUp 숫자 카운터**: `requestAnimationFrame`으로 숫자가 올라가는 애니메이션 직접 구현
- **사업 문의 폼**: 이름·이메일·연락처·내용 입력 및 제출 처리
- **ScrollToTop 버튼**: 스크롤 300px 이상 시 노출, 클릭 시 최상단 이동
- **반응형 레이아웃**: 768px 기준 미디어 쿼리로 모바일 대응

---

## 🌐 페이지 구성

| 섹션 | 내용 |
|------|------|
| Hero | 메인 카피, CTA 버튼, 창고 이미지 |
| Partners | MAERSK·SAMSUNG·HYUNDAI·HMM·FEDEX 로고 슬라이더 |
| Core Services | 수입 대행·글로벌 물류·통관 검수 3종 카드 |
| About Us | Global Network·Experts in Trade 이미지+텍스트 |
| Network | 서울·상하이·싱가포르·로테르담·LA 5개 거점 |
| Stats | 누적 거래액·글로벌 파트너·물류 센터 숫자 카운터 |
| Testimonials | 고객사 3곳 후기 |
| Contact | 사업 문의 폼 |
