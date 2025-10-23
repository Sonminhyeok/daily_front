# Daily Front - React + Vite 프론트엔드

## 🎨 완성된 기능

✅ **로그인 페이지** - JWT 토큰 기반 인증  
✅ **회원가입 페이지** - 유효성 검사 포함  
✅ **대시보드** - 신체 기록 통계 및 최근 기록 표시  
✅ **보호된 라우트** - 인증된 사용자만 접근 가능  
✅ **반응형 디자인** - 모바일/태블릿/데스크톱 대응

## 📦 기술 스택

- **React 18** - UI 라이브러리
- **Vite** - 빌드 도구
- **React Router v6** - 라우팅
- **Axios** - HTTP 클라이언트
- **CSS3** - 스타일링

## 🚀 시작하기

### 1. 압축 해제
```bash
tar -xzf daily-front.tar.gz
cd daily-front
```

### 2. 패키지 설치
```bash
npm install
```

### 3. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 http://localhost:5173 접속

### 4. 빌드 (프로덕션)
```bash
npm run build
```

## 🔧 설정

### API URL 변경
`src/services/api.js` 파일에서 백엔드 URL 수정:

```javascript
const API_BASE_URL = 'http://localhost:8080/api'; // ← 여기 수정
```

## 📂 프로젝트 구조

```
daily-front/
├── src/
│   ├── components/        # 재사용 가능한 컴포넌트
│   │   ├── auth/
│   │   ├── layout/
│   │   └── body-record/
│   ├── pages/            # 페이지 컴포넌트
│   │   ├── auth/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignUpPage.jsx
│   │   │   └── Auth.css
│   │   ├── dashboard/
│   │   │   ├── DashboardPage.jsx
│   │   │   └── Dashboard.css
│   │   └── body-record/
│   ├── services/         # API 서비스
│   │   ├── api.js
│   │   ├── authService.js
│   │   └── bodyRecordService.js
│   ├── utils/            # 유틸리티 함수
│   ├── contexts/         # React Context
│   ├── App.jsx           # 메인 앱
│   ├── App.css
│   └── main.jsx          # 엔트리 포인트
├── public/               # 정적 파일
├── package.json
├── vite.config.js
└── index.html
```

## 🎯 주요 기능 설명

### 1. 인증 시스템
- JWT 토큰을 localStorage에 저장
- 자동으로 모든 API 요청에 토큰 추가
- 토큰 만료 시 자동 로그아웃

### 2. 보호된 라우트
```jsx
// 로그인한 사용자만 접근 가능
<ProtectedRoute>
  <DashboardPage />
</ProtectedRoute>
```

### 3. 대시보드
- 현재 체중, 체중 변화, 최고/최저 체중, 총 기록 횟수 표시
- 최근 5개 기록 표시
- 빠른 액션 버튼

## 🔐 로컬스토리지 구조

```javascript
{
  "accessToken": "eyJhbG...",
  "refreshToken": "eyJhbG...",
  "user": {
    "userId": 1,
    "email": "test@daily.com",
    "name": "홍길동",
    "role": "USER"
  }
}
```

## 🎨 페이지 스크린샷

### 로그인 페이지
- 이메일/비밀번호 입력
- 회원가입 링크
- 그라데이션 배경

### 회원가입 페이지
- 유효성 검사
- 실시간 에러 메시지
- 비밀번호 확인

### 대시보드
- 통계 카드 4개
- 최근 기록 리스트
- 빠른 액션 버튼

## 🛠️ 개발 팁

### 개발 서버 포트 변경
`vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 3000, // 원하는 포트
  }
})
```

### CORS 에러 해결
백엔드 `SecurityConfig.java`에서:
```java
configuration.setAllowedOrigins(
  List.of("http://localhost:5173") // Vite 기본 포트
);
```

## 📝 다음 구현 예정

- [ ] 신체 기록 CRUD 페이지
- [ ] 차트/그래프 (체중 변화 시각화)
- [ ] 운동 기록 페이지
- [ ] 식단 기록 페이지
- [ ] 주간 리포트
- [ ] 다크 모드

## ⚠️ 주의사항

1. **백엔드 실행 필수**: 먼저 Spring Boot 서버가 실행되어야 합니다
2. **CORS 설정**: 백엔드에서 프론트엔드 URL을 허용해야 합니다
3. **포트 충돌**: 5173 포트가 사용 중이면 Vite가 자동으로 다른 포트 사용

## 🐛 문제 해결

### npm install 실패
```bash
# 캐시 삭제 후 재시도
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### API 연결 안 됨
1. 백엔드 서버 실행 확인 (http://localhost:8080)
2. `src/services/api.js`의 URL 확인
3. 브라우저 콘솔에서 CORS 에러 확인

### 빌드 오류
```bash
# 의존성 재설치
npm ci
npm run build
```

## 📚 참고 자료

- [React 공식 문서](https://react.dev)
- [Vite 공식 문서](https://vitejs.dev)
- [React Router 문서](https://reactrouter.com)
- [Axios 문서](https://axios-http.com)

---

**완성! 이제 백엔드와 프론트엔드를 함께 실행하면 됩니다!** 🎉
