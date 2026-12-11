# 최지우 포트폴리오 · 나를 소개하는 웹페이지 처음부터 만들기

> **코디세이 올인원 본과정 1-1 · AI/SW 기초 – 웹 기초와 프론트엔드** 미션 결과물입니다.
> React, Bootstrap 같은 외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 반응형 포트폴리오를 만들었습니다.
> 이 미션의 핵심은 "예쁜 화면"보다 **사용자 이벤트 → 상태 변경 → 화면 업데이트** 흐름을 직접 구현하고 설명하는 것입니다.

| 항목 | 링크 |
| --- | --- |
| 배포 사이트 | https://wldn308.github.io/codyssey-main-1-1/ |
| 저장소 | https://github.com/wldn308/codyssey-main-1-1 |

---

## 목차

0. [동료평가 시연 순서](#0-동료평가-시연-순서)
1. [스크린샷](#1-스크린샷)
2. [사용 기술과 제약 조건](#2-사용-기술과-제약-조건)
3. [폴더 구조](#3-폴더-구조)
4. [과제 목표별 설명 (핵심)](#4-과제-목표별-설명-핵심)
5. [기능 요구사항 체크리스트](#5-기능-요구사항-체크리스트)
6. [보너스 과제](#6-보너스-과제)
7. [기준값 정리](#7-기준값-정리)
8. [만들면서 겪은 문제와 해결](#8-만들면서-겪은-문제와-해결)
9. [실행 및 배포 방법](#9-실행-및-배포-방법)

---

## 0. 동료평가 시연 순서

배포 사이트를 옆에 띄워 두고 아래 순서로 보여 주며 설명합니다.

| 순서 | 보여줄 것 | 하는 방법 | 설명 포인트 |
| --- | --- | --- | --- |
| 1 | 전체 구성 | 맨 위부터 끝까지 스크롤 | Hero → About → Skills → Projects → Contact → Footer, 6개 섹션 |
| 2 | 스크롤 효과 | 천천히 스크롤 | 60px부터 헤더 배경 생김, 300px부터 ↑ 버튼, 섹션이 아래에서 떠오르는 애니메이션 |
| 3 | 메뉴 이동 | 상단 메뉴 클릭 | 해당 섹션으로 부드럽게 이동 |
| 4 | 다크 모드 | 🌙 클릭 → `F5` 새로고침 | 새로고침해도 유지 = localStorage 저장 |
| 5 | 반응형 | `F12` → `Ctrl+Shift+M` → 폭 조절 | 768px 미만에서 햄버거 메뉴(☰), 카드 열 개수 자동 변경 |
| 6 | GitHub API | Projects 섹션 | 내 저장소를 API로 받아와 카드로 그림, 언어 필터 클릭 |
| 7 | 로딩 상태 | `F12` → Network → `No throttling`을 `Slow 4G`로 → 새로고침 | 데이터 받는 동안 스피너 + "로딩 중..." |
| 8 | 에러 상태 | Network 탭에서 `api.github.com` 요청 우클릭 → **Block request URL** → 새로고침 | "프로젝트를 불러올 수 없습니다" + 다시 시도 버튼 (시연 후 차단 해제) |
| 9 | 폼 검사 | 빈 칸으로 Send → 이메일에 `abc` 입력 | 칸 아래에 에러 메시지, 형식 검사 |
| 10 | 폼 전송 | 정상 입력 후 Send | "전송 중..." → 성공 메시지, 실제 메일 도착 (Formspree) |
| 11 | 코드 설명 | 아래 [4장](#4-과제-목표별-설명-핵심) | 과제 목표 6가지를 코드 위치와 함께 설명 |

---

## 1. 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) | ![다크 모드 화면](screenshots/dark.png) |

---

## 2. 사용 기술과 제약 조건

**사용 기술**

- **HTML5** – 시맨틱 태그, 접근성 속성(`alt`, `label for`, `aria-*`)
- **CSS3** – CSS 변수, Flexbox, Grid, 미디어 쿼리, transition / animation
- **JavaScript (ES6+)** – DOM 조작, 이벤트, `fetch` + `async/await`, Intersection Observer, localStorage
- **외부 서비스** – GitHub REST API(저장소 목록), Formspree(문의 메일 전송)
- **허용된 리소스** – Google Fonts(Noto Sans KR, JetBrains Mono)
- **개발 / 배포** – VS Code + Live Server, GitHub Pages

**PDF 제약 조건 준수 여부**

| 제약 조건 | 지켰는지 | 확인 방법 |
| --- | --- | --- |
| React, Vue, jQuery, Bootstrap, Tailwind 등 금지 | ✅ | `index.html`에 외부 스크립트/CSS 라이브러리 없음 |
| `var` 대신 `const`, `let` | ✅ | `main.js`에서 `var` 검색 시 0건 |
| HTML `onclick` 대신 `addEventListener` | ✅ | `index.html`에서 `onclick` 검색 시 0건 |
| 인라인 스타일(`style="..."`) 금지 | ✅ | 모든 스타일은 `css/style.css`, JS도 `style` 대신 `classList` 사용 |
| 최신 Chrome에서 동작 | ✅ | Chrome에서 전체 기능 확인 |

---

## 3. 폴더 구조

```
codyssey-main-1-1/
├── index.html          # 페이지 구조 (시맨틱 마크업)
├── css/
│   └── style.css       # 스타일: 변수 → 기본 → 섹션별 → 768px → 1024px 순서
├── js/
│   ├── theme-init.js   # 화면이 그려지기 전에 저장된 테마 적용 (깜빡임 방지)
│   └── main.js         # DOM 조작, 이벤트, 상태 관리, API 연동 (defer로 로드)
├── images/
│   ├── profile.svg     # 프로필 이미지
│   └── favicon.svg     # 브라우저 탭 아이콘
├── screenshots/        # README용 스크린샷
└── README.md
```

**왜 이렇게 나눴나요?**
역할별로 파일을 분리하면 "구조는 HTML, 모양은 CSS, 동작은 JS"에서 찾으면 되기 때문에 수정할 곳을 바로 찾을 수 있습니다.
`main.js`도 안에서 기능별(다크 모드 → 메뉴 → 스크롤 → Skills → Projects → 폼 → 타이핑)로 주석 구역을 나눠 두었습니다.

---

## 4. 과제 목표별 설명 (핵심)

PDF의 **"3. 과제 목표"**에 나온 6가지를 하나씩 설명합니다.
각 항목은 **한 줄 답 → 내 프로젝트에서는 → 코드 위치 → 예상 질문** 순서입니다.

> 줄 번호는 현재 코드 기준입니다. VS Code에서 `Ctrl+G` → 줄 번호 입력으로 바로 이동할 수 있습니다.

### 4-1. 시맨틱 태그를 왜 쓰고, 구조를 어떤 기준으로 설계했나요?

**한 줄 답**
`div`만 쓰면 브라우저·검색엔진·스크린 리더가 "이 영역이 무엇인지" 알 수 없습니다. 시맨틱 태그는 **태그 이름 자체가 역할을 설명**해서 접근성과 가독성이 좋아집니다.

**내 프로젝트에서는**

| 태그 | 쓴 곳 | 이유 |
| --- | --- | --- |
| `<header>` | 상단 고정 바 (`index.html` 25줄) | 페이지의 머리말 영역 |
| `<nav>` | 메뉴 (26줄) | 다른 섹션으로 이동하는 링크 묶음 |
| `<main>` | 본문 전체 (50줄) | 페이지의 핵심 내용은 하나뿐이라 한 번만 사용 |
| `<section>` | Hero / About / Skills / Projects / Contact (52, 72, 99, 108, 125줄) | 제목(`h1`, `h2`)을 가진 주제별 덩어리 |
| `<article>` | 프로젝트 카드 하나하나 (`main.js` 233줄 `createCardHTML`) | 카드 하나만 떼어 놓아도 의미가 완결되는 독립 콘텐츠 |
| `<figure>` | 프로필 사진 (76줄) | 본문에 딸린 이미지 |
| `<footer>` | 저작권, 소셜 링크 (157줄) | 페이지의 꼬리말 |

**구조 설계 기준**
1. PDF가 요구한 6개 섹션을 **위에서 아래로 읽는 순서**(인사 → 나는 누구 → 할 줄 아는 것 → 만든 것 → 연락 → 마무리)로 배치했습니다.
2. 각 `section`에 `id`를 붙여 메뉴의 앵커 링크(`href="#about"`)와 연결했습니다.
3. 제목 단계는 페이지 제목 `h1` 1개, 섹션 제목 `h2`, 카드 제목 `h3`로 건너뛰지 않게 맞췄습니다.

**접근성으로 추가한 것**
- 모든 이미지에 의미 있는 `alt` (77줄)
- 폼의 `<label for="name">` ↔ `<input id="name">` 연결 (132, 138, 144줄) → 라벨을 눌러도 입력칸에 포커스가 갑니다
- 버튼에 `aria-label` (예: 햄버거 버튼 "메뉴 열기"), 에러/결과 메시지에 `aria-live`

**예상 질문**
- *section과 article 차이는?* → `section`은 "주제별 묶음", `article`은 "따로 떼어 내도 완결된 콘텐츠"입니다. 프로젝트 카드는 카드 하나만 봐도 의미가 통해서 `article`로 했습니다.
- *div는 아예 안 썼나요?* → 의미 없이 레이아웃만 잡는 곳(예: `.container`, `.form__group`)에는 `div`를 썼습니다. 의미가 있는 영역에만 시맨틱 태그를 썼습니다.

---

### 4-2. Flexbox와 Grid의 차이, 언제 무엇을 선택하나요?

**한 줄 답**
**Flexbox는 1차원**(한 줄로 가로 또는 세로 정렬), **Grid는 2차원**(가로·세로 칸을 동시에 나누는 바둑판)입니다.

| | Flexbox | Grid |
| --- | --- | --- |
| 방향 | 한 방향 (행 **또는** 열) | 두 방향 (행 **과** 열) |
| 잘 맞는 곳 | 메뉴 바, 버튼 묶음, 가운데 정렬 | 카드 목록, 갤러리처럼 칸이 반복되는 레이아웃 |
| 기준 | 내용물 크기에 맞춰 배치 | 칸(틀)을 먼저 정하고 내용을 채움 |

**내 프로젝트에서는**

- **네비게이션 → Flexbox** (`style.css` 220~226줄)
  ```css
  .nav {
    display: flex;
    align-items: center;
    justify-content: space-between; /* 로고 왼쪽, 메뉴 오른쪽 */
  }
  ```
  로고와 메뉴를 **한 줄**에 놓고 양 끝으로 벌리기만 하면 되니까 Flexbox가 맞습니다.

- **Projects 카드 → Grid** (`style.css` 519~523줄)
  ```css
  .projects__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
  ```
  - `minmax(280px, 1fr)` : 카드 한 칸은 **최소 280px**, 남는 공간은 똑같이 나눔
  - `auto-fit` : 화면 폭에 280px 칸이 몇 개 들어가는지 **브라우저가 자동 계산**
  - 결과: 미디어 쿼리 없이도 모바일 1열 → 태블릿 2열 → 데스크톱 3열로 바뀝니다
- Skills 카드도 같은 방식의 Grid입니다 (456줄).

**예상 질문**
- *카드를 Flexbox로 하면 안 되나요?* → `flex-wrap`으로도 가능하지만, 마지막 줄 카드 너비가 다르게 늘어나는 등 칸을 맞추기 어렵습니다. 칸이 반복되는 목록은 Grid가 더 간단합니다.

**반응형(모바일 퍼스트)도 함께 설명**
- 기본 CSS는 **모바일 화면 기준**으로 쓰고, 화면이 커질 때만 `@media (min-width: ...)`로 덮어썼습니다.
  - 768px 이상(태블릿, 818줄): 햄버거 숨김, 메뉴 가로 배치, About 사진·글 가로 배치
  - 1024px 이상(데스크톱, 878줄): 글자와 여백 확대
- 모바일 메뉴는 화면 밖에 숨겨 두었다가(239줄 `transform: translateX(100%)`), `.active` 클래스가 붙으면 들어옵니다(257줄).

---

### 4-3. querySelector로 DOM을 선택하고 addEventListener로 이벤트를 연결하는 흐름

**한 줄 답**
① **찾고**(querySelector) → ② **기다리고**(addEventListener) → ③ **바꾼다**(classList / textContent / innerHTML)

**내 프로젝트에서는 – 햄버거 메뉴 예시** (`main.js` 16~17줄, 90~96줄)
```js
// ① 찾기: HTML 요소를 JS 변수로 가져옴
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');

// ② 기다리기: 클릭되면 실행할 함수를 등록
hamburger.addEventListener('click', () => {
  // ③ 바꾸기: active 클래스를 붙였다 뗐다 → CSS가 메뉴를 보이거나 숨김
  const isOpen = navMenu.classList.toggle('active');
  hamburger.classList.toggle('active', isOpen);
});
```

**사용한 DOM API 정리**

| 종류 | 사용한 것 | 예시 위치 |
| --- | --- | --- |
| 선택 | `querySelector`, `querySelectorAll` | `main.js` 15~29줄 |
| 내용 변경 | `textContent` (글자만), `innerHTML` (HTML 통째로) | 폼 에러 메시지 / 카드 목록 렌더링 |
| 클래스 조작 | `classList.add`, `remove`, `toggle` | 헤더 `.scrolled`, 메뉴 `.active`, 버튼 `.show` |

**다룬 이벤트**

| 이벤트 | 어디서 | 하는 일 |
| --- | --- | --- |
| `click` | 햄버거, 다크 모드, 메뉴 링크, ↑ 버튼, 필터, 다시 시도 | 상태 변경 |
| `scroll` | `window` (150줄) | 헤더 배경, ↑ 버튼, 현재 메뉴 표시 |
| `input` | 폼 입력칸 (445줄) | 입력할 때마다 유효성 검사 |
| `submit` | 문의 폼 (474줄) | 전체 검사 후 전송 |

**`event.preventDefault()`는 왜 썼나요?**
- **폼 submit** (475줄): 기본 동작은 "페이지 새로고침하며 전송"입니다. 막아야 JS로 검사하고 화면 이동 없이 결과를 보여 줄 수 있습니다.
- **앵커 링크 click** (112줄): 기본 동작은 "순간 이동"입니다. 막고 `scrollIntoView({ behavior: 'smooth' })`로 부드럽게 이동시켰습니다.

**script에 `defer`를 붙인 이유** (`index.html` 21줄)
`<head>`에 있는 스크립트는 기본적으로 HTML을 다 읽기 전에 실행되어 `querySelector`가 요소를 못 찾을 수 있습니다. `defer`를 붙이면 **HTML을 끝까지 읽은 뒤** 실행되므로 요소를 안전하게 선택할 수 있습니다.

**예상 질문**
- *버튼이 나중에 생기면 이벤트를 어떻게 다나요?* → 필터 버튼과 "다시 시도" 버튼은 API 결과에 따라 새로 그려집니다. 그래서 버튼마다 달지 않고 **항상 있는 부모 요소에 한 번만** 달았습니다(이벤트 위임, 356~363줄). `event.target.closest('.filter__btn')`으로 어떤 버튼이 눌렸는지 확인합니다.

---

### 4-4. 화살표 함수, 구조분해 할당, 배열 메서드(map / filter)는 왜 필요하고 어떻게 썼나요?

**① 화살표 함수** – 함수를 짧게 쓰는 문법
```js
// 기존
function formatDate(iso) { return new Date(iso).toLocaleDateString('ko-KR'); }
// 화살표 함수
const formatDate = (iso) => new Date(iso).toLocaleDateString('ko-KR');
```
이벤트 핸들러나 `map`에 넘기는 짧은 함수가 많아서, 코드가 훨씬 간결해집니다. 거의 모든 함수를 화살표 함수로 작성했습니다.

**② 구조분해 할당** – 객체/배열에서 필요한 값만 꺼내 변수로 만드는 문법
```js
// main.js 233줄 createCardHTML – GitHub 데이터에서 필요한 값만 꺼냄
const { name, description, html_url: htmlUrl, stargazers_count: stars } = repo;

// main.js 195줄 renderSkills – map의 매개변수에서 바로 꺼냄
skills.map(({ name, icon, level }) => `...`);
```
`repo.name`, `repo.description`... 을 반복해서 쓰지 않아도 되고, `html_url: htmlUrl`처럼 **이름을 바꿔서** 꺼낼 수도 있습니다.

**③ 배열 메서드**

| 메서드 | 하는 일 | 내 코드에서 |
| --- | --- | --- |
| `map` | 배열의 각 요소를 **다른 모양으로 변환** | GitHub 데이터 배열 → 카드 HTML 문자열 배열 (313줄) |
| `filter` | 조건에 맞는 요소만 **남김** | 포크 저장소 제외(345줄), 선택한 언어만 표시(300줄) |
| `forEach` | 각 요소에 **작업만 수행** (반환값 없음) | 메뉴 링크마다 이벤트 등록(106줄), 폼 필드마다 검사 |

```js
// main.js 300~313줄: filter로 고르고 → map으로 HTML 변환 → join으로 합쳐서 화면에 넣기
const visibleRepos = filter === 'All' ? repos : repos.filter((repo) => getLanguage(repo) === filter);
projectsGrid.innerHTML = visibleRepos.map(createCardHTML).join('');
```

**④ 템플릿 리터럴** – 백틱(`` ` ``) 안에 `${변수}`로 값을 넣어 HTML을 만드는 문법 (카드, 스킬, 상태 메시지 생성에 사용)

**왜 필요한가요?**
`for`문으로 빈 문자열에 하나씩 더하는 대신, **"데이터 → 화면"을 한 줄로 표현**할 수 있습니다. 이 방식이 React에서 목록을 그릴 때(`items.map(item => <Card />)`) 그대로 쓰입니다.

**예상 질문**
- *map과 forEach 차이는?* → `map`은 변환한 **새 배열을 돌려주고**, `forEach`는 아무것도 돌려주지 않습니다. 결과가 필요하면 `map`, 실행만 하면 `forEach`를 씁니다.

---

### 4-5. fetch와 async/await로 데이터를 가져오고, 로딩/성공/실패를 어떻게 표현했나요?

**한 줄 답**
요청 **전에** 상태를 `loading`으로 바꾸고, `await`로 응답을 기다린 뒤 성공하면 `success`, 실패하면 `catch`에서 `error`로 바꿉니다. 화면은 이 상태값을 보고 그려집니다.

**코드 흐름** (`main.js` 317~353줄 `fetchRepos`)
```js
const fetchRepos = async () => {
  setProjectsState({ status: 'loading' });          // 1. 로딩 상태 → 스피너 표시

  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?...`);

    if (response.status === 403) throw new Error('요청 한도 초과...'); // 2. 레이트 리밋
    if (response.status === 404) throw new Error('사용자 없음...');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    const repos = data.filter(({ fork }) => !fork);  // 포크 제외
    setProjectsState({ status: 'success', repos });  // 3. 성공 → 카드 표시
  } catch (error) {
    setProjectsState({ status: 'error', errorMessage: error.message }); // 4. 실패 → 에러 + 다시 시도
  }
};
```

**4가지 상태와 화면** (`main.js` 273~315줄 `renderProjects`)

| 상태 | 조건 | 화면 |
| --- | --- | --- |
| 로딩 | `status === 'loading'` | 스피너 + "로딩 중..." |
| 성공 | `status === 'success'` + 데이터 있음 | 카드 목록 |
| 에러 | `status === 'error'` | "프로젝트를 불러올 수 없습니다" + 원인 + **다시 시도** 버튼 |
| 빈 상태 | 성공했지만 표시할 저장소 0개 | "표시할 프로젝트가 없습니다" |

**포인트**
- **`fetch`는 404, 403이어도 에러를 던지지 않습니다.** 네트워크가 끊긴 경우에만 실패합니다. 그래서 `response.ok`와 `status`를 직접 확인해서 `throw` 했습니다.
- **403 = 레이트 리밋**: 로그인 없이 쓰는 GitHub API는 시간당 60회 제한이 있습니다. 초과하면 응답 헤더 `X-RateLimit-Reset`을 읽어 "몇 시에 다시 시도하세요"라고 알려 줍니다.
- **다시 시도** 버튼은 같은 `fetchRepos()`를 다시 호출합니다.
- API에서 받은 글자는 `escapeHTML`(35줄)로 바꾼 뒤 `innerHTML`에 넣었습니다. 저장소 설명에 HTML 코드가 들어 있어도 실행되지 않게 하기 위해서입니다(XSS 방지).
- 문의 폼 전송(`sendMessage`, 455줄)도 같은 패턴입니다: `submitting` → `success` / `error`.

**예상 질문**
- *async/await 없이 하면?* → `fetch(...).then(res => res.json()).then(data => ...)`처럼 `.then`을 이어 붙여야 합니다. `async/await`는 같은 일을 **위에서 아래로 읽히는 코드**로 쓸 수 있게 해 줍니다.
- *try/catch는 왜?* → 네트워크 끊김, 서버 오류, 내가 던진 에러를 **한 곳에서 처리**해서 화면에 에러 상태를 보여 주기 위해서입니다. 없으면 에러가 나도 화면은 계속 "로딩 중..."에 멈춰 있습니다.

---

### 4-6. 이벤트 → 상태 변경 → DOM 업데이트는 어떻게 연결되나요? (React의 기초)

**한 줄 답**
이벤트 핸들러는 **상태(데이터)만 바꾸고**, 화면은 **render 함수가 상태를 보고 다시 그립니다.** 화면을 직접 여기저기 고치지 않습니다.

```
 [사용자 이벤트]  →  [상태 객체 변경]  →  [render 함수 호출]  →  [DOM 업데이트]
   클릭, 입력         themeState 등        renderTheme() 등        클래스, 내용 변경
```

**내 프로젝트의 4가지 흐름** (PDF 요구: 3가지 이상)

| # | 이벤트 | 상태 | render 함수 | 화면 변화 |
| --- | --- | --- | --- | --- |
| 1 | 🌙 버튼 클릭 (67줄) | `themeState.current` = `'dark'`/`'light'` (51줄) | `renderTheme()` (55줄) | `<html data-theme="dark">` → CSS 변수가 바뀌어 전체 색 변경 |
| 2 | 페이지 로드 / 다시 시도 클릭 | `projectsState.status` = `loading`/`success`/`error` (217줄) | `renderProjects()` (273줄) | 스피너 / 카드 / 에러 메시지 중 하나 |
| 3 | 입력칸 `input`, 폼 `submit` | `formState.errors`, `submitStatus` (390줄) | `renderForm()` (400줄) | 에러 문구 표시/숨김, 테두리 색, 버튼 "전송 중..." |
| 4 | 필터 버튼 클릭 (360줄) | `projectsState.filter` = `'Python'` 등 | `renderProjects()` | 해당 언어 카드만 표시 |

**예시: 다크 모드 코드** (`main.js` 51~69줄)
```js
const themeState = { current: 'light' };            // 상태

const renderTheme = () => {                          // 상태 → 화면
  document.documentElement.setAttribute('data-theme', themeState.current);
};

const setTheme = (nextTheme) => {                    // 상태 변경 + 저장 + 다시 그리기
  themeState.current = nextTheme;
  localStorage.setItem('theme', nextTheme);
  renderTheme();
};

themeToggle.addEventListener('click', () => {        // 이벤트
  setTheme(themeState.current === 'dark' ? 'light' : 'dark');
});
```

**왜 이렇게 나눴나요?**
- 화면이 어떻게 보일지는 **상태만 보면 알 수 있습니다.** 버그가 나면 "상태가 틀렸나, render가 틀렸나"만 보면 됩니다.
- 같은 상태를 바꾸는 이벤트가 여러 개여도(예: 페이지 로드, 다시 시도, 필터 클릭 → 모두 `renderProjects`) 화면 그리는 코드는 한 곳뿐입니다.

**React와의 연결**

| 이 프로젝트 | React |
| --- | --- |
| `themeState` 객체 | `const [theme, setTheme] = useState('light')` |
| `setTheme()` 안에서 `renderTheme()` 직접 호출 | `setTheme()`만 부르면 React가 **자동으로** 다시 그림 |
| `innerHTML = repos.map(...).join('')` | `{repos.map(repo => <Card />)}` |
| `addEventListener('click', ...)` | `<button onClick={...}>` |

즉, 이 미션에서 손으로 한 "상태 바꾸고 → render 호출"을 React는 자동으로 해 주는 것입니다.

---

## 5. 기능 요구사항 체크리스트

PDF **"4. 기능 요구 사항"** 1~10번 기준입니다.

| # | 요구사항 | 상태 | 어디서 확인 |
| --- | --- | --- | --- |
| 1 | 폴더 구조 분리 (`index.html`, `css/`, `js/`, `images/`), 외부 CSS·JS 연결, Live Server | ✅ | [3장](#3-폴더-구조), `index.html` 17~21줄 |
| 2 | 시맨틱 태그, 6개 섹션, 앵커 링크, `alt`, `label for` | ✅ | [4-1](#4-1-시맨틱-태그를-왜-쓰고-구조를-어떤-기준으로-설계했나요) |
| 3 | CSS 변수(`:root`), 다크 모드 변수(`[data-theme="dark"]`) | ✅ | `style.css` 4줄, 44줄 |
| 3 | 네비게이션 Flexbox, 카드 Grid(`auto-fit`, `minmax`) | ✅ | [4-2](#4-2-flexbox와-grid의-차이-언제-무엇을-선택하나요) |
| 3 | 모바일 퍼스트, 768px / 1024px, 모바일 햄버거 | ✅ | `style.css` 818줄, 878줄 |
| 3 | hover + transition, 카드 box-shadow | ✅ | `style.css` 525~540줄 (`.card`, `.card:hover`) |
| 4 | `defer`, `const`/`let`만, `addEventListener`만 | ✅ | [2장 제약 조건](#2-사용-기술과-제약-조건) |
| 4 | `querySelector(All)`, `textContent`/`innerHTML`, `classList` | ✅ | [4-3](#4-3-queryselector로-dom을-선택하고-addeventlistener로-이벤트를-연결하는-흐름) |
| 4 | `click`, `submit`, `scroll`, `input` 이벤트, `preventDefault()` | ✅ | [4-3](#4-3-queryselector로-dom을-선택하고-addeventlistener로-이벤트를-연결하는-흐름) |
| 5a | 햄버거 메뉴 `classList.toggle('active')` | ✅ | `main.js` 90줄 |
| 5b | 부드러운 스크롤 | ✅ | `main.js` 106줄 |
| 5c | 스크롤 탑 버튼 (300px) | ✅ | `main.js` 144줄, 159줄 |
| 5d | 네비게이션 배경 변경 (60px) | ✅ | `main.js` 138줄, `style.css` 214줄 |
| 5e | 다크 모드 + localStorage 유지 | ✅ | `main.js` 51~69줄, `js/theme-init.js` |
| 5f | 스크롤 애니메이션 (threshold 0.2) | ✅ | `main.js` 168줄, `style.css` 785줄 |
| 6 | 문의 폼(이름, 이메일, 메시지), 필수값·이메일 형식 검사, 필드 근처 에러, 성공 메시지 | ✅ | `main.js` 372~515줄 |
| 7 | 화살표 함수, 템플릿 리터럴, 구조분해, `map`/`filter`/`forEach` | ✅ | [4-4](#4-4-화살표-함수-구조분해-할당-배열-메서드mapfilter는-왜-필요하고-어떻게-썼나요) |
| 8 | `fetch` + `async/await`, 로딩/성공/에러/빈 상태, `try/catch`, 403 처리 | ✅ | [4-5](#4-5-fetch와-asyncawait로-데이터를-가져오고-로딩성공실패를-어떻게-표현했나요) |
| 9 | 상태 → 렌더링 흐름 3가지 이상 | ✅ (4가지) | [4-6](#4-6-이벤트--상태-변경--dom-업데이트는-어떻게-연결되나요-react의-기초) |
| 10 | GitHub Pages 배포, README(설명·기술·URL·스크린샷) | ✅ | 이 문서 맨 위 |

---

## 6. 보너스 과제

| 보너스 | 상태 | 구현 내용 | 코드 위치 |
| --- | --- | --- | --- |
| 1. 프로젝트 필터링 | ✅ | 저장소 언어 목록으로 버튼을 만들고(`new Set`으로 중복 제거), `filter()`로 목록 변경 | `main.js` 253줄, 300줄 |
| 2. 타이핑 효과 | ✅ | `setTimeout`으로 한 글자씩 쓰고 지우기를 반복, 문구 3개 순환 | `main.js` 526줄 |
| 3. 폼 실제 전송 | ✅ | Formspree에 `fetch`로 POST, 전송 중 버튼 비활성화(중복 전송 방지), 실패 시 에러 표시 | `main.js` 455줄 |
| 4. 시스템 다크 모드 감지 | ✅ | 저장된 설정이 없으면 `prefers-color-scheme`을 따르고, 시스템 설정이 바뀌면 자동 반영 | `js/theme-init.js`, `main.js` 72줄 |

---

## 7. 기준값 정리

PDF에서 "자유롭게 바꿔도 되지만 README에 명시"하라고 한 값입니다. 모두 `main.js` 맨 위 상수로 모아 두었습니다.

| 항목 | 값 | 위치 |
| --- | --- | --- |
| 스크롤 탑 버튼이 나타나는 위치 | **300px** | `main.js` 8줄 `SCROLL_TOP_THRESHOLD` |
| 네비게이션 배경이 바뀌는 위치 | **60px** | `main.js` 9줄 `HEADER_SCROLL_THRESHOLD` |
| Intersection Observer 임계값 | **0.2** (요소가 20% 보이면 애니메이션) | `main.js` 10줄 `REVEAL_THRESHOLD` |
| 메시지 최소 길이 | 10자 | `main.js` `validators.message` |

---

## 8. 만들면서 겪은 문제와 해결

| 문제 | 원인 | 해결 |
| --- | --- | --- |
| VS Code에서 **Open with Live Server** 메뉴가 안 보임 | 폴더를 열 때 "신뢰하지 않음"을 골라 **제한 모드(Restricted Mode)**가 됨 → 확장 프로그램이 꺼짐 | 상단 제한 모드 표시를 눌러 **Trust** 선택 |
| Projects에 "사용자를 찾을 수 없습니다" 에러 | `GITHUB_USERNAME`에 GitHub 아이디가 아니라 **이메일**을 넣음 → API가 404 응답 | 실제 GitHub 아이디(`wldn308`)로 수정. 덕분에 에러 상태 UI가 잘 동작하는 것도 확인 |
| 코드를 자주 저장하면 GitHub API가 403 | Live Server는 저장할 때마다 새로고침 → 시간당 60회 제한에 금방 도달 | 403일 때 재시도 가능 시각을 보여 주도록 처리, 개발 중엔 새로고침 횟수 주의 |
| 다크 모드로 새로고침하면 잠깐 흰 화면이 번쩍임 | `main.js`는 `defer`라 화면이 그려진 **뒤에** 테마가 적용됨 | 테마만 적용하는 작은 스크립트(`theme-init.js`)를 CSS보다 **먼저** 실행 |
| 한글이 단어 중간에서 줄바꿈됨 ("반/응형") | 브라우저 기본값은 한글을 글자 단위로 줄바꿈 | `body`에 `word-break: keep-all` 추가 |

---

## 9. 실행 및 배포 방법

**로컬 실행**
1. 저장소를 내려받습니다.
2. VS Code로 폴더를 열고 (제한 모드면 **Trust**), Live Server 확장을 설치합니다.
3. `index.html` 우클릭 → **Open with Live Server**

**GitHub Pages 배포**
1. 저장소 **Settings → Pages**
2. Source: `Deploy from a branch`, Branch: `main` / `/ (root)` → **Save**
3. 1~2분 뒤 https://wldn308.github.io/codyssey-main-1-1/ 에서 확인
