# do it;

간편하게 할 일을 기록하고 관리할 수 있는 Todo List 서비스입니다.

## 🔗 배포 주소

https://todo-list-c.vercel.app/

## 🛠 기술 스택

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Data Fetching:** Fetch API

## ✨ 주요 기능

### 할 일 목록 (`/`)

- 진행 중인 할 일과 완료된 할 일 구분
- 새로운 할 일 추가
- 체크박스를 통한 완료 상태 변경
- 할 일 상세 페이지 이동

### 할 일 상세 (`/todos/[id]`)

- 할 일 이름 및 완료 상태 수정
- 메모 작성 및 수정
- 이미지 첨부
  - 이미지 파일 형식 검증
  - 파일 크기 5MB 이하 제한
  - 영문 파일명 검증
- 할 일 삭제

### 반응형 UI

- 모바일, 태블릿, 데스크톱 화면 지원

## 📂 프로젝트 구조

```text
src/
├── app/
│   ├── todos/
│   │   └── [id]/
│   │       └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── buttons/
│   │   ├── Button.tsx
│   │   └── IconButton.tsx
│   ├── CheckListItem.tsx
│   ├── CheckListItemDetail.tsx
│   ├── Gnb.tsx
│   └── TodoInput.tsx
├── features/
│   └── todos/
│       ├── EmptyTodoList.tsx
│       ├── TodoDetailSection.tsx
│       ├── TodoImageSection.tsx
│       ├── TodoList.tsx
│       ├── TodoSection.tsx
│       └── validateImage.ts
├── lib/
│   └── api/
│       └── api.ts
├── types/
│   └── todos.ts
└── constant.ts
```

## 🚀 실행 방법

```bash
git clone https://github.com/hyeonw8/Todo_List_c
cd Todo_List_c
npm install
npm run dev
```

## 💡 구현 과정에서 고려한 점

- Next.js 서버 컴포넌트에서 초기 Todo 데이터를 조회하고, 조회 결과를 클라이언트 컴포넌트에 전달하여 초기 화면 렌더링
- 클라이언트 컴포넌트에서 사용자 상호작용 및 Todo 상태 관리
- Todo 완료 상태 변경 시 낙관적 업데이트 적용 및 API 요청 실패 시 기존 상태로 복구
- 이미지 업로드 전 파일명, 파일 형식 및 용량 검증
- 공용 UI 컴포넌트를 분리하여 재사용성 확보
- Tailwind CSS를 활용한 반응형 레이아웃 구현

### 개선 방향

- 클라이언트 측 페이지 전환 및 뒤로 가기 과정에서 발생할 수 있는 데이터 불일치 문제 확인
- 향후 TanStack Query를 도입하여 서버 데이터 캐싱 및 페이지 간 데이터 동기화 개선
