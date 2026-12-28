# DaewooHRD LMS

Next.js App Router + React + TypeScript 기반 LMS 관리자 화면입니다.

## 개발 서버

```bash
npm ci
npm run dev
```

http://localhost:3000/intranet 또는 http://localhost:3000/student 에 접속합니다. `/` 경로는 `/intranet`으로 이동합니다.

학생관리의 과정관리 메뉴에서 `/student/course/list`, `/student/course/register`, `/student/course/training-field` 화면으로 이동할 수 있습니다.
교육관리 메뉴에는 `/student/education/in-progress`, `/student/education/completed`, `/student/education/management-completed` 화면이 있습니다. 과정목록의 상태가 각각 `진행중`, `종료`, `관리종료`인 과정을 표시합니다.

## 빌드

```bash
npm run build
```

현재는 정적 내보내기 설정(output: 'export')으로 `out/`에 배포용 파일이 생성됩니다. Spring Boot API 연결이나 로그인 구현 시 필요한 구조에 맞추어 설정을 조정할 수 있습니다.

## 소스 구조

- `src/app/layout.tsx`: 공통 HTML 레이아웃과 기본 메타데이터
- `src/app/intranet/`: 인트라넷 라우트와 영역 레이아웃
- `src/app/student/`: 학생관리 라우트와 영역 레이아웃
- `src/components/common/`: 공통 사이드바, 헤더, 푸터, 업무 영역 레이아웃, 서비스 정보, 출퇴근 체크
- `src/components/intranet/`: 기존 인트라넷 대시보드, 환영 영역, 카드 배치
- `src/components/student/`: 빈 학생관리 메인 콘텐츠 영역
- `src/components/student/course/`: 과정목록, 훈련분야설정, 과정등록 화면과 공통 제목 컴포넌트
- `src/components/student/education/`: 교육관리 상태별 과정 목록 공통 화면
- `src/config/`: 인트라넷과 학생관리 메뉴 설정
- `src/hooks/`: 출퇴근, 공통 레이아웃, 과정등록 폼, 과정 분류 데이터 상태 훅
- `src/types/`: 업무 영역, 메뉴, 과정등록 및 분류 데이터 타입
- `src/mocks/`: 과정 분류·목록 샘플, 교사 목록, 브라우저 저장용 Mock 데이터
- `src/lib/`: 과정 소개 HTML 정화 함수
- `src/app/globals.css`: 기존 반응형 스타일과 영역별 포인트 컬러

인트라넷 데이터는 샘플입니다. 출퇴근 기록과 과정 분류·목록 Mock 데이터는 브라우저 localStorage에 보관됩니다. 과정등록에서 저장한 과정은 과정목록에 표시됩니다. 이미지 파일 자체는 업로드되지 않으며 목록에는 파일명만 저장됩니다. 훈련직종과 교육과정은 Mock 데이터에서 연결되며 이 연결은 이후 업무 정책에 따라 조정할 수 있습니다. 다른 메뉴는 상세 경로가 없어 안내만 표시합니다. 인증, Spring Boot REST API, MariaDB 및 파일 서버는 아직 연결하지 않았습니다. API를 연결할 때는 HTML 콘텐츠를 서버에서도 정화하고 이미지 업로드 저장 방식을 확정해야 합니다.
