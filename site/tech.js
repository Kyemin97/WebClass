// 공법 쪽 전용 스크립트
document.documentElement.classList.replace('no-js', 'anim');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

// 공정 사진(펜테크 공법 페이지)과 설명: [사진 번호, 단계, 설명]
const IMAGE_ROOT = 'https://pentech.kr/images/technology/';
const PROCESSES = {
  roofguard: {
    title: '루프가드 시공 순서 (슁글 지붕)',
    folder: 'list_01',
    steps: [
      ['01', '1차', '바탕칠(하도)'],
      ['02', '2차', '모서리 등 약한 곳 덧대기(띠 작업)'],
      ['03', '3~4차', '시트를 붙이고 방수제를 충분히 적시기(함침)'],
      ['04', '5차', '가운데칠(중도) 첫 번째'],
      ['05', '6차', '가운데칠(중도) 두 번째'],
      ['06', '7차', '햇빛 열을 반사하는 마감칠(차열 상도)']
    ]
  },
  wallguard: {
    title: '월터가드 시공 순서 (아파트 외벽)',
    folder: 'list_02',
    steps: [
      ['08', '1차', '틈 메우기(백업제·외부용 퍼티)'],
      ['09', '2차', '바탕칠(하도)'],
      ['10', '3차', '가운데칠(중도) 첫 번째'],
      ['11', '4차', '시트를 붙이고 충분히 적시기(함침)'],
      ['12', '5차', '가운데칠(중도) 두 번째'],
      ['13', '6차', '마감칠(상도)']
    ]
  },
  penterguard: {
    title: '펜터가드 시공 순서 (지하주차장)',
    folder: 'list_03',
    steps: [
      ['01', '1차', '바닥의 균열 보수'],
      ['02', '2차', '바탕칠(하도)'],
      ['03', '3차', '가운데칠·마감칠(중·상도)'],
      ['04', '완료', '지하주차장 시공 완료']
    ]
  },
  roadguard: {
    title: '로드가드 시공 순서 (콘크리트 길)',
    folder: 'list_04',
    steps: [
      ['06', '준비', '작업 전 바탕 정리'],
      ['07', '1차', '바탕칠(하도)'],
      ['08', '2차', '미끄럼방지 포장재(MMA) 바르기'],
      ['09', '완료', '콘크리트면 시공 완료']
    ]
  },
  polyurea: {
    title: '폴리우레아 시공 순서 (지붕)',
    folder: 'list_05',
    steps: [
      ['01', '1차', '바닥의 균열 보수'],
      ['02', '2차', '바탕칠(하도)'],
      ['03', '3차', '바탕 조정'],
      ['04', '4차', '폴리우레아 가운데칠(중도)'],
      ['05', '5차', '햇빛 열을 반사하는 마감칠(차열 상도)'],
      ['06', '완료', '지붕 시공 완료']
    ]
  }
};

/* ---------- 머리글, 스크롤하면 나타나기 ---------- */
const header = $('#header');
const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    revealObserver.unobserve(entry.target);
  });
}, { rootMargin: '0px 0px 5% 0px' });
$$('.reveal').forEach((node) => revealObserver.observe(node));

/* ---------- 공정 넘겨보기 ---------- */
$$('[data-process]').forEach((box) => {
  const process = PROCESSES[box.dataset.process];
  let index = 0;

  box.append(el('h3', '', process.title));
  const grid = el('div', 'steps-grid');
  const frame = el('div', 'steps-frame');
  const img = el('img');
  img.width = 320;
  img.height = 200;
  img.loading = 'lazy';
  const cap = el('p', 'steps-cap');
  cap.setAttribute('aria-live', 'polite');
  frame.append(img, cap);

  const side = el('div');
  const list = el('ol', 'steps-list');
  const buttons = process.steps.map(([, stage, caption], i) => {
    const li = el('li');
    const button = el('button');
    button.type = 'button';
    button.append(el('span', '', stage), document.createTextNode(caption));
    button.addEventListener('click', () => show(i));
    li.append(button);
    list.append(li);
    return button;
  });
  const bar = el('div', 'steps-bar');
  bar.append(el('i'));
  const nav = el('div', 'steps-nav');
  const prev = el('button', 'btn btn-line', '← 이전 단계');
  const next = el('button', 'btn btn-accent', '다음 단계 →');
  prev.type = 'button';
  next.type = 'button';
  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  nav.append(prev, next);
  side.append(list, bar, nav);
  grid.append(frame, side);
  box.append(grid);

  function show(i) {
    index = Math.max(0, Math.min(process.steps.length - 1, i));
    const [number, stage, caption] = process.steps[index];
    img.src = `${IMAGE_ROOT}${process.folder}/step_${number}.webp`;
    img.alt = `${process.title} ${stage}: ${caption}`;
    img.classList.remove('swap');
    void img.offsetWidth;
    if (!reduceMotion) img.classList.add('swap');
    cap.textContent = `${index + 1} / ${process.steps.length} · ${caption}`;
    buttons.forEach((button, b) => button.setAttribute('aria-pressed', String(b === index)));
    bar.style.setProperty('--p', `${((index + 1) / process.steps.length) * 100}%`);
    prev.disabled = index === 0;
    next.disabled = index === process.steps.length - 1;
  }
  show(0);
});

/* ---------- 지금 보는 공법을 바로가기 막대에 표시 ---------- */
const navLinks = $$('#prod-nav a');
const sections = navLinks.map((link) => $(link.getAttribute('href')));
let current = null;
function updateNav() {
  const line = window.innerHeight * 0.35;
  const passed = sections.filter((section) => section.getBoundingClientRect().top < line);
  const active = passed[passed.length - 1] || null;
  if (active === current) return;
  current = active;
  navLinks.forEach((link) => {
    const on = active && link.getAttribute('href') === `#${active.id}`;
    link.setAttribute('aria-current', String(Boolean(on)));
    // 좁은 화면에서 막대가 옆으로 넘치면 지금 공법이 보이게 옆으로만 민다.
    if (on) link.parentElement.scrollTo({ left: link.offsetLeft - 16, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
}
/* ---------- 바로가기 자리 바꾸기 ---------- */
const prodNav = $('.prod-nav');
const wideMq = window.matchMedia('(min-width: 1101px)');
let lastY = window.scrollY;
function placeNav() {
  const y = window.scrollY;
  if (wideMq.matches) {
    // 컴퓨터: 가로 막대가 머리글 뒤로 들어가면 왼쪽 목록으로. 마지막 공법이 끝나면 숨긴다.
    prodNav.classList.remove('is-hidden');
    const headerBottom = header.getBoundingClientRect().bottom;
    const passed = prodNav.getBoundingClientRect().bottom < headerBottom;
    const ended = sections[sections.length - 1].getBoundingClientRect().bottom < 480;
    prodNav.classList.toggle('is-rail', passed && !ended);
  } else {
    // 좁은 화면: 붙어 있을 때 내리면 숨기고, 올리면 보인다.
    prodNav.classList.remove('is-rail');
    const stuck = prodNav.getBoundingClientRect().top <= parseFloat(getComputedStyle(prodNav).top) + 1;
    if (!stuck || y < lastY - 4) prodNav.classList.remove('is-hidden');
    else if (y > lastY + 4) prodNav.classList.add('is-hidden');
  }
  lastY = y;
}

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { updateNav(); placeNav(); ticking = false; });
}, { passive: true });
wideMq.addEventListener('change', placeNav);
updateNav();
placeNav();
