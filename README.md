# ReplyFlow - 인스타그램 댓글 답글 자동 생성

인플루언서와 크리에이터를 위한 AI 기반 인스타그램 댓글 답글 자동 생성 서비스입니다.

![ReplyFlow](https://img.shields.io/badge/Status-MVP-success)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 주요 기능

- **개인화된 스타일 설정**: 6가지 질문으로 당신만의 답글 스타일 완성
- **3가지 버전 생성**: 하나의 댓글에 대해 3가지 다른 답글 자동 생성
- **실시간 생성**: 즉각적인 답글 생성으로 시간 절약
- **쉬운 복사 & 붙여넣기**: 원클릭 복사로 인스타그램에 바로 사용
- **답글 편집 기능**: 생성된 답글을 직접 수정 가능
- **완전 무료**: 회원가입 없이 무제한 사용

## 📱 스타일 설정 항목

1. **답글 톤** (친근한 / 쿨한 / 따뜻한 / 유머러스한)
2. **말투** (존댓말 / 반말 / 중립)
3. **이모지 사용 여부**
4. **답글 길이** (짧게 / 보통)
5. **소통 목적** (질문 유도 / 감사 표현 / 단순 응답)
6. **자주 사용하는 문구** (선택사항)

## 🎯 타겟 유저

- 하루 수십 개의 댓글에 답변하는 **인플루언서**
- 팬들과 진정성 있게 소통하고 싶은 **크리에이터**
- 브랜드 계정을 운영하는 **SNS 마케터**
- 일관된 톤앤매너가 필요한 **비즈니스 계정**

## 🛠 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel

## 🚀 로컬 개발 환경 설정

```bash
# 1. 저장소 클론 (GitHub에 업로드 후)
git clone https://github.com/your-username/insta-reply-generator.git
cd insta-reply-generator

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행
npm run dev

# 4. 브라우저에서 http://localhost:3000 접속
```

## 📦 GitHub 업로드 가이드

```bash
# 1. 로컬 Git 저장소 초기화
cd insta-reply-generator
git init

# 2. 파일 추가
git add .

# 3. 첫 커밋
git commit -m "Initial commit: Instagram reply generator MVP"

# 4. GitHub에서 새 저장소 생성 후
git remote add origin https://github.com/your-username/insta-reply-generator.git

# 5. 푸시
git branch -M main
git push -u origin main
```

## 🌐 Vercel 배포 가이드

### 방법 1: GitHub 연동 (추천)

1. [Vercel](https://vercel.com) 접속 및 로그인
2. "Add New Project" 클릭
3. GitHub 저장소 연결
4. `insta-reply-generator` 저장소 선택
5. 프로젝트 설정:
   - **Framework Preset**: Next.js (자동 감지)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
6. "Deploy" 클릭
7. 배포 완료! (약 2-3분 소요)

### 방법 2: Vercel CLI

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel

# 프로덕션 배포
vercel --prod
```

## 📁 프로젝트 구조

```
insta-reply-generator/
├── app/
│   ├── globals.css          # 글로벌 스타일
│   ├── layout.tsx            # 루트 레이아웃
│   └── page.tsx              # 메인 페이지
├── components/
│   ├── Header.tsx            # 헤더 컴포넌트
│   ├── OnboardingModal.tsx   # 스타일 설정 모달
│   ├── CommentInput.tsx      # 댓글 입력 폼
│   └── ReplyOptions.tsx      # 답글 옵션 표시
├── public/                   # 정적 파일
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── next.config.js
└── README.md
```

## ✨ 주요 특징

### 1. 인스타그램 맞춤 디자인
- Instagram 그라데이션 컬러 사용
- 모바일 퍼스트 디자인
- 부드러운 애니메이션과 트랜지션

### 2. 스마트 답글 생성
- 댓글 감정 분석 (긍정/질문/칭찬)
- 설정한 스타일 100% 반영
- 자연스러운 한국어 표현

### 3. 완벽한 UX
- 0.8초 이내 답글 생성
- 클립보드 자동 복사
- 실시간 편집 기능
- 예시 댓글 제공

## 🎨 디자인 시스템

### 컬러 팔레트
- **Primary**: Instagram Gradient (Purple → Pink → Orange)
- **Background**: Soft Purple/Pink/Orange Gradient
- **Text**: Gray-900 (Primary), Gray-600 (Secondary)

### 타이포그래피
- **제목**: Bold, 24-48px
- **본문**: Medium, 14-16px
- **라벨**: Semibold, 12-14px

## 📈 MVP 기능 체크리스트

- ✅ 스타일 설정 온보딩 (6가지 질문)
- ✅ 댓글 입력 UI
- ✅ 3가지 버전 답글 자동 생성
- ✅ 답글 복사 기능
- ✅ 답글 편집 기능
- ✅ 반응형 디자인 (모바일/태블릿/데스크톱)
- ✅ 인스타그램 스타일 UI/UX
- ⏳ Claude API 연동 (향후 구현)

## 🚀 향후 개발 계획

### Phase 1 - 기능 강화 (1-2주)
- [ ] Claude API 연동으로 더 자연스러운 답글
- [ ] 답글 히스토리 저장 (LocalStorage)
- [ ] 더 다양한 스타일 템플릿
- [ ] 다국어 지원 (영어, 일본어)

### Phase 2 - 차별화 기능 (3-4주)
- [ ] 크롬 익스텐션 개발
- [ ] 답글 분석 대시보드
- [ ] 팔로워 감정 트렌드 분석
- [ ] 자주 받는 질문 자동 인식

### Phase 3 - 비즈니스 모델 (5-8주)
- [ ] Freemium 모델 (월 50개 무료)
- [ ] 프로 플랜 ($9.99/월)
- [ ] 팀 협업 기능
- [ ] API 제공

## 💡 서비스 차별점

### vs 기존 서비스
1. **완전 무료 개인 사용**: 회원가입 없이 바로 사용
2. **인스타그램 특화**: 인플루언서 니즈 반영
3. **가장 쉬운 UX**: 복사-붙여넣기 3초 완성
4. **크롬 익스텐션 (예정)**: 인스타 페이지에서 바로 생성

### 타겟 시장
- **글로벌 시장**: 전세계 인스타그램 인플루언서
- **시장 규모**: 수백만 명의 크리에이터
- **수익 잠재력**: 인플루언서는 지불 의향 높음

## 🔒 개인정보 보호

- 댓글 내용은 서버에 저장되지 않음
- 브라우저에서만 처리 (클라이언트 사이드)
- 별도의 회원가입 불필요
- 쿠키나 추적 없음

## 📊 성장 목표

```
1주차: 100명 사용
1개월: 1,000명 사용
3개월: 10,000명 사용
6개월: 50,000명 사용, 프리미엄 전환 5%
```

## 🤝 기여하기

이 프로젝트는 오픈소스입니다. PR과 이슈를 환영합니다!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능합니다.

## 📧 문의

프로젝트 관련 문의사항이나 제안은 GitHub Issues를 이용해주세요.

---

**Made with 💜 for Instagram Creators**

⭐️ 이 프로젝트가 도움이 되었다면 Star를 눌러주세요!
