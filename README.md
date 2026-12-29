# 최지우 포트폴리오 · 나를 소개하는 웹페이지 처음부터 만들기

> **코디세이 올인원 본과정 1-1 · AI/SW 기초 – 웹 기초와 프론트엔드** 미션 결과물입니다.
> React, Bootstrap 같은 외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 반응형 포트폴리오를 만들었습니다.
> 이 미션의 핵심은 예쁜 화면보다 **사용자 이벤트 → 상태 변경 → 화면 업데이트** 흐름을 직접 구현하고 설명하는 것입니다.

| 항목 | 링크 |
| --- | --- |
| 배포 사이트 | https://wldn308.github.io/codyssey-main-1-1/ |
| 저장소 | https://github.com/wldn308/codyssey-main-1-1 |

---

## 목차

0. [시연: 화면으로 먼저 보기](#0-시연-화면으로-먼저-보기)
1. [스크린샷](#1-스크린샷)
2. [사용 기술과 제약 조건](#2-사용-기술과-제약-조건)
3. [폴더 구조와 파일을 나눈 이유](#3-폴더-구조와-파일을-나눈-이유)
4. [과제 목표별 설명 (핵심)](#4-과제-목표별-설명-핵심)
5. [기능 요구사항 체크리스트](#5-기능-요구사항-체크리스트)
6. [보너스 과제](#6-보너스-과제)
7. [기준값 정리](#7-기준값-정리)
8. [만들면서 겪은 문제와 해결](#8-만들면서-겪은-문제와-해결)
9. [실행 및 배포 방법](#9-실행-및-배포-방법)

**평가 기준은 여기에서 설명합니다**

| 평가 기준 | 위치 |
| --- | --- |
| 모바일 레이아웃, 다크 모드 유지, 메뉴·애니메이션·맨 위로 버튼, 로딩/에러/빈 상태, 폼 피드백 | [0장](#0-시연-화면으로-먼저-보기) |
| HTML, CSS, JavaScript 파일을 나눈 이유와 역할 | [3장](#3-폴더-구조와-파일을-나눈-이유) |
| 시맨틱 태그를 고른 기준 | [4-1](#4-1-시맨틱-태그를-왜-쓰고-구조를-어떤-기준으로-설계했나요) |
| Flexbox와 Grid를 쓴 곳과 이유, CSS 변수의 이점, 모바일 퍼스트로 쓴 이유 | [4-2](#4-2-flexbox와-grid의-차이-언제-무엇을-선택하나요) |
| `onclick` 대신 `addEventListener`를 쓴 이유 | [4-3](#4-3-queryselector로-dom을-선택하고-addeventlistener로-이벤트를-연결하는-흐름) |
| `map`, `filter`로 GitHub 데이터를 카드로 바꾸는 과정 | [4-4](#4-4-화살표-함수-구조분해-할당-배열-메서드map--filter는-왜-필요하고-어떻게-썼나요) |
| `async/await`, `try/catch`로 성공과 실패를 나누는 흐름 | [4-5](#4-5-fetch와-asyncawait로-데이터를-가져오고-로딩성공실패를-어떻게-표현했나요) |
| 이벤트 → 상태 → 화면 흐름, 상태 객체를 따로 만든 이유 | [4-6](#4-6-이벤트--상태-변경--dom-업데이트는-어떻게-연결되나요-react의-기초) |

---

## 0. 시연: 화면으로 먼저 보기

코드를 보기 전에 완성된 사이트가 어떻게 움직이는지 먼저 보여 드리겠습니다. 배포 사이트를 열고 아래 순서대로 진행합니다.

### 0-1. 전체 구성과 스크롤

**▶ 맨 위에서 끝까지 천천히 스크롤합니다.**

- 인사(Hero) → 소개(About) → 기술(Skills) → 프로젝트(Projects) → 연락처(Contact) → 푸터 순서입니다.
- 조금(60px) 내리면 투명하던 헤더에 배경이 생깁니다. 헤더는 화면에 고정되어 있어서, 배경이 없으면 본문 글자와 겹쳐 읽기 어렵기 때문입니다.
- 300px을 넘게 내리면 오른쪽 아래에 ↑ 버튼이 나타나고, 누르면 맨 위로 올라갑니다. 맨 위에서는 필요 없는 버튼이라 숨겨 두었습니다.
- 각 영역은 화면에 20% 정도 들어왔을 때 떠오르듯 나타납니다. 한 번 나타난 영역은 다시 스크롤해도 반복되지 않습니다.

### 0-2. 다크 모드

**▶ 🌙를 누르고 `F5`로 새로고침합니다.**

- 새로고침해도 어두운 화면이 유지됩니다. 고른 테마를 브라우저 안의 저장 공간인 `localStorage`에 적어 두기 때문입니다.
- 이 저장 공간은 내 브라우저에만 있습니다. 그래서 다른 사람이나 다른 기기의 화면까지 바뀌지는 않습니다.
- 한 번도 고른 적이 없는 방문자에게는 컴퓨터의 다크 모드 설정을 따라 보여 줍니다.

### 0-3. 모바일 화면

**▶ 브라우저 창을 천천히 좁힙니다. 또는 `F12` → `Ctrl+Shift+M`을 누릅니다.**

- 프로젝트 카드의 한 줄 칸 수가 점점 줄어듭니다.
- 너비가 768px보다 좁아지면 가로 메뉴가 사라지고 ☰ 버튼이 나옵니다. 누르면 메뉴가 열리고, 메뉴를 고르면 닫히면서 그 위치로 이동합니다.

### 0-4. GitHub 프로젝트와 네 가지 상태

**▶ Projects에서 언어 버튼을 눌러 봅니다.**

- 카드는 HTML에 미리 적어 둔 것이 아니라, 접속할 때마다 GitHub에서 받아 온 실제 저장소입니다. 그래서 GitHub에 새 저장소를 만들면 코드를 고치지 않아도 카드가 늘어납니다.

**▶ `F12` → Console에 아래 코드를 한 줄씩 넣습니다.**

평소에는 금방 지나가는 화면이라, 상태를 직접 바꿔서 보여 드리겠습니다.

```js
setProjectsState({ status: 'loading' })                         // 로딩: 스피너
setProjectsState({ status: 'error', errorMessage: '테스트' })   // 에러: 이유 + 다시 시도 버튼
setProjectsState({ status: 'success', repos: [] })              // 빈 상태: 저장소가 없다는 안내
fetchRepos()                                                    // 원래대로 되돌리기
```

화면을 직접 고치지 않고 **상태 값만 바꿨는데 화면이 따라 바뀝니다.** 이것이 이 과제의 핵심이고, [4-6](#4-6-이벤트--상태-변경--dom-업데이트는-어떻게-연결되나요-react의-기초)에서 자세히 설명합니다.

실제 상황으로 보고 싶다면 Network 탭에서 속도를 `Slow 4G`로 바꾸고 새로고침하면 로딩 화면이, `api.github.com` 요청을 차단하고 새로고침하면 에러 화면이 나옵니다. 확인한 뒤에는 설정을 되돌립니다.

### 0-5. 문의 폼

**▶ 빈칸인 채로 Send를 누르고, 이메일에 `abc`를 입력합니다.**

- 비어 있거나 형식이 틀린 칸 바로 아래에 이유가 나옵니다. 글자를 고치면 그때마다 다시 검사해서, 올바르게 고치는 순간 문구가 사라집니다.
- 처음부터 빨간 글씨가 나오지는 않습니다. 아직 입력하지도 않은 칸에 에러를 보여 주면 불편하기 때문에, 한 번 들어갔다 나온 칸과 제출할 때만 보여 줍니다.
- 이메일은 `글자@글자.글자` 모양인지만 확인합니다. 실제로 있는 주소인지까지는 알 수 없습니다.

**▶ 올바르게 채우고 Send를 누릅니다.**

- 버튼이 "전송 중..."으로 바뀌며 잠겨서 같은 메일이 두 번 가지 않습니다.
- 이 사이트에는 서버가 없어서 직접 메일을 보낼 수 없습니다. 그래서 **Formspree**라는 서비스가 내용을 받아 제 메일로 전달합니다.
- 전송에 실패하면 이유를 보여 주고, 다시 쓰지 않아도 되도록 입력한 내용은 남겨 둡니다.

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

**제약 조건**

| 제약 조건 | 지켰는지 | 확인 방법 |
| --- | --- | --- |
| React, Vue, jQuery, Bootstrap, Tailwind 등 금지 | ✅ | `index.html`에 외부 스크립트/CSS 라이브러리 없음 |
| `var` 대신 `const`, `let` | ✅ | `main.js`에서 변수 선언 `var` 0건 |
| HTML `onclick` 대신 `addEventListener` | ✅ | `index.html`에서 `onclick` 검색 시 0건 |
| 인라인 스타일(`style="..."`) 금지 | ✅ | 모든 스타일은 `css/style.css`, JS도 `style` 대신 `classList` 사용 |
| 최신 Chrome에서 동작 | ✅ | Chrome에서 전체 기능 확인 |

라이브러리를 쓰면 더 빨리 만들 수 있지만, 그러면 안에서 어떤 일이 일어나는지 모른 채 넘어가기 쉽습니다. 이 과제에서는 원리를 배우기 위해 직접 만들었습니다. GitHub API와 Formspree는 화면을 대신 만들어 주는 라이브러리가 아니라, 데이터를 주고받는 외부 서비스입니다.

---

## 3. 폴더 구조와 파일을 나눈 이유

```
codyssey-main-1-1/
├── index.html          # 구조: 화면에 무엇이 있는지
├── css/
│   └── style.css       # 모양: 어떻게 보이는지
├── js/
│   ├── theme-init.js   # 화면이 그려지기 전에 저장된 테마 적용
│   └── main.js         # 동작: 어떻게 움직이는지
├── images/             # 프로필 이미지, 탭 아이콘
├── screenshots/        # README용 스크린샷
└── README.md
```

사람 몸에 비유하면 HTML은 **뼈대**, CSS는 **옷**, JavaScript는 **근육**입니다. Send 버튼으로 예를 들면, 버튼이 있는 것은 HTML, 파란색인 것은 CSS, 눌렀을 때 빈칸을 검사하는 것은 JavaScript가 맡습니다.

한 파일에 모두 적어도 화면은 똑같이 나옵니다. 그래도 나눈 이유는 세 가지입니다.

1. **고칠 곳을 바로 찾을 수 있습니다.** 색이 이상하면 CSS, 버튼이 안 눌리면 JS만 보면 됩니다.
2. **한쪽을 고쳐도 다른 쪽을 건드리지 않습니다.** 디자인을 바꾸면서 동작 코드를 실수로 지우는 일을 줄일 수 있습니다.
3. **다시 쓸 수 있습니다.** 페이지가 늘어나도 같은 `style.css`를 연결하기만 하면 됩니다.

세 파일은 `index.html`에서 연결합니다. CSS는 `<link>`(18줄), JS는 `<script>`(21줄)로 불러옵니다.

📄 [`index.html` 10~21줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/index.html#L10-L21)

```html
<script src="js/theme-init.js"></script>

<!-- 웹 폰트 (Google Fonts 허용) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">

<link rel="icon" href="images/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="css/style.css">

<!-- defer: HTML 파싱이 끝난 뒤 실행 → DOM 요소를 안전하게 선택 가능 -->
<script src="js/main.js" defer></script>
```

`theme-init.js`만 따로 뺀 이유는 **실행 시점이 달라야 하기 때문**입니다. `main.js`는 HTML을 다 읽은 뒤에 실행됩니다. 테마까지 그때 적용하면, 다크 모드 사용자가 새로고침할 때 흰 화면이 잠깐 번쩍일 수 있습니다. 그래서 테마를 정하는 짧은 코드만 CSS보다 먼저 실행합니다.

📄 [`js/theme-init.js` 3~8줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/theme-init.js#L3-L8)

```js
(() => {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved ?? (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();
```

---

## 4. 과제 목표별 설명 (핵심)

> 설명에 해당하는 코드를 바로 아래에 붙여 두었습니다. **📄 표시가 있는 코드는 실제 파일에서 그대로 가져온 것**이고, 파일 이름을 누르면 GitHub에서 그 줄이 열립니다.

### 4-1. 시맨틱 태그를 왜 쓰고, 구조를 어떤 기준으로 설계했나요?

**▶ `F12` → Elements에서 `<header>`, `<main>`, `<footer>`에 차례로 마우스를 올립니다.** 화면에서 그 영역에 색이 칠해집니다.

시맨틱 태그는 **영역에 이름표를 붙이는 태그**입니다. 이삿짐 상자에 아무것도 안 적혀 있으면 열어 봐야 알지만, "주방"이라고 적혀 있으면 바로 아는 것과 같습니다.

```html
<div>...</div>   <!-- 이름표 없는 상자: 무엇인지 모름 -->
<nav>...</nav>   <!-- 이름표 있는 상자: 메뉴라는 것을 앎 -->
```

전부 `div`로 만들어도 **화면은 똑같이 만들 수 있습니다.** 하지만 시맨틱 태그를 쓰면 다음이 달라집니다.

- **사람:** 코드만 봐도 어디가 메뉴이고 본문인지 보여서 고치기 쉽습니다.
- **스크린 리더:** 화면을 소리로 읽어 주는 프로그램이 "메뉴", "본문"을 구분해 바로 이동할 수 있습니다.
- **검색 엔진:** 어디가 핵심 내용인지 파악하는 데 도움이 됩니다.

**태그를 고른 기준**

| 태그 | 쓴 곳 | 고른 기준 |
| --- | --- | --- |
| `<header>` | 상단 고정 바 (`index.html` 25줄) | 페이지의 머리말 |
| `<nav>` | 메뉴 (26줄) | 다른 위치로 안내하는 링크 묶음 |
| `<main>` | 본문 전체 (50줄) | 핵심 내용은 하나뿐이라 한 번만 사용 |
| `<section>` | Hero, About, Skills, Projects, Contact | 전체를 주제별로 나눈 부분, 각자 제목이 있음 |
| `<article>` | 프로젝트 카드 (`main.js` 233줄) | 하나만 떼어 놓아도 이해되는 내용 |
| `<figure>` | 프로필 사진 (76줄) | 본문에 딸린 그림 |
| `<footer>` | 저작권, 링크 (157줄) | 페이지의 꼬리말 |

헤더 안에 메뉴가 들어 있는 부분입니다.

📄 [`index.html` 25~34줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/index.html#L25-L34)

```html
<header class="header" id="header">
  <nav class="nav container" aria-label="주 메뉴">
    <a href="#hero" class="nav__logo">Jiwoo <span>Choi</span></a>

    <ul class="nav__menu" id="nav-menu">
      <li><a href="#about" class="nav__link">About</a></li>
      <li><a href="#skills" class="nav__link">Skills</a></li>
      <li><a href="#projects" class="nav__link">Projects</a></li>
      <li><a href="#contact" class="nav__link">Contact</a></li>
    </ul>
```

About 영역입니다. `section` 안에 제목 `h2`와 사진 `figure`가 있습니다.

📄 [`index.html` 72~78줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/index.html#L72-L78)

```html
<section class="section about" id="about">
  <div class="container">
    <h2 class="section__title reveal">About Me</h2>
    <div class="about__content">
      <figure class="about__photo reveal">
        <img src="images/profile.svg" alt="안경을 쓰고 노트북 앞에서 웃고 있는 최지우의 프로필 일러스트" width="240" height="240">
      </figure>
```

가장 헷갈리는 `section`과 `article`은 **"가위로 오려서 이것만 줘도 이해되는가?"**로 구분했습니다. `section`은 책의 한 장처럼 전체를 나눈 부분이고, `article`은 신문에서 오려 낸 기사 한 편입니다. 프로젝트 카드는 한 장만 봐도 이름, 설명, 언어를 알 수 있어서 `article`로 했습니다. 두 태그의 경계가 딱 정해져 있지는 않아서, 저는 이 기준을 정해 놓고 일관되게 적용했습니다.

카드 하나를 만드는 코드입니다. `article` 안에 이름, 설명, 언어, 링크가 모두 들어 있어 혼자서도 뜻이 통합니다.

📄 [`js/main.js` 237~250줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L237-L250)

```js
<article class="card reveal">
  <h3 class="card__title">${escapeHTML(name)}</h3>
  <p class="card__desc">${escapeHTML(description ?? '설명이 없는 저장소입니다.')}</p>
  <div class="card__meta">
    <span class="card__lang">● ${escapeHTML(getLanguage(repo))}</span>
    <span title="Stars">★ ${stars}</span>
    <span title="Forks">⑂ ${forks}</span>
    <span title="최근 업데이트">${formatDate(updatedAt)}</span>
  </div>
  <div class="card__links">
    <a href="${escapeHTML(htmlUrl)}" class="card__link" target="_blank" rel="noopener noreferrer">Code →</a>
    ${homepage ? `<a href="${escapeHTML(homepage)}" class="card__link" target="_blank" rel="noopener noreferrer">Demo →</a>` : ''}
  </div>
</article>`;
```

`div`도 사용했습니다. `.container`처럼 **폭을 맞추거나 묶기만 하는 상자**에는 붙일 의미가 없어서 `div`가 맞습니다. 의미가 있는 영역에만 시맨틱 태그를 썼습니다.

**구조를 이 순서로 설계한 이유**

처음 만난 사람에게 저를 소개하는 순서입니다.

> 인사(Hero) → 저는 누구인지(About) → 무엇을 할 줄 아는지(Skills) → 그걸로 무엇을 만들었는지(Projects) → 관심이 생겼다면 연락(Contact)

제목도 이름은 `h1`, 영역 제목은 `h2`, 카드 제목은 `h3`로 큰 주제에서 작은 주제로 내려갑니다. 글자 크기는 CSS로 바꿀 수 있으므로, 숫자는 크기가 아니라 **단계**를 기준으로 골랐습니다.

**접근성도 함께 챙겼습니다**

- 이미지에는 `alt`로 설명을 붙였습니다. 사진을 볼 수 없거나 불러오지 못했을 때 대신 쓰입니다.
- `<label for="email">`과 `<input id="email">`의 이름을 맞춰서, "이메일" 글자를 눌러도 입력칸이 선택됩니다.
- ☰처럼 글자가 없는 버튼에는 `aria-label="메뉴 열기"`로 이름을 붙였습니다.

📄 [`index.html` 138~140줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/index.html#L138-L140)

```html
<label for="email" class="form__label">이메일</label>
<input type="email" id="email" name="email" class="form__input" placeholder="you@example.com" autocomplete="email">
<p class="form__error" id="email-error" aria-live="polite"></p>
```

📄 [`index.html` 41~45줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/index.html#L41-L45)

```html
<button type="button" class="hamburger" id="hamburger" aria-label="메뉴 열기" aria-expanded="false" aria-controls="nav-menu">
  <span class="hamburger__bar"></span>
  <span class="hamburger__bar"></span>
  <span class="hamburger__bar"></span>
</button>
```

---

### 4-2. Flexbox와 Grid의 차이, 언제 무엇을 선택하나요?

**▶ Projects가 보이는 상태에서 브라우저 창을 천천히 좁힙니다.**

둘 다 요소를 배치하는 방법입니다. **Flexbox는 한 방향으로 줄 세우기, Grid는 가로세로로 칸을 나누는 바둑판**입니다.

```
Flexbox   [로고]            [About] [Skills] [Projects]

Grid      [카드] [카드] [카드]
          [카드] [카드] [카드]
```

| | Flexbox | Grid |
| --- | --- | --- |
| 방향 | 가로 또는 세로, 한 방향 | 가로와 세로를 함께 |
| 배치 기준 | 내용물의 크기 | 먼저 정해 둔 칸 |
| 내 사이트에서 | 네비게이션 | Projects, Skills 카드 |
| 고른 이유 | 로고와 메뉴를 한 줄에 놓고 양 끝으로 벌리면 됨 | 같은 크기의 칸이 반복됨 |

**네비게이션은 Flexbox** (`style.css` 220줄)

📄 [`css/style.css` 220~226줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/css/style.css#L220-L226)

```css
.nav {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between; /* 로고 왼쪽, 메뉴 오른쪽 */
  gap: var(--space-md);
}
```

- `align-items: center` : 로고와 메뉴를 세로로 가운데 맞춥니다.
- `justify-content: space-between` : 로고는 왼쪽, 메뉴는 오른쪽 끝으로 벌립니다.

**프로젝트 카드는 Grid** (`style.css` 519줄)

📄 [`css/style.css` 519~523줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/css/style.css#L519-L523)

```css
.projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-lg);
}
```

- `minmax(280px, 1fr)` : 한 칸은 **최소 280px**이고, 남는 자리는 똑같이 나눠 갖습니다. `1fr`은 남는 공간의 "한 몫"이라는 뜻입니다.
- `auto-fit` : 한 줄에 몇 칸이 들어갈지 **브라우저가 계산**합니다.

창을 좁혀도 카드가 계속 찌그러지지 않고 칸 수가 줄어드는 이유가 여기 있습니다. 280px짜리 칸이 더 들어갈 자리가 없으면 다음 줄로 내려가기 때문입니다. 그래서 카드 개수를 화면 크기별로 따로 정해 주지 않아도 됩니다. 280px은 저장소 이름과 설명이 답답하지 않게 읽히는 너비로 정했습니다.

카드를 Flexbox로 만들 수도 있습니다. `flex-wrap`을 쓰면 줄바꿈이 됩니다. 다만 늘어나도록 설정하면 마지막 줄에 카드가 하나만 남았을 때 그 카드만 길어져서 윗줄과 칸이 맞지 않습니다. Grid는 칸을 먼저 정해 두므로 모든 줄이 맞습니다. 반대로 메뉴는 한 줄이면 충분해서 Grid로 칸까지 나눌 필요가 없었습니다.

두 방식은 함께 쓸 수 있습니다. 카드 **목록**은 Grid이고, 카드 **하나의 안쪽**은 Flexbox로 내용을 세로로 쌓았습니다.

📄 [`css/style.css` 525~534줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/css/style.css#L525-L534)

```css
.card {
  display: flex;
  flex-direction: column;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: var(--space-lg);
  box-shadow: var(--shadow-card);
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}
```

#### CSS 변수로 관리하면 좋은 점

자주 쓰는 색, 글자 크기, 간격에 이름을 붙여 `:root`에 모았습니다(`style.css` 4줄). `:root`는 가장 바깥 요소인 `<html>`을 가리켜서, 여기에 정한 변수는 페이지 어디에서나 쓸 수 있습니다.

밝은 모드의 색입니다. 색 부분만 가져왔습니다.

📄 [`css/style.css` 4~16줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/css/style.css#L4-L16)

```css
:root {
  /* 색상 */
  --color-bg: #fafaf7;
  --color-bg-alt: #f0efe9;
  --color-surface: #ffffff;
  --color-text: #1d1d1f;
  --color-text-muted: #5f6368;
  --color-primary: #3b5bdb;
  --color-primary-hover: #2f49b5;
  --color-accent: #f08c00;
  --color-border: #e2e1da;
  --color-error: #d6336c;
  --color-success: #2b8a3e;
```

어두운 모드의 색입니다. **이름은 같고 값만 다릅니다.**

📄 [`css/style.css` 44~55줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/css/style.css#L44-L55)

```css
[data-theme="dark"] {
  --color-bg: #121417;
  --color-bg-alt: #1a1d22;
  --color-surface: #22262d;
  --color-text: #e9ecef;
  --color-text-muted: #a3aab3;
  --color-primary: #748ffc;
  --color-primary-hover: #91a7ff;
  --color-accent: #ffa94d;
  --color-border: #343a42;
  --color-error: #f783ac;
  --color-success: #69db7c;
```

쓰는 곳은 색을 직접 적지 않고 `var(--이름)`으로 가져다 씁니다.

📄 [`css/style.css` 77~86줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/css/style.css#L77-L86)

```css
body {
  font-family: var(--font-main);
  font-size: var(--fs-base);
  line-height: 1.7;
  word-break: keep-all; /* 한글 단어가 중간에서 끊기지 않게 */
  overflow-wrap: break-word;
  color: var(--color-text);
  background-color: var(--color-bg);
  transition: background-color var(--transition), color var(--transition);
}
```

1. **한 번만 고치면 됩니다.** 대표 색을 바꾸고 싶으면 `--color-primary` 값 하나만 바꾸면 버튼, 링크, 테두리가 모두 바뀝니다. 직접 색을 적었다면 쓴 곳을 전부 찾아야 합니다.
2. **이름으로 뜻을 알 수 있습니다.** `#5f6368`보다 `--color-text-muted`가 어디에 쓰는 색인지 분명합니다.
3. **다크 모드를 쉽게 만들 수 있습니다.** 같은 이름에 어두운 값을 한 벌 더 정해 두면, `<html>`에 `data-theme="dark"`가 붙는 순간 변수를 쓰는 곳이 한꺼번에 바뀝니다. 어두운 화면용 CSS를 요소마다 다시 쓰지 않았습니다.

#### 모바일 퍼스트로 작성한 이유

모바일 퍼스트는 **작은 화면을 기본으로 만들고, 넓어질 때 필요한 것만 더하는 방식**입니다.

기본은 휴대폰 화면입니다. 사진과 글을 세로로 쌓습니다(`column`).

📄 [`css/style.css` 419~425줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/css/style.css#L419-L425)

```css
.about__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-lg);
  margin-top: var(--space-lg);
}
```

768px 이상으로 넓어지면 햄버거를 숨기고, 메뉴와 About을 가로로(`row`) 바꿉니다.

📄 [`css/style.css` 818~852줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/css/style.css#L818-L852)

```css
@media (min-width: 768px) {
  :root {
    --fs-hero: 3.2rem;
    --fs-xl: 2.4rem;
  }

  .container {
    padding: 0 var(--space-lg);
  }

  /* 햄버거 숨기고 가로 메뉴 표시 */
  .hamburger {
    display: none;
  }

  .nav__menu {
    position: static;
    width: auto;
    height: auto;
    flex-direction: row;
    gap: var(--space-lg);
    background-color: transparent;
    transform: none;
    visibility: visible;
    margin-left: auto;
  }

  .nav__link {
    font-size: var(--fs-base);
  }

  .about__content {
    flex-direction: row;
    align-items: center;
  }
```

- **기본이 단순해집니다.** 휴대폰 화면은 위에서 아래로 쌓는 배치라 스타일이 적게 필요합니다. 큰 화면부터 만들면 복잡한 배치를 작은 화면에서 하나씩 되돌려야 합니다.
- **중요한 내용부터 정하게 됩니다.** 좁은 화면에는 다 넣을 수 없어서 무엇이 먼저 보여야 하는지 생각하게 됩니다.
- **휴대폰으로 보는 사람이 많습니다.** 작은 화면에서 잘 보이는 것을 먼저 보장합니다.

그래서 "이 너비 **이상**이면"이라는 뜻의 `min-width`를 썼습니다. 기준은 과제에서 제시한 **768px**(태블릿, `style.css` 818줄)과 **1024px**(데스크톱, 878줄) 두 개입니다. 그 사이의 크기는 Grid가 칸 수를 알아서 조절하므로 기준을 더 늘리지 않았습니다.

---

### 4-3. querySelector로 DOM을 선택하고 addEventListener로 이벤트를 연결하는 흐름

**▶ 창을 좁혀 ☰를 누르면서 Elements 탭의 `<ul class="nav__menu">`를 봅니다.** 누를 때마다 `active`가 붙었다 떨어집니다.

브라우저는 HTML을 읽어 **DOM**이라는 나무 모양 구조를 만듭니다. 가계도처럼 `html` 아래에 `body`, 그 아래에 `header`와 `main`이 이어집니다. JavaScript는 HTML 파일이 아니라 이 DOM을 바꿉니다. 그래서 화면이 바뀌어도 원래 파일은 그대로이고, 새로고침하면 처음으로 돌아갑니다.

모든 기능은 **찾고 → 기다리고 → 바꾸는** 순서로 만들었습니다. 초인종을 찾아 두고, 누가 누르기를 기다렸다가, 눌리면 불을 켜는 것과 같습니다.

**① 찾기**

📄 [`js/main.js` 16~17줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L16-L17)

```js
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
```

**② 기다리기 + ③ 바꾸기** – 클릭되면 `active`가 없을 때는 붙이고, 있을 때는 뗍니다. 나머지 줄은 버튼을 ✕로 바꾸고, 뒤쪽 화면의 스크롤을 막고, 스크린 리더에 열림 상태를 알려 줍니다.

📄 [`js/main.js` 90~96줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L90-L96)

```js
hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');
  hamburger.classList.toggle('active', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});
```

`querySelector`는 CSS와 같은 방법으로 요소를 찾습니다. `#`은 id, `.`은 class입니다. 조건에 맞는 **첫 번째 하나**만 찾고, 전부 필요하면 `querySelectorAll`을 씁니다. 메뉴 링크는 여러 개라서 `querySelectorAll`로 찾은 뒤 `forEach`로 하나씩 이벤트를 연결했습니다.

JavaScript가 메뉴를 직접 움직이지는 않습니다. **JS는 `active`라는 이름표만 붙이고, 실제 모양은 CSS가 바꿉니다.** `.nav__menu`는 화면 오른쪽 밖에 숨어 있다가, `.nav__menu.active`가 되면 안으로 들어옵니다. 이렇게 하면 움직이는 방식이나 속도를 바꿀 때 CSS만 고치면 됩니다.

📄 [`css/style.css` 239~254줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/css/style.css#L239-L254)

```css
.nav__menu {
  position: fixed;
  top: var(--header-height);
  right: 0;
  width: 100%;
  height: calc(100vh - var(--header-height));
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-lg);
  background-color: var(--color-bg);
  transform: translateX(100%);
  visibility: hidden;
  transition: transform var(--transition), visibility var(--transition);
}
```

📄 [`css/style.css` 257~260줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/css/style.css#L257-L260)

```css
.nav__menu.active {
  transform: translateX(0);
  visibility: visible;
}
```

#### onclick 대신 addEventListener를 쓴 이유

```html
<!-- onclick 속성: HTML 안에 동작을 적음 -->
<button onclick="toggleMenu()">☰</button>
```
```js
// addEventListener: JS 파일에서 연결
hamburger.addEventListener('click', toggleMenu);
```

| | `onclick` 속성 | `addEventListener` |
| --- | --- | --- |
| 적는 곳 | HTML 안 | JS 파일 |
| 같은 이벤트에 연결할 수 있는 동작 | 하나 | 여러 개 |
| 연결 해제 | 속성을 지워야 함 | `removeEventListener`로 하나씩 가능 |
| 동작을 찾을 때 | HTML 전체를 뒤져야 함 | JS 파일만 보면 됨 |

`onclick`도 동작은 합니다. 하지만 3장에서 설명한 것처럼 구조와 동작을 나누려고 `addEventListener`를 썼습니다. 여러 동작을 연결할 수 있다는 점도 실제로 도움이 됩니다. 하나의 클릭에 메뉴 닫기와 다른 기능을 따로 추가해도 서로 덮어쓰지 않습니다.

#### script에 defer를 붙인 이유

`<head>`에 있는 스크립트는 원래 HTML을 다 읽기 전에 실행됩니다. 그러면 아직 만들어지지 않은 버튼을 찾다가 `null`을 받고, 여기에 이벤트를 연결하려다 에러가 납니다. `defer`를 붙이면 HTML을 끝까지 읽은 뒤에 실행되어 요소를 안전하게 찾을 수 있습니다.

📄 [`index.html` 21줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/index.html#L21)

```html
<script src="js/main.js" defer></script>
```

#### preventDefault로 기본 동작을 막은 두 곳

- **메뉴 링크** (`main.js` 112줄): 링크는 원래 순간 이동합니다. 이를 막고 `scrollIntoView`로 부드럽게 이동시켰습니다.

📄 [`js/main.js` 106~117줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L106-L117)

```js
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault(); // 기본 점프 이동 막기
    target.scrollIntoView({ behavior: 'smooth' });
    history.pushState(null, '', targetId);
    closeMenu();
  });
});
```

- **문의 폼** (475줄): 폼은 원래 제출하면 페이지를 새로 불러옵니다. 그러면 검사 결과나 성공 문구를 보여 줄 수 없어서 막았습니다.

#### 나중에 생기는 버튼은 부모에 이벤트를 연결했습니다

언어 필터와 "다시 시도" 버튼은 데이터를 받은 뒤에 만들어지고, 화면을 그릴 때마다 새로 생깁니다. 버튼마다 이벤트를 연결하면 새로 그릴 때 사라집니다. 그래서 **항상 남아 있는 부모 상자에 한 번만** 연결했습니다(`main.js` 360줄). 자식을 누르면 클릭이 부모에게도 전달되기 때문에 가능하고, 이를 **이벤트 위임**이라고 합니다. 어느 버튼이 눌렸는지는 `target.closest('.filter__btn')`으로 확인합니다.

📄 [`js/main.js` 360~364줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L360-L364)

```js
projectFilter.addEventListener('click', ({ target }) => {
  const button = target.closest('.filter__btn');
  if (!button) return;
  setProjectsState({ filter: button.dataset.lang });
});
```

#### 스크롤 애니메이션은 scroll 대신 Intersection Observer를 썼습니다

스크롤 이벤트로 만들면 움직일 때마다 모든 요소의 위치를 계산해야 합니다. Intersection Observer는 **요소가 화면에 들어왔을 때만 알려 줍니다**(`main.js` 168줄). `0.2`는 20%가 보이면 알려 달라는 뜻입니다. 한 번 나타난 요소는 `unobserve`로 관찰을 멈춥니다.

📄 [`js/main.js` 168~177줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L168-L177)

```js
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('visible');
      observer.unobserve(target); // 한 번 나타나면 더 관찰하지 않음
    });
  },
  { threshold: REVEAL_THRESHOLD }
);
```

#### 헤더 배경과 ↑ 버튼은 스크롤 위치로 정했습니다

`scrollY`는 맨 위에서 얼마나 내려왔는지 알려 주는 값입니다. 60px을 넘으면 헤더에 `scrolled`를, 300px을 넘으면 버튼에 `show`를 붙입니다. 여기서도 JS는 이름표만 붙이고 모양은 CSS가 바꿉니다.

📄 [`js/main.js` 135~146줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L135-L146)

```js
const handleScroll = () => {
  const { scrollY } = window;

  if (scrollY > HEADER_SCROLL_THRESHOLD) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  scrollTopBtn.classList.toggle('show', scrollY > SCROLL_TOP_THRESHOLD);
  highlightCurrentSection();
};
```

---

### 4-4. 화살표 함수, 구조분해 할당, 배열 메서드(map / filter)는 왜 필요하고 어떻게 썼나요?

**▶ Projects에서 `Python` 버튼을 눌렀다가 `All`을 누릅니다.**

이 문법들이 없어도 같은 기능을 만들 수 있습니다. 다만 **코드가 짧아지고, 무엇을 하는지가 더 잘 보입니다.**

**화살표 함수** – 함수를 짧게 쓰는 문법입니다. 이벤트나 `map`처럼 함수를 넘겨주는 곳이 많아서 편리합니다.

```js
function double(n) { return n * 2; }   // 기존 방식 (비교용 예시)
const double = (n) => n * 2;           // 화살표 함수: 한 줄이면 return도 생략
```

실제로는 날짜를 한국식으로 바꾸는 함수 등에 썼습니다.

📄 [`js/main.js` 44~45줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L44-L45)

```js
const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' });
```

**구조분해 할당** – 객체라는 가방에서 **필요한 물건만 이름으로 꺼내는** 문법입니다. GitHub는 저장소 하나에 수십 가지 정보를 보내는데, 그중 카드에 쓸 것만 꺼냈습니다.

📄 [`js/main.js` 234줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L234)

```js
const { name, description, html_url: htmlUrl, homepage, stargazers_count: stars, forks_count: forks, updated_at: updatedAt } = repo;
```

`html_url: htmlUrl`은 `html_url`을 꺼내면서 이름을 `htmlUrl`로 바꾼다는 뜻입니다.

**배열 메서드** – 과일로 비유하면 이렇습니다.

| 메서드 | 하는 일 | 비유 | 돌려주는 것 |
| --- | --- | --- | --- |
| `filter` | 조건에 맞는 것만 고르기 | 사과만 골라내기 | 골라낸 새 배열 |
| `map` | 하나하나를 다른 모양으로 바꾸기 | 사과를 주스로 만들기 | 바뀐 새 배열 |
| `forEach` | 하나씩 작업만 하기 | 사과를 하나씩 씻기 | 없음 |

그래서 결과가 필요하면 `map`, 실행만 하면 되면 `forEach`를 썼습니다.

#### GitHub 데이터가 카드가 되는 과정

```
① 받기      GitHub API → 저장소 데이터 배열
② 고르기    filter     → 포크한 저장소 제외
③ 정렬      sort       → 별이 많은 순, 같으면 최근 수정 순
④ 저장      projectsState.repos 에 보관
⑤ 또 고르기  filter     → 선택한 언어만
⑥ 바꾸기    map        → 저장소 하나를 카드 HTML 하나로
⑦ 합치기    join('')   → 여러 카드를 하나의 글자로
⑧ 넣기      innerHTML  → 화면에 표시
```

②③은 데이터를 받은 직후 한 번(`main.js` 345줄), ⑤~⑧은 화면을 그릴 때마다 실행합니다(300줄).

**②③ 고르고 정렬하기**

📄 [`js/main.js` 344~346줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L344-L346)

```js
const repos = data
  .filter(({ fork }) => !fork)
  .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at) - new Date(a.updated_at));
```

**⑤ 선택한 언어만 고르기**

📄 [`js/main.js` 300줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L300)

```js
const visibleRepos = filter === 'All' ? repos : repos.filter((repo) => getLanguage(repo) === filter);
```

**⑥⑦⑧ 카드로 바꿔서 합치고 화면에 넣기**

📄 [`js/main.js` 313줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L313)

```js
projectsGrid.innerHTML = visibleRepos.map(createCardHTML).join('');
```

**⑥에서 저장소 하나를 카드로 바꾸는 함수**

📄 [`js/main.js` 233~251줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L233-L251)

```js
const createCardHTML = (repo) => {
  const { name, description, html_url: htmlUrl, homepage, stargazers_count: stars, forks_count: forks, updated_at: updatedAt } = repo;

  return `
    <article class="card reveal">
      <h3 class="card__title">${escapeHTML(name)}</h3>
      <p class="card__desc">${escapeHTML(description ?? '설명이 없는 저장소입니다.')}</p>
      <div class="card__meta">
        <span class="card__lang">● ${escapeHTML(getLanguage(repo))}</span>
        <span title="Stars">★ ${stars}</span>
        <span title="Forks">⑂ ${forks}</span>
        <span title="최근 업데이트">${formatDate(updatedAt)}</span>
      </div>
      <div class="card__links">
        <a href="${escapeHTML(htmlUrl)}" class="card__link" target="_blank" rel="noopener noreferrer">Code →</a>
        ${homepage ? `<a href="${escapeHTML(homepage)}" class="card__link" target="_blank" rel="noopener noreferrer">Demo →</a>` : ''}
      </div>
    </article>`;
};
```

- **`All`로 돌아올 수 있는 이유:** `filter`는 원본을 바꾸지 않고 새 배열을 만듭니다. 전체 목록이 `repos`에 그대로 있어서 GitHub에 다시 요청하지 않아도 됩니다.
- **`join('')`이 필요한 이유:** `map`의 결과는 배열입니다. 그대로 넣으면 글자로 바뀌면서 카드 사이에 쉼표가 보입니다.
- **포크를 뺀 이유:** 포크는 다른 사람의 저장소를 복사한 것이라, 제가 만든 프로젝트만 보여 주려고 제외했습니다.
- **언어 정보가 없는 저장소:** GitHub가 언어를 알려 주지 않으면 `null`이 오는데, `language ?? '기타'`로 "기타"라고 표시합니다.
- **언어 버튼이 겹치지 않는 이유:** `Set`은 같은 값을 한 번만 담습니다. Python 저장소가 여러 개여도 버튼은 하나입니다.

📄 [`js/main.js` 231줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L231)

```js
const getLanguage = ({ language }) => language ?? OTHER_LANGUAGE;
```

📄 [`js/main.js` 262줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L262)

```js
const languages = ['All', ...new Set(repos.map(getLanguage))];
```

카드 HTML은 **템플릿 리터럴**로 만들었습니다. 백틱(`` ` ``) 안에서 `${name}` 자리에 값이 들어가는, 빈칸 채우기 같은 문법입니다.

---

### 4-5. fetch와 async/await로 데이터를 가져오고, 로딩/성공/실패를 어떻게 표현했나요?

**▶ 새로고침해서 스피너가 잠깐 나왔다가 카드로 바뀌는 것을 봅니다.** 너무 빠르면 0-4의 방법을 씁니다.

API는 **데이터를 주문하는 창구**입니다. "wldn308의 저장소 목록을 주세요"라고 요청하면 GitHub가 정리된 데이터(JSON)를 보내 줍니다. 공개 저장소만 가져오기 때문에 로그인이나 비밀 키가 필요 없습니다.

인터넷 요청은 언제 끝날지 알 수 없습니다. 그래서 카페의 **진동벨**처럼 처리합니다. 주문한 뒤 카운터 앞에 서 있지 않고, 벨이 울리면 받으러 갑니다. 이것이 비동기이고, 기다리는 동안에도 스크롤이나 다크 모드는 그대로 움직입니다.

- `fetch` : 주문하기
- `await` : 벨이 울릴 때까지 **이 함수만** 기다리기
- `async` : "이 함수 안에서는 기다릴 수 있다"는 표시

**코드를 순서대로 따라가면** (`main.js` 317줄)

📄 [`js/main.js` 317~353줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L317-L353)

```js
const fetchRepos = async () => {
  setProjectsState({ status: 'loading', errorMessage: '' });

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
    );

    if (response.status === 403) {
      const reset = response.headers.get('X-RateLimit-Reset');
      const resetTime = reset
        ? new Date(Number(reset) * 1000).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
        : '잠시 후';
      throw new Error(`GitHub API 요청 한도(시간당 60회)를 초과했습니다. ${resetTime}에 다시 시도해주세요.`);
    }

    if (response.status === 404) {
      throw new Error(`GitHub 사용자 "${GITHUB_USERNAME}"을(를) 찾을 수 없습니다.`);
    }

    if (!response.ok) {
      throw new Error(`서버 응답 오류 (HTTP ${response.status})`);
    }

    const data = await response.json();

    // 포크한 저장소는 제외하고, 별이 많은 순 → 최근 업데이트 순으로 정렬
    const repos = data
      .filter(({ fork }) => !fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at) - new Date(a.updated_at));

    setProjectsState({ status: 'success', repos, filter: 'All' });
  } catch (error) {
    const message = error instanceof TypeError ? '네트워크 연결을 확인해주세요.' : error.message;
    setProjectsState({ status: 'error', errorMessage: message });
  }
};
```

1. `setProjectsState({ status: 'loading' ... })` – 요청하기 **전에** 스피너부터 보여 줍니다.
2. `await fetch(...)` – 요청하고 응답을 기다립니다.
3. `response.status`와 `response.ok` 확인 – 실패 응답이면 `throw`로 에러를 던집니다.
4. `await response.json()` – 데이터를 꺼내고, 고르고 정렬합니다.
5. `setProjectsState({ status: 'success' ... })` – 성공 상태로 바꿔 카드를 보여 줍니다.
6. `catch` – 실패하면 에러 상태로 바꿔 에러 화면을 보여 줍니다.

**성공하면** 1번부터 5번까지 차례로 가고, **실패하면** 그 자리에서 나머지를 건너뛰고 바로 6번으로 갑니다.

실패에는 두 종류가 있어서 처리 방법이 다릅니다.

| 상황 | `fetch`의 반응 | 처리 |
| --- | --- | --- |
| 인터넷이 끊김 | 응답이 없어서 스스로 에러를 던짐 | 자동으로 `catch`로 이동 |
| 404, 403 등 | 응답은 왔으므로 에러를 **던지지 않음** | `response.ok`와 상태 코드를 확인해 직접 `throw` |

3번이 없으면 실패 응답을 저장소 목록으로 착각하게 됩니다. 그리고 `try/catch`가 없으면 상태를 `error`로 바꿀 곳이 없어서 화면이 "로딩 중..."에 멈춥니다.

**화면은 네 가지로 나뉩니다** (`main.js` 273줄)

| 상태 | 화면 | 필요한 이유 |
| --- | --- | --- |
| 로딩 | 스피너 + "로딩 중..." | 멈춘 것이 아니라 기다리는 중임을 알려 줌 |
| 성공 | 카드 목록 | |
| 에러 | 이유 + 다시 시도 버튼 | 새로고침하지 않고 다시 요청할 수 있음 |
| 빈 상태 | "표시할 프로젝트가 없습니다" | 고장이 아니라 저장소가 없는 것임을 알려 줌 |

상태 값을 `if`로 확인해서 하나만 그리고 `return`으로 끝냅니다.

📄 [`js/main.js` 273~315줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L273-L315)

```js
const renderProjects = () => {
  const { status, repos, errorMessage, filter } = projectsState;

  renderFilter();

  if (status === 'loading') {
    projectsGrid.innerHTML = '';
    projectsStatus.innerHTML = `
      <div class="status">
        <div class="spinner" aria-hidden="true"></div>
        <p>로딩 중...</p>
      </div>`;
    return;
  }

  if (status === 'error') {
    projectsGrid.innerHTML = '';
    projectsStatus.innerHTML = `
      <div class="status status--error" role="alert">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <p class="status__detail">${escapeHTML(errorMessage)}</p>
        <button type="button" class="btn btn--primary" id="retry-btn">다시 시도</button>
      </div>`;
    return;
  }

  // filter: 선택한 언어의 프로젝트만 남긴다
  const visibleRepos = filter === 'All' ? repos : repos.filter((repo) => getLanguage(repo) === filter);

  if (visibleRepos.length === 0) {
    projectsGrid.innerHTML = '';
    projectsStatus.innerHTML = `
      <div class="status">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>`;
    return;
  }

  // 성공: map으로 데이터 → 카드 HTML 변환
  projectsStatus.innerHTML = '';
  projectsGrid.innerHTML = visibleRepos.map(createCardHTML).join('');
  observeReveal(projectsGrid.querySelectorAll('.reveal'));
};
```

**403은 요청 한도를 넘었다는 뜻입니다.** 로그인 없이 쓰는 GitHub API는 한 시간에 60번까지 요청할 수 있습니다. 넘으면 GitHub가 함께 보내 주는 초기화 시각을 읽어 "몇 시에 다시 시도해 주세요"라고 안내합니다. 개발 중에는 저장할 때마다 페이지가 새로고침되어 실제로 겪을 수 있는 문제입니다.

**받은 글자는 안전하게 바꿔서 넣었습니다.** `innerHTML`은 글자 속의 태그까지 HTML로 해석합니다. 저장소 설명에 나쁜 코드가 들어 있으면 실행될 수 있는데, 이를 XSS 공격이라고 합니다. 그래서 `escapeHTML`(`main.js` 35줄)로 `<` 같은 기호를 평범한 글자로 바꾼 뒤 넣었습니다.

📄 [`js/main.js` 35~42줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L35-L42)

```js
const escapeHTML = (str = '') =>
  String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch]);
```

`.then()`을 이어 붙여도 같은 기능을 만들 수 있습니다. `async/await`를 고른 이유는 위에서 아래로 순서대로 읽히고, 성공과 실패를 `try/catch`로 한눈에 나눌 수 있기 때문입니다.

---

### 4-6. 이벤트 → 상태 변경 → DOM 업데이트는 어떻게 연결되나요? (React의 기초)

**▶ Elements 탭에서 맨 위 `<html>`을 보면서 🌙를 누릅니다.** `data-theme` 값이 `light`와 `dark`로 바뀝니다.

**상태는 지금 화면을 결정하는 데이터**입니다. 신호등의 상태가 "빨강"이면 빨간불이 켜지고, 상태만 "초록"으로 바꾸면 초록불이 켜지는 것과 같습니다.

이 과제에서 지킨 규칙은 하나입니다. **이벤트는 상태만 바꾸고, 화면은 render 함수가 상태를 보고 그립니다.**

```
[이벤트]  →  [상태 변경]  →  [render 함수]  →  [화면(DOM)]
🌙 클릭      current: 'dark'   renderTheme()     어두운 화면
```

#### 다크 모드로 따라가 보기 (`main.js` 51줄부터)

📄 [`js/main.js` 51~69줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L51-L69)

```js
const themeState = {
  current: document.documentElement.getAttribute('data-theme') ?? 'light',
};

const renderTheme = () => {
  const { current } = themeState;
  document.documentElement.setAttribute('data-theme', current);
  themeToggle.setAttribute('aria-label', current === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
};

const setTheme = (nextTheme, { save = true } = {}) => {
  themeState.current = nextTheme;
  if (save) localStorage.setItem('theme', nextTheme); // 새로고침 후에도 유지
  renderTheme();
};

themeToggle.addEventListener('click', () => {
  setTheme(themeState.current === 'dark' ? 'light' : 'dark');
});
```

1. 🌙를 **클릭**하면, 지금이 다크인지 확인하고 반대 값으로 `setTheme`을 부릅니다.
2. **상태** `themeState.current`가 `'dark'`로 바뀝니다. 이때 화면은 아직 그대로입니다.
3. 새로고침 후에도 기억하도록 `localStorage`에 적습니다. 변수는 새로고침하면 사라지기 때문입니다.
4. **render 함수**가 상태를 읽어 `<html>`에 `data-theme="dark"`를 붙입니다.
5. CSS 변수 값이 어두운 색으로 바뀌면서 **화면 전체**가 바뀝니다.

`renderTheme()`을 부르지 않으면 상태는 `dark`인데 화면은 밝은 채로 남습니다. 상태와 화면은 저절로 연결되지 않아서, 직접 render를 불러 맞춰 준 것입니다.

`themeState`를 `const`로 만들었는데 값이 바뀌는 이유도 여기서 볼 수 있습니다. `const`는 변수에 **다른 객체를 다시 담는 것**을 막을 뿐, 객체 **안의 값**을 바꾸는 것은 막지 않습니다. 상자는 바꿀 수 없지만 상자 속 물건은 바꿀 수 있는 것과 같습니다.

#### 문의 폼으로 따라가 보기 (`main.js` 390줄부터)

**▶ 이메일 칸에 `abc`를 입력하고 다른 칸을 누릅니다. 그다음 올바른 주소로 고칩니다.**

다크 모드와 같은 규칙입니다. 이번에는 상태에 적는 값이 테마가 아니라 **에러 문구**입니다.

**상태** – 입력값, 에러 문구, 건드린 칸, 전송 상태를 모아 두었습니다.

📄 [`js/main.js` 390~396줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L390-L396)

```js
const formState = {
  values: { name: '', email: '', message: '' },
  errors: { name: '', email: '', message: '' },
  touched: { name: false, email: false, message: false },
  submitStatus: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
  submitError: '',
};
```

**검사** – 문제가 있으면 문구를, 없으면 빈 글자를 돌려줍니다.

📄 [`js/main.js` 372~386줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L372-L386)

```js
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validators = {
  name: (value) => (value.trim() === '' ? '이름을 입력해주세요.' : ''),
  email: (value) => {
    if (value.trim() === '') return '이메일을 입력해주세요.';
    if (!EMAIL_PATTERN.test(value.trim())) return '올바른 이메일 형식이 아닙니다. (예: you@example.com)';
    return '';
  },
  message: (value) => {
    if (value.trim() === '') return '메시지를 입력해주세요.';
    if (value.trim().length < 10) return '메시지는 10자 이상 입력해주세요.';
    return '';
  },
};
```

**이벤트** – `input`은 입력할 때마다, `blur`는 칸을 벗어날 때 실행됩니다. 둘 다 `updateField`를 불러 상태를 바꾸고 render합니다.

📄 [`js/main.js` 434~439줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L434-L439)

```js
const updateField = (field, value) => {
  formState.values[field] = value;
  formState.errors[field] = validators[field](value);
  if (formState.submitStatus !== 'submitting') formState.submitStatus = 'idle';
  renderForm();
};
```

📄 [`js/main.js` 445~451줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L445-L451)

```js
input.addEventListener('input', ({ target }) => updateField(field, target.value));

// 포커스를 벗어나면 "건드린 필드"로 표시
input.addEventListener('blur', ({ target }) => {
  formState.touched[field] = true;
  updateField(field, target.value);
});
```

1. **이벤트:** 칸을 벗어나는 순간 `blur` 이벤트가 일어납니다.
2. **검사:** `validators.email`이 `글자@글자.글자` 모양인지 확인합니다. `abc`에는 `@`가 없어서 에러 문구를 돌려줍니다.
3. **상태:** 그 문구를 `formState.errors.email`에 적습니다. 이때 화면은 아직 그대로입니다.
4. **render:** `renderForm()`(400줄)이 상태를 읽어 칸 아래에 문구를 넣고 테두리를 빨갛게 바꿉니다.

이메일을 고치면 글자를 입력할 때마다 `input` 이벤트로 같은 과정을 반복합니다. 형식이 맞는 순간 에러가 빈 글자가 되고, render가 문구를 지웁니다.

형식 검사는 HTML의 `type="email"`에도 있지만 직접 만들었습니다. 브라우저 기본 검사는 제출할 때 말풍선으로 나오고, 모양과 문구가 브라우저마다 다릅니다. 칸 바로 아래에 원하는 문구를 바로 보여 주려고 폼에 `novalidate`를 붙여 기본 검사를 끄고 직접 검사했습니다. `type="email"`을 남겨 둔 이유는 휴대폰에서 `@`가 있는 키보드가 나오게 하기 위해서입니다.

**Send를 누르면** (474줄) 모든 칸을 다시 검사합니다. 하나라도 틀리면 보내지 않고 처음 틀린 칸으로 커서를 옮깁니다. 모두 통과하면 `submitStatus`에 따라 화면이 바뀝니다.

| `submitStatus` | 언제 | 화면 |
| --- | --- | --- |
| `idle` | 보내기 전 | Send 버튼 |
| `submitting` | Formspree의 응답을 기다리는 중 | "전송 중..." + 버튼 잠금 |
| `success` | 전송 성공 | 성공 문구, 입력칸 비움 |
| `error` | 전송 실패 | 실패 이유, 입력한 내용은 유지 |

<details>
<summary><b>renderForm 전체 코드 보기 (상태를 읽어 화면에 표시)</b></summary>

📄 [`js/main.js` 400~432줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L400-L432)

```js
const renderForm = () => {
  const { errors, touched, submitStatus, submitError } = formState;

  fieldNames.forEach((field) => {
    const input = document.querySelector(`#${field}`);
    const errorEl = document.querySelector(`#${field}-error`);
    const showError = touched[field] && errors[field] !== '';

    errorEl.textContent = showError ? errors[field] : '';
    input.classList.toggle('invalid', showError);
    input.classList.toggle('valid', touched[field] && errors[field] === '');
    input.setAttribute('aria-invalid', String(showError));
    if (showError) {
      input.setAttribute('aria-describedby', `${field}-error`);
    } else {
      input.removeAttribute('aria-describedby');
    }
  });

  // 전송 상태에 따라 버튼과 결과 메시지 변경
  const isSubmitting = submitStatus === 'submitting';
  submitButton.disabled = isSubmitting;
  submitButton.textContent = isSubmitting ? '전송 중...' : 'Send';

  const messages = {
    idle: '',
    submitting: '',
    success: '메시지가 성공적으로 전송되었습니다. 감사합니다! 🎉',
    error: `전송에 실패했습니다. ${submitError}`,
  };
  formSuccess.textContent = messages[submitStatus];
  formSuccess.classList.toggle('form__success--error', submitStatus === 'error');
};
```

</details>

<details>
<summary><b>제출 처리 전체 코드 보기 (검사 → 전송 중 → 성공/실패)</b></summary>

📄 [`js/main.js` 474~516줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L474-L516)

```js
contactForm.addEventListener('submit', async (event) => {
  event.preventDefault(); // 페이지 새로고침 막기
  if (formState.submitStatus === 'submitting') return; // 중복 전송 방지

  fieldNames.forEach((field) => {
    const { value } = document.querySelector(`#${field}`);
    formState.values[field] = value;
    formState.errors[field] = validators[field](value);
    formState.touched[field] = true;
  });

  const isValid = fieldNames.every((field) => formState.errors[field] === '');

  if (!isValid) {
    formState.submitStatus = 'idle';
    renderForm();
    const firstInvalid = fieldNames.find((field) => formState.errors[field] !== '');
    document.querySelector(`#${firstInvalid}`).focus();
    return;
  }

  formState.submitStatus = 'submitting';
  renderForm();

  try {
    const { name, email, message } = formState.values;
    await sendMessage({ name: name.trim(), email: email.trim(), message: message.trim() });

    // 성공: 폼 초기화 후 성공 메시지
    contactForm.reset();
    fieldNames.forEach((field) => {
      formState.values[field] = '';
      formState.errors[field] = '';
      formState.touched[field] = false;
    });
    formState.submitStatus = 'success';
  } catch (error) {
    formState.submitStatus = 'error';
    formState.submitError = error instanceof TypeError ? '네트워크 연결을 확인해주세요.' : error.message;
  }

  renderForm();
});
```

</details>

GitHub에서 데이터를 **받을** 때와 구조가 같습니다. 이번에는 데이터를 **보내는** 것이라 `fetch`에 `method: 'POST'`를 적었고(455줄), 성공과 실패를 나누는 `response.ok`와 `try/catch`도 똑같이 썼습니다.

<details>
<summary><b>sendMessage 전체 코드 보기 (Formspree로 보내기)</b></summary>

📄 [`js/main.js` 455~472줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L455-L472)

```js
const sendMessage = async ({ name, email, message }) => {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name,
      email, // Formspree가 이 값을 답장 주소(Reply-To)로 사용
      message,
      _subject: `[포트폴리오 문의] ${name}님의 메시지`,
    }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const detail = data.errors?.map(({ message: msg }) => msg).join(', ');
    throw new Error(detail || `서버 응답 오류 (HTTP ${response.status})`);
  }
};
```

</details>

Formspree 주소는 코드에 그대로 보이지만 비밀번호가 아닙니다. 이 주소로는 **내용을 보낼 수만 있고**, 받은 메시지를 읽거나 설정을 바꾸려면 제 계정으로 로그인해야 합니다. 다만 누구나 보낼 수 있어서 스팸이 올 수는 있습니다. 비밀 키가 필요한 서비스였다면 코드에 적으면 안 됩니다.

#### 같은 규칙으로 만든 네 가지 기능

| 이벤트 | 바뀌는 상태 | render 함수 | 화면 변화 |
| --- | --- | --- | --- |
| 🌙 클릭 | `themeState.current` | `renderTheme()` | 전체 색 |
| 페이지 열기, 다시 시도 클릭 | `projectsState.status`, `repos` | `renderProjects()` | 스피너, 카드, 에러 |
| 언어 버튼 클릭 | `projectsState.filter` | `renderProjects()` | 선택한 언어의 카드 |
| 폼 입력, 제출 | `formState.errors`, `submitStatus` | `renderForm()` | 에러 문구, 버튼 |

#### 상태 객체를 따로 만든 이유

그냥 변수로 만들어도 **동작은 합니다.** 기능이 하나뿐이라면 변수로도 충분합니다. 하지만 관련된 값이 늘어나면 차이가 커집니다.

```js
// 그냥 변수로 만들었다면 (비교용 예시)
let status = 'loading';
let repos = [];
let filter = 'All';
// 서로 관련된 값인지 알기 어렵고, 바꿀 때마다 render를 직접 챙겨야 함
```

실제로는 한 객체에 모으고, 바꾸는 함수를 하나 두었습니다. `Object.assign`은 바뀐 값만 덮어쓰는 기능입니다.

📄 [`js/main.js` 217~222줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L217-L222)

```js
const projectsState = {
  status: 'loading',
  repos: [],
  errorMessage: '',
  filter: 'All', // [상태 흐름 4] 언어 필터
};
```

📄 [`js/main.js` 224~227줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L224-L227)

```js
const setProjectsState = (changes) => {
  Object.assign(projectsState, changes);
  renderProjects();
};
```

1. **지금 상태를 한눈에 볼 수 있습니다.** 문제가 생기면 콘솔에 `projectsState`만 입력하면 됩니다.
2. **화면 갱신을 빠뜨리지 않습니다.** 프로젝트 상태는 `setProjectsState` 한 곳을 거쳐 바뀌고, 이 함수가 항상 render를 부릅니다. 변수라면 바꾸는 곳마다 render를 불러야 하고, 하나만 빠뜨려도 화면과 데이터가 어긋납니다.
3. **이름이 겹치지 않습니다.** 폼에도 전송 상태가 있지만 `projectsState.status`와 `formState.submitStatus`로 구분됩니다.

화면을 클릭할 때마다 여기저기서 직접 고치지 않은 이유도 같습니다. 그리는 코드가 render 함수에 모여 있으면, 버그가 났을 때 **상태가 틀렸는지, render가 틀렸는지** 두 가지만 확인하면 됩니다.

render 함수는 바뀐 카드만 고치지 않고 목록 전체를 다시 그립니다. 카드가 많지 않아서 단순하고 이해하기 쉬운 방법을 골랐습니다. 카드가 아주 많아지면 바뀐 부분만 고치는 것이 유리하고, React가 그 일을 대신해 줍니다.

#### React와의 연결

| 이 프로젝트에서 직접 한 일 | React에서는 |
| --- | --- |
| `themeState` 객체 만들기 | `const [theme, setTheme] = useState('light')` |
| 상태를 바꾼 뒤 `renderTheme()` 직접 부르기 | `setTheme()`만 부르면 자동으로 다시 그림 |
| `repos.map(createCardHTML).join('')` | `repos.map((repo) => <Card />)` |

손으로 하던 "상태를 바꾸고 render를 부르는 일"을 React가 자동으로 해 줍니다. 그래서 이 과제가 React의 기초가 됩니다.

> **한 문장 정리:** 이벤트는 상태만 바꾸고, 화면은 render 함수가 상태를 보고 그립니다.

---

## 5. 기능 요구사항 체크리스트

PDF **"4. 기능 요구 사항"** 1~10번 기준입니다.

| # | 요구사항 | 상태 | 어디서 확인 |
| --- | --- | --- | --- |
| 1 | 폴더 구조 분리 (`index.html`, `css/`, `js/`, `images/`), 외부 CSS·JS 연결, Live Server | ✅ | [3장](#3-폴더-구조와-파일을-나눈-이유), `index.html` 17~21줄 |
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
| 7 | 화살표 함수, 템플릿 리터럴, 구조분해, `map`/`filter`/`forEach` | ✅ | [4-4](#4-4-화살표-함수-구조분해-할당-배열-메서드map--filter는-왜-필요하고-어떻게-썼나요) |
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

#### 타이핑 효과 코드

글자 수를 하나씩 늘리며 보여 주고, 다 쓰면 잠시 멈췄다가 하나씩 지웁니다. 지금 몇 번째 문구의 몇 번째 글자인지를 `typingState`에 적어 둡니다. `setTimeout`은 정해진 시간 뒤에 자기 자신을 다시 부릅니다.

📄 [`js/main.js` 524줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L524)

```js
const typingState = { phraseIndex: 0, charIndex: 0, isDeleting: false };
```

<details>
<summary><b>typeLoop 전체 코드 보기</b></summary>

📄 [`js/main.js` 526~545줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L526-L545)

```js
const typeLoop = () => {
  const { phraseIndex, charIndex, isDeleting } = typingState;
  const phrase = phrases[phraseIndex];

  typingState.charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
  typingTarget.textContent = phrase.slice(0, typingState.charIndex);

  let delay = isDeleting ? 45 : 95;

  if (!isDeleting && typingState.charIndex === phrase.length) {
    typingState.isDeleting = true;
    delay = 1600; // 다 쓴 뒤 잠시 멈춤
  } else if (isDeleting && typingState.charIndex === 0) {
    typingState.isDeleting = false;
    typingState.phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }

  setTimeout(typeLoop, delay);
};
```

</details>

#### 시스템 다크 모드 감지 코드

사용자가 직접 고른 테마가 있으면 아무것도 하지 않고, 없을 때만 컴퓨터 설정이 바뀌는 것을 따라갑니다.

📄 [`js/main.js` 72~75줄](https://github.com/wldn308/codyssey-main-1-1/blob/main/js/main.js#L72-L75)

```js
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  if (localStorage.getItem('theme')) return;
  setTheme(event.matches ? 'dark' : 'light', { save: false });
});
```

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
