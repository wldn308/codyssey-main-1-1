// 페이지가 그려지기 전에 테마를 먼저 적용해, 새로고침 시 밝은 화면이 깜빡이는 것을 막는다.
// 우선순위: 로컬스토리지에 저장된 값 → 시스템 설정(prefers-color-scheme) → light
(() => {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved ?? (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();
