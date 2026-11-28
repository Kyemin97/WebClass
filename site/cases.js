// 시공 사례 쪽 전용 스크립트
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

const PART_NAMES = { roof: '지붕', wall: '외벽', floor: '바닥' };
// 공법 쪽에서 「cases.html?method=roofguard」로 들어오면 그 공법 현장만 보여 준다.
const METHOD_KEYS = { roofguard: '루프가드', wallguard: '월터가드', penterguard: '펜터가드', roadguard: '로드가드', polyurea: '폴리우레아' };
let method = null;
const matchPart = (part) => filter === 'all' || part === filter;
const matchMethod = (name) => !method || name === method;

/* ---------- 자료: 펜테크 공법 페이지 「적용 사례」 사진 (2026-11-27 기준) ---------- */
const PHOTO_ROOT = 'https://pentech.kr/images/technology/';
// [부위, 공법, 현장 이름, 파일]
const PHOTOS = [
  ['roof', '루프가드', '부산 LG메트로시티', 'list_01/example_11.webp'],
  ['wall', '월터가드', 'DMC한양아파트', 'list_02/example_01.webp'],
  ['floor', '펜터가드', '아파트 지하주차장', 'list_03/example_01.webp'],
  ['roof', '루프가드', '삼척 교동 코아루타워 아파트', 'list_01/example_09.webp'],
  ['wall', '월터가드', '경주 삼익아파트', 'list_02/example_02.webp'],
  ['floor', '폴리우레아', '광주시민체육관 야외 수영장', 'list_05/example_01.webp'],
  ['roof', '루프가드', '고양 옥빛마을 일신 13단지 아파트', 'list_01/example_10.webp'],
  ['wall', '월터가드', '포항 삼도아파트', 'list_02/example_03.webp'],
  ['floor', '로드가드', '횡단보도·어린이 보호구역', 'list_04/example_01.webp'],
  ['roof', '루프가드', '서산 서정운산마을 아파트', 'list_01/example_13.webp'],
  ['wall', '월터가드', '주안 한신아파트', 'list_02/example_04.webp'],
  ['floor', '펜터가드', '쇼핑몰 주차장', 'list_03/example_03.webp'],
  ['roof', '루프가드', '슁글 지붕 시공 완료', 'list_01/example_01.webp'],
  ['wall', '월터가드', '서초 래미안아파트', 'list_02/example_05.webp'],
  ['floor', '로드가드', '경사 보행로', 'list_04/example_02.webp'],
  ['roof', '루프가드', '기와 지붕 시공 완료', 'list_01/example_03.webp'],
  ['wall', '월터가드', '인천 십정 백영아파트', 'list_02/example_07.webp'],
  ['floor', '폴리우레아', '호원고등학교 지하주차장', 'list_05/example_03.webp'],
  ['roof', '루프가드', '슬라브 지붕 시공 완료', 'list_01/example_05.webp'],
  ['wall', '월터가드', '경동아파트', 'list_02/example_08.webp'],
  ['floor', '펜터가드', '물류센터 주차구역', 'list_03/example_04.webp'],
  ['roof', '폴리우레아', '인천환경관리공단 옥상방수', 'list_05/example_05.webp'],
  ['floor', '로드가드', '학교 주변 보도', 'list_04/example_03.webp'],
  ['roof', '루프가드', '슁글 지붕 시공 완료', 'list_01/example_02.webp'],
  ['floor', '폴리우레아', '남동럭비경기장 스탠드 방수', 'list_05/example_04.webp'],
  ['roof', '루프가드', '기와 지붕 시공 완료', 'list_01/example_04.webp'],
  ['floor', '펜터가드', '서산 서정 운산마을 아파트', 'list_03/example_05.webp'],
  ['roof', '루프가드', '슬라브 지붕 시공 완료', 'list_01/example_06.webp'],
  ['floor', '로드가드', '학교 운동장 스탠드', 'list_04/example_04.webp'],
  ['roof', '루프가드', '기타 지붕 시공 완료', 'list_01/example_07.webp'],
  ['floor', '폴리우레아', '실내수영장', 'list_05/example_02.webp'],
  ['roof', '루프가드', '슬라브 지붕 시공 완료', 'list_01/example_08.webp'],
  ['floor', '펜터가드', '아파트 지하주차장', 'list_03/example_02.webp'],
  ['floor', '로드가드', '공원 산책로', 'list_04/example_05.webp']
];

/* ---------- 자료: 옥상남TV 영상 (펜테크 시공사례 페이지의 분류를 따름) ---------- */
// [부위, 분류, 설명, [[영상 번호, 제목], ...]]
const VIDEO_GROUPS = [
  ['roof', '슬라브 옥상', '루프가드', [
    ['A-2iZnkZ9Fo', '고질적인 누수에 루프가드를 해야 하는 이유'],
    ['wSZ9GYbHfoA', '준공검사: 슬라브 지붕 방수공법 비교'],
    ['lQAzrXGMaAk', '태백 단독주택 옥상, 루프가드 직접 시공 사례']
  ]],
  ['roof', '파라펫(옥상 난간벽)', '루프가드', [
    ['36cPU5Ue2kc', '꼭대기 층 누수, 원인을 제대로 잡아야 합니다'],
    ['ISUK2pOaM4U', '파라펫 시공 방법'],
    ['MaaetyKECRM', '파라펫 시공 영상']
  ]],
  ['roof', '아스팔트 슁글', '루프가드', [
    ['7xTBTR9cNz8', '부산 용호동 LG메트로시티 아파트 시공 전후'],
    ['IXmismGm7_Q', '부산 가야반도 보라빌아파트 슁글 준공 (시공사·감리 인터뷰, 드론 영상)'],
    ['dzRLmCX-Hfs', '아파트 슁글 지붕 방수 유지보수']
  ]],
  ['roof', '금속기와 · 칼라강판', '루프가드', [
    ['L6ZxXGyxnkU', '잠실 아파트 금속기와 누수, 시공 전후 점검'],
    ['D3QtLHcFpRU', '금속기와 박공지붕 시공 과정 (함침)'],
    ['byK9A3CIBiQ', '샌드위치 패널 지붕 누수 시공 전후'],
    ['MAEPgp0Gw-Y', '칼라강판 지붕 차열방수 시공'],
    ['B-rcjBJYnp0', '칼라강판 지붕 루프가드 방수']
  ]],
  ['roof', '공공시설 옥상', '폴리우레아', [
    ['wRLu0gqleZE', '인천환경공단 폴리우레아 옥상방수'],
    ['m5jXJ_SRzWg', '남동부수도사업소 폴리우레아 옥상방수']
  ]],
  ['wall', 'ALC 블록', '월터가드', [
    ['frrHIi2P1YI', '만수동 금호아파트 ALC블록 보수'],
    ['VmghBW3ZedI', '아파트 ALC블록 외벽 보수 방법'],
    ['RK4e4IPsM9w', 'ALC 벽체 누수 해결 방법']
  ]],
  ['wall', '드라이비트 · 타일 · 적벽돌', '월터가드', [
    ['p4hQ7C6Scuk', '드라이비트 외벽 방수공사'],
    ['Q53Yk9m1zrI', '드라이비트 외벽의 문제점'],
    ['rB2B1vz7nBY', '타일 방수 처리 (부천 대우테크노파크)'],
    ['yrR0ezoFB0Q', '작업 공간이 좁은 타일 외벽 방수'],
    ['Pkct9eI18U4', '지은 지 60년 넘은 주택 보수'],
    ['QBQfyFJxImQ', '교회 적벽돌 방수'],
    ['9_TeIpvfIEc', '적벽돌에 발수제를 뿌리면 안 되는 이유 (여수 성암교회)'],
    ['oAe9cH9k5Vg', '적벽돌 방수 도장, 누수와 도장을 함께']
  ]],
  ['wall', '오래가는 재도장', '월터가드', [
    ['ACqCK0UZCUY', '용인 김량장동 금호어울림 재도장'],
    ['ntsHWE8hDDk', '일반 수성페인트와 루프가드 방수페인트 오염 비교'],
    ['V4QDc69Y6RM', '프리미엄 방수페인트 월터가드']
  ]],
  ['floor', '지하주차장', '펜터가드', [
    ['lHHShmBjngA', '지하주차장 바닥재 펜터가드'],
    ['4mUDoZ0Jqx4', '냄새·소음 걱정 없는 주차장 바닥공사']
  ]],
  ['floor', '도막형 바닥재 · 미끄럼방지', '로드가드', [
    ['FCAdFuHo1nE', '도막형바닥재 스텐실 시공']
  ]],
  ['floor', '주차장 · 바닥 방수', '폴리우레아', [
    ['sOnqqD5pO6A', '에폭시와 폴리우레아는 다릅니다']
  ]]
];

/* ---------- 머리글 ---------- */
const header = $('#header');
const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

// 부위 막대가 붙은 뒤 내리면 머리글을 숨기고 막대를 맨 위로, 올리면 되돌린다.
const filterBar = $('.cs-filter-bar');
let lastScroll = window.scrollY;
let subFrame = 0;
function updateSubNav() {
  const y = window.scrollY;
  const stuck = filterBar.getBoundingClientRect().top <= parseFloat(getComputedStyle(filterBar).top) + 1;
  if (!stuck || y < lastScroll - 4) document.body.classList.remove('sub-nav');
  else if (y > lastScroll + 4) document.body.classList.add('sub-nav');
  lastScroll = y;
}
window.addEventListener('scroll', () => {
  cancelAnimationFrame(subFrame);
  subFrame = requestAnimationFrame(updateSubNav);
}, { passive: true });

/* ---------- 현장 사진: 고리 · 목록 · 격자 ---------- */
let filter = 'all';
let shownPhotos = [];   // 고른 부위의 사진 (격자 순서)
let sortedPhotos = [];  // 부위별로 묶은 순서 (고리 · 목록)
const PART_ORDER = ['roof', 'wall', 'floor'];

const narrowMq = window.matchMedia('(max-width: 760px)');
const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)');
const availableViews = () => (narrowMq.matches ? ['grid', 'list'] : ['ring', 'list']);
let view = availableViews()[0];

const photoImg = (file, lazy) => {
  const img = el('img');
  img.src = PHOTO_ROOT + file;
  img.alt = '';
  if (lazy) img.loading = 'lazy';
  img.width = 378;
  img.height = 272;
  return img;
};

/* 격자 */
function renderGrid() {
  const grid = $('#photo-grid');
  grid.replaceChildren();
  shownPhotos.forEach(([part, method, place, file], index) => {
    const li = el('li', index % 6 === 0 ? 'big' : '');
    const button = el('button', 'photo-btn');
    button.type = 'button';
    button.setAttribute('aria-label', `${place} (${method}) 사진 크게 보기`);
    const cap = el('span', 'photo-cap');
    cap.append(el('span', '', `${PART_NAMES[part]} · ${method}`), el('b', '', place));
    button.append(photoImg(file, true), cap);
    button.addEventListener('click', () => openPhoto(index, shownPhotos));
    li.append(button);
    if (!reduceMotion) {
      li.style.setProperty('--i', index);
      li.classList.add('enter');
    }
    grid.append(li);
  });
}

/* 고리 */
const ring = { items: [], labels: [], angle: 0, paused: false, visible: false, last: 0, raf: 0, center: -1, file: null, timer: 0 };
const stage = $('#ring-stage');

function buildRing() {
  const orbit = $('#ring-orbit');
  orbit.replaceChildren();
  ring.items = [];
  ring.labels = [];
  const parts = PART_ORDER.filter((part) => sortedPhotos.some((p) => p[0] === part));
  const gap = parts.length > 1 ? 2 : 0; // 부위 사이 빈칸
  const total = sortedPhotos.length + gap * parts.length;
  let slot = 0;
  parts.forEach((part) => {
    const first = slot;
    sortedPhotos.forEach(([p, method, place, file], index) => {
      if (p !== part) return;
      const button = el('button', 'ring-thumb');
      button.type = 'button';
      button.setAttribute('aria-label', `${place} (${method}) 사진 크게 보기`);
      button.append(photoImg(file, false));
      button.addEventListener('mouseenter', () => {
        clearTimeout(ring.timer);
        ring.timer = setTimeout(() => setCenter(index), 90);
      });
      button.addEventListener('focus', () => setCenter(index));
      button.addEventListener('click', () => openPhoto(index, sortedPhotos));
      orbit.append(button);
      ring.items.push({ node: button, base: (slot / total) * Math.PI * 2, index });
      slot += 1;
    });
    const count = slot - first;
    const label = el('button', 'ring-label');
    label.type = 'button';
    label.append(el('b', '', PART_NAMES[part]), el('span', '', `${count}장`));
    label.setAttribute('aria-label', `${PART_NAMES[part]} 사진만 보기`);
    label.addEventListener('click', () => applyFilter(part));
    orbit.append(label);
    ring.labels.push({ node: label, base: ((first + count / 2 - 0.5) / total) * Math.PI * 2 });
    slot += gap;
  });
  ring.center = -1;
  ring.file = null;
  setCenter(0);
  layoutRing();
}

function layoutRing() {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  if (!w) return;
  const few = ring.items.length < 16; // 한 부위만 고르면 사진이 적으니 크게
  const cw = Math.max(64, Math.min(few ? 150 : 108, w * (few ? 0.12 : 0.085)));
  const ch = cw * 0.72;
  const cx = w / 2;
  const cy = h / 2;
  const rx = cx - cw * 0.7;
  const ry = cy - ch * 0.9;
  stage.style.setProperty('--cw', `${cw}px`);
  ring.items.forEach(({ node, base }) => {
    const t = base + ring.angle;
    const depth = (1 + Math.sin(t)) / 2; // 0: 뒤(위), 1: 앞(아래)
    const scale = 0.62 + depth * 0.5;
    node.style.transform = `translate(${cx + rx * Math.cos(t) - cw / 2}px, ${cy + ry * Math.sin(t) - ch / 2}px) scale(${scale.toFixed(3)})`;
    node.style.zIndex = String(10 + Math.round(depth * 100));
    node.style.opacity = (0.5 + depth * 0.5).toFixed(2);
  });
  ring.labels.forEach((label) => {
    const { node, base } = label;
    const t = base + ring.angle;
    if (!label.hw) { // 크기는 처음 한 번만 잰다 (매 장면마다 재면 끊김)
      label.hw = node.offsetWidth / 2 + 4;
      label.hh = node.offsetHeight / 2 + 4;
    }
    const { hw, hh } = label;
    // 고리 바깥쪽에 두되, 화면 밖으로 나가지 않게
    const x = Math.max(hw, Math.min(w - hw, cx + (rx + cw * 0.95) * Math.cos(t)));
    const y = Math.max(hh, Math.min(h - hh, cy + (ry + ch * 0.95) * Math.sin(t)));
    node.style.transform = `translate(${x - hw + 4}px, ${y - hh + 4}px)`;
  });
}

function tickRing(now) {
  const dt = Math.min(64, now - (ring.last || now));
  ring.last = now;
  if (!ring.paused) {
    ring.angle += dt * ((Math.PI * 2) / 140000); // 한 바퀴 140초
    layoutRing();
  }
  ring.raf = requestAnimationFrame(tickRing);
}
function startRing() {
  if (reduceMotion || ring.raf || view !== 'ring' || !ring.visible) return;
  ring.last = 0;
  ring.raf = requestAnimationFrame(tickRing);
}
function stopRing() {
  cancelAnimationFrame(ring.raf);
  ring.raf = 0;
}
new IntersectionObserver(([entry]) => {
  ring.visible = entry.isIntersecting;
  if (ring.visible) startRing(); else stopRing();
}).observe(stage);
// 사진을 고르기 쉽게, 고리 위에 마우스가 있거나 버튼에 초점이 있으면 멈춘다.
stage.addEventListener('pointerenter', () => { ring.paused = true; });
stage.addEventListener('pointerleave', () => { ring.paused = stage.contains(document.activeElement); clearTimeout(ring.timer); });
stage.addEventListener('focusin', () => { ring.paused = true; });
stage.addEventListener('focusout', () => { ring.paused = stage.matches(':hover'); });

// 가운데 사진: 롤러가 지나간 자리부터 새 사진이 칠해진다.
function paintCenter() {
  const frame = $('#rc-frame');
  frame.classList.remove('paint');
  void frame.offsetWidth;
  if (!reduceMotion) frame.classList.add('paint');
}
function setCenter(index) {
  const photo = sortedPhotos[index];
  if (!photo || index === ring.center) return;
  const [part, method, place, file] = photo;
  const oldImg = $('#rc-old');
  oldImg.src = PHOTO_ROOT + (ring.file || file);
  oldImg.classList.toggle('primer', !ring.file); // 처음엔 회색 바탕면에서 시작
  $('#rc-new').src = PHOTO_ROOT + file;
  ring.file = file;
  ring.center = index;
  $('#rc-tag').textContent = `${PART_NAMES[part]} · ${method}`;
  $('#rc-place').textContent = place;
  $('#ring-center').setAttribute('aria-label', `${place} (${method}) 사진 크게 보기`);
  ring.items.forEach((item) => item.node.classList.toggle('on', item.index === index));
  paintCenter();
}
$('#ring-center').addEventListener('click', () => openPhoto(ring.center, sortedPhotos));

/* 목록 */
const siteList = $('#site-list');
const preview = $('#list-preview');
const previewImg = preview.querySelector('img');
const follow = { x: 0, y: 0, tx: 0, ty: 0, raf: 0, file: null };

function showPreview(file) {
  if (follow.file !== file) {
    previewImg.src = PHOTO_ROOT + file;
    follow.file = file;
    preview.classList.remove('swap');
    void preview.offsetWidth;
    if (!reduceMotion) preview.classList.add('swap');
  }
  preview.classList.add('show');
}
function hidePreview() {
  preview.classList.remove('show');
  follow.file = null;
}
function moveFollow() {
  follow.x += (follow.tx - follow.x) * 0.18;
  follow.y += (follow.ty - follow.y) * 0.18;
  preview.style.transform = `translate(${follow.x}px, ${follow.y}px)`;
  const far = Math.abs(follow.tx - follow.x) + Math.abs(follow.ty - follow.y) > 0.5;
  follow.raf = far ? requestAnimationFrame(moveFollow) : 0;
}
function aimPreview(x, y, jump) {
  const w = preview.offsetWidth;
  const h = preview.offsetHeight;
  follow.tx = Math.min(x + 28, window.innerWidth - w - 16);
  follow.ty = Math.max(16, Math.min(y - h / 2, window.innerHeight - h - 16));
  if (jump || reduceMotion) {
    follow.x = follow.tx;
    follow.y = follow.ty;
    preview.style.transform = `translate(${follow.x}px, ${follow.y}px)`;
  } else if (!follow.raf) {
    follow.raf = requestAnimationFrame(moveFollow);
  }
}

const PAGE_SIZE = 10;
let listPage = 0;
const pager = $('#sl-pager');

function buildList() {
  siteList.replaceChildren();
  const head = el('li', 'sl-head');
  head.setAttribute('aria-hidden', 'true');
  head.append(el('span', '', '현장'), el('span', '', '부위'), el('span', '', '공법'));
  siteList.append(head);
  const from = listPage * PAGE_SIZE;
  sortedPhotos.slice(from, from + PAGE_SIZE).forEach(([part, method, place, file], i) => {
    const index = from + i;
    const li = el('li', 'sl-row');
    const button = el('button', 'sl-btn');
    button.type = 'button';
    const name = el('span', 'sl-place');
    name.append(el('b', '', place), el('small', 'sl-meta', `${PART_NAMES[part]} · ${method}`));
    const arrow = el('span', 'sl-go', '→');
    arrow.setAttribute('aria-hidden', 'true');
    button.append(name, el('span', 'sl-part', PART_NAMES[part]), el('span', 'sl-method', method), arrow);

    const drop = el('div', 'sl-drop');
    const inner = el('div', 'sl-drop-inner');
    const big = el('button', 'sl-drop-btn');
    big.type = 'button';
    big.setAttribute('aria-label', `${place} 사진 크게 보기`);
    big.append(photoImg(file, true), el('span', 'sl-zoom', '크게 보기'));
    big.addEventListener('click', () => openPhoto(index, sortedPhotos));
    inner.append(big);
    drop.append(inner);

    button.addEventListener('click', () => {
      if (hoverMq.matches) {
        openPhoto(index, sortedPhotos);
        return;
      }
      const open = !li.classList.contains('open');
      li.classList.toggle('open', open);
      button.setAttribute('aria-expanded', String(open));
    });
    button.addEventListener('mouseenter', (event) => {
      if (!hoverMq.matches) return;
      const first = !preview.classList.contains('show');
      showPreview(file);
      aimPreview(event.clientX, event.clientY, first);
    });
    button.addEventListener('focus', () => {
      if (!hoverMq.matches || button.matches(':hover')) return;
      const rect = button.getBoundingClientRect();
      showPreview(file);
      aimPreview(rect.right - preview.offsetWidth - 80, rect.top + rect.height / 2, true);
    });
    button.addEventListener('blur', () => { if (!siteList.matches(':hover')) hidePreview(); });
    li.append(button, drop);
    if (!reduceMotion) {
      li.style.setProperty('--i', i);
      li.classList.add('enter');
    }
    siteList.append(li);
  });
  renderPager();
}

// 쪽 번호: ← 이전 · 1 2 3 4 · 다음 →
function renderPager() {
  const pages = Math.ceil(sortedPhotos.length / PAGE_SIZE);
  pager.hidden = view !== 'list' || pages < 2;
  pager.replaceChildren();
  if (pages < 2) return;
  const go = (n) => {
    listPage = n;
    hidePreview();
    buildList();
    const top = siteList.getBoundingClientRect().top;
    if (top < 150) window.scrollTo({ top: window.scrollY + top - 170, behavior: reduceMotion ? 'auto' : 'smooth' });
  };
  const arrowBtn = (label, text, n, off) => {
    const b = el('button', 'pg-btn pg-arrow', text);
    b.type = 'button';
    b.setAttribute('aria-label', label);
    b.disabled = off;
    b.addEventListener('click', () => go(n));
    return b;
  };
  pager.append(arrowBtn('이전 쪽', '← 이전', listPage - 1, listPage === 0));
  for (let n = 0; n < pages; n += 1) {
    const b = el('button', 'pg-btn', String(n + 1));
    b.type = 'button';
    b.setAttribute('aria-label', `${n + 1}쪽`);
    if (n === listPage) b.setAttribute('aria-current', 'page');
    b.addEventListener('click', () => go(n));
    pager.append(b);
  }
  pager.append(arrowBtn('다음 쪽', '다음 →', listPage + 1, listPage === pages - 1));
  const from = listPage * PAGE_SIZE;
  pager.append(el('span', 'pg-range', `${from + 1}–${Math.min(from + PAGE_SIZE, sortedPhotos.length)} / ${sortedPhotos.length}`));
}
siteList.addEventListener('mousemove', (event) => {
  if (preview.classList.contains('show')) aimPreview(event.clientX, event.clientY, false);
});
siteList.addEventListener('mouseleave', hidePreview);
window.addEventListener('scroll', () => { if (!siteList.matches(':hover')) hidePreview(); }, { passive: true });

/* 보는 방식 바꾸기 */
function setView(next) {
  const views = availableViews();
  view = views.includes(next) ? next : views[0];
  $$('.view-btn').forEach((b) => {
    b.hidden = !views.includes(b.dataset.view);
    b.setAttribute('aria-pressed', String(b.dataset.view === view));
  });
  stage.hidden = view !== 'ring';
  siteList.hidden = view !== 'list';
  renderPager();
  $('#photo-grid').hidden = view !== 'grid';
  hidePreview();
  if (view === 'ring') {
    layoutRing();
    paintCenter();
    startRing();
  } else {
    stopRing();
  }
}
$$('.view-btn').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));
narrowMq.addEventListener('change', () => setView(view));
window.addEventListener('resize', () => { if (view === 'ring') layoutRing(); });

function renderPhotos() {
  shownPhotos = PHOTOS.filter(([part, name]) => matchPart(part) && matchMethod(name));
  sortedPhotos = PART_ORDER.flatMap((part) => shownPhotos.filter((p) => p[0] === part));
  listPage = 0;
  renderGrid();
  buildRing();
  buildList();
}

// 크게 보기
const viewer = $('#photo-view');
let viewList = [];
let viewIndex = 0;
function showPhoto() {
  const [part, method, place, file] = viewList[viewIndex];
  const img = $('#pv-img');
  img.src = PHOTO_ROOT + file;
  img.alt = `${place} ${method} 시공 사진`;
  img.classList.remove('swap');
  void img.offsetWidth;
  if (!reduceMotion) img.classList.add('swap');
  $('#pv-title').textContent = `${PART_NAMES[part]} · ${method} · ${place}`;
  $('#pv-count').textContent = `${viewIndex + 1} / ${viewList.length}`;
}
function openPhoto(index, list) {
  viewList = list;
  viewIndex = index;
  showPhoto();
  hidePreview();
  viewer.showModal();
  viewer.focus({ preventScroll: true });
}
const step = (delta) => {
  viewIndex = (viewIndex + delta + viewList.length) % viewList.length;
  showPhoto();
};
$('#pv-prev').addEventListener('click', () => step(-1));
$('#pv-next').addEventListener('click', () => step(1));
$('[data-pv-close]').addEventListener('click', () => viewer.close());
viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') step(-1);
  if (event.key === 'ArrowRight') step(1);
});

/* ---------- 현장 영상 ---------- */
function renderVideos() {
  const box = $('#video-groups');
  box.replaceChildren();
  VIDEO_GROUPS.filter(([part, , name]) => matchPart(part) && matchMethod(name)).forEach(([part, name, method, videos], index) => {
    const group = el('div', 'v-group');
    const head = el('div', 'v-group-head');
    head.append(el('b', '', PART_NAMES[part]), el('h3', '', name), el('span', '', `${method} · 영상 ${videos.length}개`));
    const list = el('ul', 'v-list');
    videos.forEach(([id, title]) => {
      const li = el('li');
      const a = el('a');
      a.href = `https://www.youtube.com/watch?v=${id}`;
      a.target = '_blank';
      a.rel = 'noopener';
      const thumb = el('span', 'v-thumb');
      const img = el('img');
      img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
      img.alt = '';
      img.loading = 'lazy';
      img.width = 480;
      img.height = 360;
      const play = el('span', 'play');
      play.setAttribute('aria-hidden', 'true');
      thumb.append(img, play);
      a.append(thumb, el('span', 'v-title', title), el('span', 'sr-only', ' (새 창)'));
      li.append(a);
      list.append(li);
    });
    group.append(head, list);
    if (!reduceMotion) {
      group.style.animationDelay = `${index * 0.05}s`;
      group.classList.add('enter');
    }
    box.append(group);
  });
}

/* ---------- 부위 고르기 ---------- */
const segBar = $('.cs-filter .seg-bar');
function moveSegBar() {
  const active = $('.cs-filter .seg-btn[aria-pressed="true"]');
  segBar.style.width = `${active.offsetWidth}px`;
  segBar.style.transform = `translateX(${active.offsetLeft}px)`;
}

function updateCount() {
  const videoCount = VIDEO_GROUPS.filter(([part, , name]) => matchPart(part) && matchMethod(name))
    .reduce((sum, group) => sum + group[3].length, 0);
  const count = $('#cs-count');
  count.replaceChildren(
    document.createTextNode('사진 '), el('b', '', String(shownPhotos.length)),
    document.createTextNode('장 · 영상 '), el('b', '', String(videoCount)), document.createTextNode('개')
  );
}

function applyFilter(next) {
  filter = next;
  // 고른 부위에 그 공법 현장이 없으면 공법 거르기를 푼다 (예: 루프가드 + 바닥).
  if (method && !PHOTOS.some(([part, name]) => matchPart(part) && name === method)) setMethod(null);
  $$('.cs-filter .seg-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === next)));
  moveSegBar();
  renderPhotos();
  renderVideos();
  updateCount();
}

$$('.cs-filter .seg-btn').forEach((button) => {
  button.addEventListener('click', () => {
    applyFilter(button.dataset.filter);
    // 아래쪽에서 바꾸면 목록이 짧아져 빈 곳에 남으므로 사진 첫머리로 올려 준다.
    const photos = $('#photos-sec');
    if (window.scrollY > photos.offsetTop) photos.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });
});

// 공법 거르기 표시: 「루프가드 ✕」를 누르면 풀린다.
const methodChip = $('#cs-method');
function setMethod(name) {
  method = name;
  methodChip.hidden = !name;
  if (name) {
    $('#cs-method-name').textContent = name;
    methodChip.setAttribute('aria-label', `${name} 거르기 풀기`);
  }
}
methodChip.addEventListener('click', () => {
  setMethod(null);
  const url = new URL(window.location.href);
  url.searchParams.delete('method');
  history.replaceState(null, '', url);
  applyFilter(filter);
});

// 「cases.html?part=wall」이나 「?method=roofguard」로 들어오면 그것부터 보여 준다.
const params = new URLSearchParams(window.location.search);
const linkedPart = params.get('part');
setMethod(METHOD_KEYS[params.get('method')] || null);
applyFilter(linkedPart in PART_NAMES ? linkedPart : 'all');
setView(view);
window.addEventListener('resize', moveSegBar);
document.fonts?.ready.then(moveSegBar);
