# do it;

간편하게 할 일을 기록하고 관리할 수 있는 Todo List 서비스입니다. 할 일의 생성부터 완료 상태 관리, 상세 정보 수정 및 이미지 첨부까지 지원합니다.

## 🔗 배포 주소

https://todo-list-c.vercel.app/

## 🛠 기술 스택

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Data Fetching:** Fetch API
- **Server State Management:** TanStack Query
- **Development Tools:** TanStack Query Devtools

## ✨ 주요 기능

### 할 일 목록 (`/`)

- 진행 중인 할 일과 완료된 할 일 구분
- 새로운 할 일 추가
- 체크박스를 통한 완료 상태 변경
- 할 일 상세 페이지 이동
- 목록 로딩 및 에러 상태 처리

### 할 일 상세 (`/items/[itemId]`)

- 할 일 이름 및 완료 상태 수정
- 메모 작성 및 수정
- 이미지 첨부 및 변경
  - 이미지 파일 형식 검증
  - 파일 크기 5MB 이하 제한
  - 파일명 검증 (영문, `.`, `_`, `-`만 허용)
- 할 일 삭제

### 반응형 UI

- 모바일, 태블릿, 데스크톱 화면 지원

## 💡 주요 구현 사항

### 1. TanStack Query를 활용한 서버 상태 관리

- 서버 컴포넌트에서 Todo 목록을 사전 조회하고 Hydration을 통해 클라이언트 캐시에 전달
- `useQuery`를 활용한 Todo 목록 조회
- `useMutation`을 활용한 Todo 추가·수정·삭제, 상태 변경 및 이미지 업로드
- 완료 상태 변경 시 낙관적 업데이트 적용
- 완료 상태 변경 실패 시 이전 상태로 롤백
- 데이터 변경 후 Query Invalidation을 통한 캐시 동기화

### 2. 서버 컴포넌트와 클라이언트 컴포넌트의 역할 분리

- 서버 컴포넌트에서 초기 Todo 데이터 조회
- 클라이언트 컴포넌트에서 사용자 상호작용 및 데이터 변경 처리
- 상세 데이터는 폼의 초기값으로 사용하므로 기존 서버 조회 방식을 유지하고, 변경 작업에만 `useMutation` 적용

### 3. 이미지 업로드 및 미리보기 처리

- 업로드 전 파일 형식, 파일명 및 용량 검증
- `URL.createObjectURL`을 활용한 이미지 미리보기
- 미리보기 URL 사용 후 `URL.revokeObjectURL`로 리소스 정리
- 업로드 실패 시 기존 이미지 상태 복구

### 4. 컴포넌트 및 데이터 로직 분리

- 공용 UI 컴포넌트를 분리하여 재사용성 확보
- Todo 목록 및 상세 페이지의 데이터 관리 로직을 커스텀 훅으로 분리
- Query Key를 별도 모듈로 관리하여 캐시 접근 방식 통일

### 5. 데이터 캐시 관리

- 조회 API 요청에 `cache: 'no-store'`를 적용하여 Next.js Data Cache 사용 방지
- TanStack Query를 활용한 서버 상태 캐싱 및 데이터 동기화

## 📂 프로젝트 구조

```text
src/
├── app/
│   ├── items/
│   │   └── [itemId]/
│   │       ├── loading.tsx
│   │       └── page.tsx
│   ├── error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
│   ├── buttons/
│   │   ├── Button.tsx
│   │   └── IconButton.tsx
│   ├── CheckListItem.tsx
│   ├── CheckListItemDetail.tsx
│   ├── Container.tsx
│   ├── Gnb.tsx
│   └── TodoInput.tsx
├── features/
│   └── todos/
│       ├── hooks/
│       │   ├── useTodoDetailMutations.ts
│       │   ├── useTodoListMutations.ts
│       │   └── useTodosQuery.ts
│       ├── EmptyTodoList.tsx
│       ├── TodoDetailSection.tsx
│       ├── TodoImageSection.tsx
│       ├── TodoList.tsx
│       ├── TodoMemoSection.tsx
│       ├── TodoSection.tsx
│       └── validateImage.ts
├── lib/
│   └── api/
│       └── api.ts
├── provider/
│   └── QueryProvider.tsx
├── types/
│   └── todos.ts
├── constant.ts
└── queryKeys.ts
```

## 🚀 실행 방법

### 1. 설치

```bash
git clone https://github.com/hyeonw8/Todo_List_c.git
cd Todo_List_c
npm install
```

### 2. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 만들고 아래 값을 입력합니다.

```env
NEXT_PUBLIC_API_URL=https://assignment-todolist-api.vercel.app/api
NEXT_PUBLIC_IMG_API_URL=https://assignment-todolist-api.vercel.app/api
NEXT_PUBLIC_TENANT_ID=dvh89
```

### 3. 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 에 접속합니다.

