# 🚀 Realty Service Front — Onboarding Guide

이 문서는 이 프로젝트를 처음 접하는 개발자를 위한 빠른 시작 가이드입니다.

---

## ✅ 반드시 먼저 확인하세요

### 1. Kakao Map 연동 키 필요

- **카카오 지도 API 키(`NEXT_PUBLIC_KAKAO_MAP_API_KEY`)가 반드시 필요합니다.**
- 키는 `.env.local`, `.env.development`에 직접 입력하고, Vercel 배포 시에도 환경 변수로 등록해야 지도 기능이 정상 동작합니다.
- kakao develop page 에 키등록 및 앱 등록 필요 (https://developers.kakao.com/)

### 2. Vercel 배포 및 계정 안내

- **개인 GitHub 레포지토리에 코드를 올리고, Vercel에서 연동해 배포해야 합니다.**
- 조직 레포(`realty-service`)는 유료 플랜이므로, 반드시 개인 계정/레포를 사용하세요.

---

## 1. 프로젝트 개요

- Next.js 15, React 19 기반 부동산 서비스 프론트엔드
- 주요 기능: 부동산 지도, 경제/시장 지표, AI 투자 분석 등

---

## 2. 빠른 실행 가이드

1️⃣ Node.js (LTS, v18 이상 권장) 및 npm 설치

2️⃣ 코드 다운로드

```bash
git clone <your-repo-url>
cd team-prj-realty-service-front-202511
```

3️⃣ 의존성 설치

```bash
npm install
```

4️⃣ 환경 변수 설정
프로젝트 루트에 `.env.local` 파일 생성 후 아래와 같이 입력:

```env
NEXT_PUBLIC_KAKAO_MAP_API_KEY=여기에_본인_키_입력
```

(`.env.example` 참고)

5️⃣ 개발 서버 실행

```bash
npm run dev
```

기본 주소: http://localhost:3000

---

## 3. 주요 폴더 구조

- `app/` — Next.js 라우트(페이지)
- `src/components/` — UI 컴포넌트(지도, 차트 등)
- `src/apis/` — API 호출 모듈
- `src/page-components/` — 각 페이지별 주요 컴포넌트

---

## 4. 배포 (Vercel)

- 개인 GitHub 레포에 올린 후 Vercel에서 `Import Project` → Next.js 자동 인식
- **환경 변수(Vercel Settings > Environment Variables)**: `NEXT_PUBLIC_KAKAO_MAP_API_KEY`, `NEXT_PUBLIC_API_BASE_URL` 반드시 등록
- 빌드 명령: 기본값(`npm run build`) 사용

---

## 5. 유지보수/운영 팁

- 지도 안 나올 때: 환경 변수(`NEXT_PUBLIC_KAKAO_MAP_API_KEY`) 값 확인
- 의존성 문제: `npm install` 재실행, Node 버전 확인
- 빌드/런타임 에러: `node_modules`, `.next` 폴더 삭제 후 재설치/재빌드
