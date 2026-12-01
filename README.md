# TAVEN 홈페이지

프리미엄 사무가구 브랜드 홈페이지 (React + Vite + MUI)

## 실행

```bash
npm run dev
```

Projects 화면은 `.env.local` 에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` 가 필요합니다.

## 문의 접수 (현재 접수 중)

닫으려면 `src/utils/inquiry.js` 의 `isInquiryOpen` 을 `false` 로 바꾸고, 같은 파일 주석의 SQL로 DB 등록 권한을 회수합니다.

## 정식 공개 전에 바꿔야 할 것

| 항목 | 위치 |
|---|---|
| 제품명·사양·옵션 (임시 데이터) | `src/utils/products.js` |
| 공간 제안·사례 (구성 예시) | `src/utils/spaces.js` |
| 이미지 (스톡 사진, 출처는 `IMAGE_CREDITS.md`) | `public/images/photos/` |
| 프로젝트 3건 (구성 예시 `is_sample`), 연도, 실제 사진 (대표 이미지는 가로 1920px 이상) | Supabase `projects` 테이블 |
| 문의 보유 기간·처리방침 확정, 새 문의 알림과 스팸 방지 (문의는 `inquiries` 테이블에 저장, 알림 없음) | `src/utils/inquiry.js`, `inquiry-form.jsx` |
| 개인정보 처리방침 (회사명·대표자·연락처는 `src/utils/company.js`) | `src/components/common/footer.jsx`, `src/components/contact/inquiry-form.jsx` |
