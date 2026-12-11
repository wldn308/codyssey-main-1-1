/* =========================================================
   설정: 본인 정보로 바꿔주세요
   ========================================================= */
const GITHUB_USERNAME = 'wldn308'; // GitHub 아이디
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xoeweldg'; // 문의 폼 전송 주소 (Formspree)

// 기준값 (README에 명시)
const SCROLL_TOP_THRESHOLD = 300; // 스크롤 탑 버튼이 나타나는 위치(px)
const HEADER_SCROLL_THRESHOLD = 60; // 네비게이션 배경이 바뀌는 위치(px)
const REVEAL_THRESHOLD = 0.2; // Intersection Observer 임계값

/* =========================================================
   DOM 요소 선택 (querySelector / querySelectorAll)
   ========================================================= */
const header = document.querySelector('#header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const anchorLinks = document.querySelectorAll('a[href^="#"]');
const themeToggle = document.querySelector('#theme-toggle');
const scrollTopBtn = document.querySelector('#scroll-top');
const sections = document.querySelectorAll('main section[id]');

const skillsList = document.querySelector('#skills-list');
const projectsGrid = document.querySelector('#projects-grid');
const projectsStatus = document.querySelector('#projects-status');
const projectFilter = document.querySelector('#project-filter');

const contactForm = document.querySelector('#contact-form');
const formSuccess = document.querySelector('#form-success');

/* =========================================================
   공통 유틸
   ========================================================= */
// API에서 받은 문자열을 innerHTML에 넣기 전에 이스케이프 (XSS 방지)
const escapeHTML = (str = '') =>
  String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch]);

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' });

/* =========================================================
   [상태 흐름 1] 다크 모드
   클릭 → themeState 변경 → data-theme 속성 갱신 → 전체 스타일 변경
   ========================================================= */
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

// 보너스: 사용자가 직접 고른 적이 없으면 시스템 다크 모드 변경을 따라간다
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  if (localStorage.getItem('theme')) return;
  setTheme(event.matches ? 'dark' : 'light', { save: false });
});

renderTheme();

/* =========================================================
   햄버거 메뉴 토글
   ========================================================= */
const closeMenu = () => {
  navMenu.classList.remove('active');
  hamburger.classList.remove('active');
  document.body.classList.remove('menu-open');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', '메뉴 열기');
};

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');
  hamburger.classList.toggle('active', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

// 메뉴가 열린 채 데스크톱 크기로 넓어지면 닫아준다
window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
  if (event.matches) closeMenu();
});

/* =========================================================
   부드러운 스크롤
   ========================================================= */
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

/* =========================================================
   스크롤 이벤트: 헤더 배경 / 스크롤 탑 버튼 / 현재 섹션 표시
   ========================================================= */
const highlightCurrentSection = () => {
  const scrollPos = window.scrollY + window.innerHeight / 3;

  sections.forEach((section) => {
    const { offsetTop, offsetHeight, id } = section;
    const link = document.querySelector(`.nav__link[href="#${id}"]`);
    if (!link) return;

    const isCurrent = scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight;
    link.classList.toggle('current', isCurrent);
  });
};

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

// requestAnimationFrame으로 스크롤 이벤트 처리 횟수를 줄인다
let isTicking = false;
window.addEventListener('scroll', () => {
  if (isTicking) return;
  isTicking = true;
  requestAnimationFrame(() => {
    handleScroll();
    isTicking = false;
  });
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

handleScroll();

/* =========================================================
   스크롤 애니메이션 (Intersection Observer)
   ========================================================= */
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

const observeReveal = (elements) => elements.forEach((el) => revealObserver.observe(el));

observeReveal(document.querySelectorAll('.reveal'));

/* =========================================================
   Skills: 배열 → map → 템플릿 리터럴 → innerHTML
   ========================================================= */
const skills = [
  { name: 'HTML5', icon: '🧱', level: '시맨틱 마크업' },
  { name: 'CSS3', icon: '🎨', level: 'Flexbox · Grid · 반응형' },
  { name: 'JavaScript', icon: '⚡', level: 'DOM · 이벤트 · fetch' },
  { name: 'Python', icon: '🐍', level: '기초 문법 · 과제 프로젝트' },
  { name: 'Git/GitHub', icon: '🐙', level: '버전 관리 · Pages 배포' },
  { name: 'VS Code', icon: '🛠️', level: 'Live Server' },
];

const renderSkills = () => {
  skillsList.innerHTML = skills
    .map(
      ({ name, icon, level }) => `
        <li class="skill reveal">
          <div class="skill__icon" aria-hidden="true">${icon}</div>
          <p class="skill__name">${name}</p>
          <p class="skill__level">${level}</p>
        </li>`
    )
    .join('');

  observeReveal(skillsList.querySelectorAll('.reveal'));
};

renderSkills();

/* =========================================================
   [상태 흐름 2] GitHub API 프로젝트
   fetch → projectsState.status 변경 → renderProjects()
   status: 'loading' | 'success' | 'error'
   ========================================================= */
const projectsState = {
  status: 'loading',
  repos: [],
  errorMessage: '',
  filter: 'All', // [상태 흐름 4] 언어 필터
};

const setProjectsState = (changes) => {
  Object.assign(projectsState, changes);
  renderProjects();
};

const OTHER_LANGUAGE = '기타';

const getLanguage = ({ language }) => language ?? OTHER_LANGUAGE;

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

const renderFilter = () => {
  const { status, repos, filter } = projectsState;

  if (status !== 'success' || repos.length === 0) {
    projectFilter.innerHTML = '';
    return;
  }

  // 저장소 언어 목록을 중복 없이 추출 (map + Set)
  const languages = ['All', ...new Set(repos.map(getLanguage))];

  projectFilter.innerHTML = languages
    .map(
      (lang) => `
        <button type="button" class="filter__btn ${lang === filter ? 'active' : ''}"
          data-lang="${escapeHTML(lang)}" aria-pressed="${lang === filter}">${escapeHTML(lang)}</button>`
    )
    .join('');
};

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

// 동적으로 생기는 버튼은 부모에 이벤트를 위임한다
projectsStatus.addEventListener('click', ({ target }) => {
  if (target.closest('#retry-btn')) fetchRepos();
});

projectFilter.addEventListener('click', ({ target }) => {
  const button = target.closest('.filter__btn');
  if (!button) return;
  setProjectsState({ filter: button.dataset.lang });
});

fetchRepos();

/* =========================================================
   [상태 흐름 3] 문의 폼 유효성 검사
   input → formState 변경 → 에러 메시지 표시/숨김
   ========================================================= */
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

const fieldNames = Object.keys(validators);

const formState = {
  values: { name: '', email: '', message: '' },
  errors: { name: '', email: '', message: '' },
  touched: { name: false, email: false, message: false },
  submitStatus: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
  submitError: '',
};

const submitButton = contactForm.querySelector('.form__submit');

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

const updateField = (field, value) => {
  formState.values[field] = value;
  formState.errors[field] = validators[field](value);
  if (formState.submitStatus !== 'submitting') formState.submitStatus = 'idle';
  renderForm();
};

fieldNames.forEach((field) => {
  const input = document.querySelector(`#${field}`);

  // 입력할 때마다 검사 (한 번 건드린 필드만 에러 표시)
  input.addEventListener('input', ({ target }) => updateField(field, target.value));

  // 포커스를 벗어나면 "건드린 필드"로 표시
  input.addEventListener('blur', ({ target }) => {
    formState.touched[field] = true;
    updateField(field, target.value);
  });
});

// 보너스: Formspree로 실제 이메일 전송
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

/* =========================================================
   보너스: Hero 타이핑 효과
   ========================================================= */
const typingTarget = document.querySelector('#typing-text');
const phrases = ['Computer Engineering Student', '꾸준히 배우는 예비 개발자', 'HTML · CSS · JavaScript · Python'];

const typingState = { phraseIndex: 0, charIndex: 0, isDeleting: false };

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

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  typingTarget.textContent = phrases[0];
} else {
  typeLoop();
}

/* =========================================================
   기타
   ========================================================= */
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#github-link').href = `https://github.com/${GITHUB_USERNAME}`;
