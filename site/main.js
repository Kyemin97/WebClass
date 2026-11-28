// 스크립트가 켜졌을 때만 「나타나기」 효과를 쓴다. 꺼져 있으면 모든 내용이 그대로 보인다.
document.documentElement.classList.replace('no-js', 'anim');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

// 상담 항목: 대상 이름은 여기 한 곳에서만 정한다.
const CATEGORIES = {
  roof: '지붕 · 루프가드',
  wall: '외벽 · 월터가드',
  parking: '주차장 바닥 · 펜터가드',
  road: '도로·보행로 · 로드가드',
  polyurea: '급한 공사 · 폴리우레아',
  aireka: '외벽 진단 · 에어레카',
  unknown: '잘 모르겠어요',
  partner: '협약 문의'
};

const PART_NAMES = { roof: '지붕', wall: '외벽', floor: '바닥' };

// 옥상남TV: 자동 목록이 아니라 부위별로 직접 고른 영상 [유튜브 번호, 분류, 제목]
const VIDEOS = {
  roof: [
    ['A-2iZnkZ9Fo', '루프가드 · 슬라브 옥상', '고질적인 누수에 루프가드를 해야 하는 이유'],
    ['7xTBTR9cNz8', '루프가드 · 슁글 지붕', '부산 용호동 LG메트로시티 아파트 시공 전후'],
    ['D3QtLHcFpRU', '루프가드 · 금속기와', '금속기와 박공지붕 시공 과정 공개'],
    ['wRLu0gqleZE', '폴리우레아 · 옥상', '인천환경공단 폴리우레아 옥상방수']
  ],
  wall: [
    ['VmghBW3ZedI', '월터가드 · ALC블록', '아파트 ALC블록 외벽 보수 방법'],
    ['p4hQ7C6Scuk', '월터가드 · 드라이비트', '골치 아픈 드라이비트 외벽 방수공사'],
    ['rB2B1vz7nBY', '월터가드 · 타일', '타일 방수 깔끔하게 처리하는 방법']
  ],
  floor: [
    ['lHHShmBjngA', '펜터가드 · 지하주차장', '도대체 무엇에 쓰는 물건인고?'],
    ['4mUDoZ0Jqx4', '펜터가드 · 주차장 바닥', '3무(無) 1통(通) 주차장 바닥공사'],
    ['FCAdFuHo1nE', '로드가드 · 도막형바닥재', '도막형바닥재(스텐실) 시공 영상'],
    ['sOnqqD5pO6A', '폴리우레아 · 주차장', '에폭시와 폴리우레아는 다릅니다']
  ]
};

// 공정 사진(펜테크 공법 페이지)과 설명: [사진 번호, 단계, 설명]
const IMAGE_ROOT = 'https://pentech.kr/images/technology/';
const PROCESSES = {
  roofguard: {
    title: '루프가드 공정 (슁글 지붕)',
    folder: 'list_01',
    steps: [
      ['01', '1차 공정', '바탕칠(하도)'],
      ['02', '2차 공정', '모서리 등 약한 곳 덧대기(띠 작업)'],
      ['03', '3~4차 공정', '시트를 붙이고 방수제를 충분히 적시기(함침)'],
      ['04', '5차 공정', '가운데칠(중도) 첫 번째'],
      ['05', '6차 공정', '가운데칠(중도) 두 번째'],
      ['06', '7차 공정', '햇빛 열을 반사하는 마감칠(차열 상도)']
    ]
  },
  wallguard: {
    title: '월터가드 공정 (아파트 외벽)',
    folder: 'list_02',
    steps: [
      ['08', '1차 공정', '틈 메우기(백업제·외부용 퍼티)'],
      ['09', '2차 공정', '바탕칠(하도)'],
      ['10', '3차 공정', '가운데칠(중도) 첫 번째'],
      ['11', '4차 공정', '시트를 붙이고 충분히 적시기(함침)'],
      ['12', '5차 공정', '가운데칠(중도) 두 번째'],
      ['13', '6차 공정', '마감칠(상도)']
    ]
  },
  penterguard: {
    title: '펜터가드 공정 (지하주차장)',
    folder: 'list_03',
    steps: [
      ['01', '1차 공정', '바닥의 균열 보수'],
      ['02', '2차 공정', '바탕칠(하도)'],
      ['03', '3차 공정', '가운데칠·마감칠(중·상도)'],
      ['04', '완료', '지하주차장 시공 완료']
    ]
  },
  roadguard: {
    title: '로드가드 공정 (콘크리트 길)',
    folder: 'list_04',
    steps: [
      ['06', '준비', '작업 전 바탕 정리'],
      ['07', '1차 공정', '바탕칠(하도)'],
      ['08', '2차 공정', '미끄럼방지 포장재(MMA) 바르기'],
      ['09', '완료', '콘크리트면 시공 완료']
    ]
  },
  polyurea: {
    title: '폴리우레아 공정 (지붕)',
    folder: 'list_05',
    steps: [
      ['01', '1차 공정', '바닥의 균열 보수'],
      ['02', '2차 공정', '바탕칠(하도)'],
      ['03', '3차 공정', '바탕 조정'],
      ['04', '4차 공정', '폴리우레아 가운데칠(중도)'],
      ['05', '5차 공정', '햇빛 열을 반사하는 마감칠(차열 상도)'],
      ['06', '완료', '지붕 시공 완료']
    ]
  }
};

/* ---------- 머리글 그림자 ---------- */
const header = $('#header');
const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

/* ---------- 스크롤하면 나타나기 ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    revealObserver.unobserve(entry.target);
  });
}, { rootMargin: '0px 0px 5% 0px' });
$$('.reveal, [data-inview]').forEach((el) => revealObserver.observe(el));

/* ---------- 첫 화면 사진: 9초마다 천천히 바꾸기 (화면에 보일 때만) ---------- */
const slides = $$('.intro-media .slide');
let slideIndex = 0;
let introVisible = true;
new IntersectionObserver(([entry]) => { introVisible = entry.isIntersecting; }).observe($('.intro'));
if (!reduceMotion && slides.length > 1) {
  setInterval(() => {
    if (!introVisible || document.hidden) return;
    slides[slideIndex].classList.remove('on');
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add('on');
  }, 9000);
}

/* ---------- 큰 사진은 화면에 닿기 전에 미리 풀어 둔다 (스크롤 중 멈칫함 줄이기) ---------- */
const decodeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('img').forEach((img) => {
      img.loading = 'eager';
      img.decode?.().catch(() => {});
    });
    decodeObserver.unobserve(entry.target);
  });
}, { rootMargin: '900px 0px' });
$$('main > section, .ticker').forEach((section) => decodeObserver.observe(section));

/* ---------- 숫자가 0부터 올라가기 ---------- */
function countUp(numEl) {
  const target = Number(numEl.dataset.num);
  const out = numEl.querySelector('span');
  if (!out || reduceMotion) return;
  const start = performance.now();
  const tick = (now) => {
    const progress = Math.min((now - start) / 1200, 1);
    out.textContent = String(Math.round(target * (1 - (1 - progress) ** 3)));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const numObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    countUp(entry.target);
    numObserver.unobserve(entry.target);
  });
}, { threshold: 0.6 });
$$('[data-num]').forEach((el) => numObserver.observe(el));

/* ---------- 시험성적 막대: 측정값과 품질기준 위치 ---------- */
$$('.test').forEach((test) => {
  const value = Number(test.dataset.value);
  const base = Number(test.dataset.base);
  const max = Math.max(value, base) * 1.1;
  test.style.setProperty('--value', `${(value / max) * 100}%`);
  test.style.setProperty('--base', `${(base / max) * 100}%`);
});

/* ---------- 부위 선택 ---------- */
const segBar = $('.seg-bar');
function moveSegBar() {
  const active = $('.seg-btn[aria-pressed="true"]');
  segBar.style.width = `${active.offsetWidth}px`;
  segBar.style.transform = `translateX(${active.offsetLeft}px)`;
}

function playEnter(items) {
  items.forEach((item, index) => {
    item.classList.remove('enter');
    item.style.setProperty('--i', index);
    void item.offsetWidth;
    item.classList.add('enter');
  });
}

// 옥상남TV: 첫 영상은 크게, 나머지는 목록. 목록에 마우스를 올리면 큰 화면이 바뀐다.
const feature = $('#tv-feature');
function showFeature([id, tag, title]) {
  feature.href = `https://www.youtube.com/watch?v=${id}`;
  $('#tv-feature-img').src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  $('#tv-feature-tag').textContent = tag;
  $('#tv-feature-title').textContent = title;
  const thumb = feature.querySelector('.tv-thumb');
  thumb.classList.remove('swap');
  void thumb.offsetWidth;
  thumb.classList.add('swap');
}

function renderVideos(part) {
  const list = VIDEOS[part];
  $('#tv-part').textContent = PART_NAMES[part];
  $('#tv-cases-part').textContent = PART_NAMES[part];
  $('#tv-cases').href = `cases.html?part=${part}`;
  showFeature(list[0]);
  const ol = $('#tv-list');
  ol.replaceChildren();
  list.forEach((video) => {
    const [id, tag, title] = video;
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `https://www.youtube.com/watch?v=${id}`;
    a.target = '_blank';
    a.rel = 'noopener';
    const text = document.createElement('span');
    const tagEl = document.createElement('span');
    tagEl.className = 't-tag';
    tagEl.textContent = tag;
    const titleEl = document.createElement('span');
    titleEl.className = 't-title';
    titleEl.textContent = title;
    // 「새 창」은 화면에는 보이지 않고 화면 읽기 프로그램에만 읽힌다.
    const newTab = document.createElement('span');
    newTab.className = 'sr-only';
    newTab.textContent = ' (새 창)';
    text.append(tagEl, titleEl, newTab);
    a.append(text);
    a.addEventListener('mouseenter', () => showFeature(video));
    a.addEventListener('focus', () => showFeature(video));
    li.append(a);
    ol.append(li);
  });
}

function selectPart(part) {
  $$('[data-part]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.part === part));
  });
  $$('.tile[data-parts]').forEach((tile) => {
    tile.hidden = !tile.dataset.parts.split(' ').includes(part);
  });
  closeViewer();
  moveSegBar();
  renderVideos(part);
  const shown = $$('.tile[data-parts]:not([hidden])');
  if (!reduceMotion) playEnter(shown);
  shown.forEach((tile) => tile.querySelectorAll('[data-num]').forEach(countUp));
}

$$('[data-part]').forEach((button) => {
  button.addEventListener('click', () => {
    selectPart(button.dataset.part);
    // 사진 위 버튼은 결과가 보이는 곳으로 데려간다.
    if (button.hasAttribute('data-jump')) $('#solutions').scrollIntoView();
  });
});

renderVideos('roof');
moveSegBar();
window.addEventListener('resize', moveSegBar);
document.fonts?.ready.then(moveSegBar);

/* ---------- 공정 넘겨보기 ---------- */
const viewer = $('#viewer');
const viewerImage = $('#viewer-image');
let process = null;
let stepIndex = 0;
let viewerOpener = null;

function renderStep() {
  const [number, stage, caption] = process.steps[stepIndex];
  viewerImage.src = `${IMAGE_ROOT}${process.folder}/step_${number}.webp`;
  viewerImage.alt = `${process.title} ${stage}: ${caption}`;
  viewerImage.classList.remove('swap');
  void viewerImage.offsetWidth;
  viewerImage.classList.add('swap');
  $('#viewer-stage').textContent = `${stepIndex + 1} / ${process.steps.length} · ${stage}`;
  $('#viewer-caption').textContent = caption;
  $$('#viewer-dots li').forEach((dot, index) => dot.classList.toggle('done', index <= stepIndex));
  $('#viewer-prev').disabled = stepIndex === 0;
  $('#viewer-next').disabled = stepIndex === process.steps.length - 1;
}

function openViewer(key, opener) {
  closeViewer();
  process = PROCESSES[key];
  stepIndex = 0;
  viewerOpener = opener;
  opener.setAttribute('aria-expanded', 'true');
  $('#viewer-title').textContent = process.title;
  $('#viewer-dots').replaceChildren(...process.steps.map(() => document.createElement('li')));
  // 보이는 타일들 바로 뒤에 넓게 펼친다.
  const shown = $$('.tile[data-parts]:not([hidden])');
  shown[shown.length - 1].after(viewer);
  renderStep();
  viewer.hidden = false;
  viewer.scrollIntoView({ block: 'nearest' });
  $('#viewer-title').focus({ preventScroll: true });
}

function closeViewer() {
  viewer.hidden = true;
  if (viewerOpener) viewerOpener.setAttribute('aria-expanded', 'false');
  viewerOpener = null;
}

$$('[data-steps]').forEach((button) => {
  button.addEventListener('click', () => openViewer(button.dataset.steps, button));
});

$('#viewer-close').addEventListener('click', () => {
  const opener = viewerOpener;
  closeViewer();
  if (opener) opener.focus();
});

$('#viewer-prev').addEventListener('click', () => {
  stepIndex -= 1;
  renderStep();
  if ($('#viewer-prev').disabled) $('#viewer-next').focus();
});
$('#viewer-next').addEventListener('click', () => {
  stepIndex += 1;
  renderStep();
  if ($('#viewer-next').disabled) $('#viewer-prev').focus();
});

/* ---------- 외벽 진단: 읽고 있는 단계에 맞춰 왼쪽 사진이 바뀐다 ---------- */
const steps = $$('.step');
const mediaStack = $('.media-stack');
let activeStep = null;
// 화면 가운데를 지난 마지막 단계를 켠다. 아직 아무 단계도 지나지 않았으면 1단계.
function updateSteps() {
  const middle = window.innerHeight / 2;
  const passed = steps.filter((step) => step.getBoundingClientRect().top < middle);
  const current = passed[passed.length - 1] || steps[0];
  if (current === activeStep) return;
  activeStep = current;
  steps.forEach((step) => step.classList.toggle('on', step === current));
  const media = current.dataset.media;
  $$('.media-stack .m').forEach((img) => img.classList.toggle('on', img.classList.contains(`m${media}`)));
  // 스캔 선은 드론이 촬영하는 1단계 사진에서만 보인다.
  mediaStack.classList.toggle('drone', media === '1');
}
let stepTicking = false;
window.addEventListener('scroll', () => {
  if (stepTicking) return;
  stepTicking = true;
  requestAnimationFrame(() => { updateSteps(); stepTicking = false; });
}, { passive: true });
updateSteps();

// 스캔 선이 사진 높이만큼 움직이도록 높이를 알려 준다.
const setScanHeight = () => mediaStack.style.setProperty('--scan-h', `${mediaStack.offsetHeight - 2}px`);
setScanHeight();
window.addEventListener('resize', setScanHeight);

/* ---------- 특허·인증 흐르는 띠: 끊기지 않게 한 벌 더 붙인다 ---------- */
if (!reduceMotion) {
  const track = $('#certs');
  [...track.children].forEach((item) => {
    const copy = item.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.append(copy);
  });
}

/* ---------- 상담 팝업 ---------- */
const dialog = $('#consult');
const form = $('#consult-form');
const fields = form.elements;

// 쓰던 내용은 이 화면에만 두고 저장하지 않는다. 상담 내용은 항목별로 따로 둔다.
const messages = {};
let fixedKey = '';

Object.entries(CATEGORIES).forEach(([key, label]) => {
  fields.category.add(new Option(label, key));
});

const messageKey = () => fixedKey || 'general';

function updateCount() {
  $('#message-count').textContent = `${fields.message.value.length} / 500자`;
}

function setError(name, text) {
  $(`#${name}-error`).textContent = text;
  fields[name].setAttribute('aria-invalid', String(text !== ''));
}

function clearErrors() {
  ['category', 'name', 'phone', 'message', 'agree'].forEach((name) => setError(name, ''));
}

// 「상담만 / 견적도」 선택은 협약 문의일 때는 보이지 않는다.
const currentKey = () => fixedKey || fields.category.value;
function updateKind() {
  $('#kind-field').hidden = currentKey() === 'partner';
  $('#kind-hint').hidden = fields.kind.value !== '견적';
}
form.addEventListener('change', (event) => {
  if (event.target.name === 'category' || event.target.name === 'kind') updateKind();
});

function openConsult(key) {
  fixedKey = key in CATEGORIES ? key : '';
  $('#fixed-field').hidden = fixedKey === '';
  $('#select-field').hidden = fixedKey !== '';
  $('#fixed-name').textContent = fixedKey ? CATEGORIES[fixedKey] : '';
  updateKind();
  fields.message.value = messages[messageKey()] || '';
  updateCount();
  clearErrors();
  form.hidden = false;
  $('#consult-done').hidden = true;
  dialog.showModal();
  dialog.focus({ preventScroll: true });
  dialog.scrollTop = 0;
}

$$('[data-consult]').forEach((button) => {
  button.addEventListener('click', () => openConsult(button.dataset.consult));
});

$$('[data-close]').forEach((button) => {
  button.addEventListener('click', () => dialog.close());
});

fields.message.addEventListener('input', () => {
  messages[messageKey()] = fields.message.value;
  updateCount();
});

['input', 'change'].forEach((type) => {
  form.addEventListener(type, (event) => {
    const { name } = event.target;
    if (name && $(`#${name}-error`)) setError(name, '');
  });
});

function validate() {
  const digits = fields.phone.value.replace(/[\s-]/g, '');
  const checks = [
    ['category', fixedKey || fields.category.value ? '' : '상담 항목을 골라 주세요.'],
    ['name', fields.name.value.trim() ? '' : '이름을 입력해 주세요.'],
    ['phone', !digits ? '연락처를 입력해 주세요.'
      : /^\d{9,11}$/.test(digits) ? '' : '연락처는 숫자 9~11자리로 입력해 주세요.'],
    ['message', fields.message.value.trim() ? '' : '상담 내용을 입력해 주세요.'],
    ['agree', fields.agree.checked ? '' : '개인정보 수집에 동의해 주세요.']
  ];
  checks.forEach(([name, text]) => setError(name, text));
  const failed = checks.find(([, text]) => text);
  return failed ? failed[0] : '';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const firstInvalid = validate();
  if (firstInvalid) {
    fields[firstInvalid].focus();
    return;
  }
  $('#done-category').textContent = CATEGORIES[currentKey()];
  const isPartner = currentKey() === 'partner';
  $('#done-kind-row').hidden = isPartner;
  $('#done-kind').textContent = fields.kind.value === '견적' ? '상담과 견적' : '상담';
  delete messages[messageKey()];
  fields.message.value = '';
  fields.agree.checked = false;
  if (!fixedKey) fields.category.value = '';
  form.hidden = true;
  $('#consult-done').hidden = false;
  dialog.scrollTop = 0;
  $('#done-title').focus();
});

/* ---------- 첫 화면 아래 막대: 사진 번호·설명·진행 막대, 부위 바로가기 ---------- */
const SLIDE_CAPTIONS = ['방수 도장', '아파트 외벽', '단지 전체'];
function showSlideInfo(index) {
  $('#slide-no').textContent = String(index + 1).padStart(2, '0');
  $('#slide-cap').textContent = SLIDE_CAPTIONS[index];
  const bar = $('#slide-progress');
  bar.classList.remove('run');
  void bar.offsetWidth;
  if (!reduceMotion) bar.classList.add('run');
}
showSlideInfo(0);
new MutationObserver(() => {
  showSlideInfo(slides.findIndex((slide) => slide.classList.contains('on')));
}).observe($('.intro-media'), { subtree: true, attributes: true, attributeFilter: ['class'] });

$$('[data-go]').forEach((link) => {
  link.addEventListener('click', () => selectPart(link.dataset.go));
});

/* ---------- 펜테크 이야기 ---------- */
const story = $('#story');

// 떠다니는 네모 블록 (색: 로고 남색, 주황, 하늘색, 흰색)
const BLOCK_COLORS = ['#2b32a8', '#ff6a2b', '#7dd3fc', '#ffffff', '#2b32a8'];
const blockBox = $('#story-blocks');
for (let i = 0; i < 26; i += 1) {
  const block = document.createElement('i');
  block.style.setProperty('--l', `${Math.round(Math.random() * 96)}%`);
  block.style.setProperty('--t', `${Math.round(Math.random() * 94)}%`);
  block.style.setProperty('--s', `${[10, 14, 18, 24][i % 4]}px`);
  block.style.setProperty('--c', BLOCK_COLORS[i % BLOCK_COLORS.length]);
  block.style.setProperty('--o', i % 5 === 3 ? '0.25' : '0.55');
  block.style.setProperty('--d', `${0.5 + (i % 13) * 0.06}s`);
  block.style.setProperty('--f', `${4 + (i % 5)}s`);
  block.style.setProperty('--m', `${(i % 2 ? -1 : 1) * (12 + (i % 4) * 8)}px`);
  blockBox.append(block);
}

// 들어온 장은 차례로 나타나게 한다.
const chapters = $$('.chapter');
const chapterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  });
}, { root: story, threshold: 0.12 });
chapters.forEach((chapter) => chapterObserver.observe(chapter));

// 읽고 있는 장을 목차에 표시한다. 휴대폰처럼 장이 화면보다 길어도 맞게,
// 스크롤 위치로 「머리가 화면 60% 높이를 지난 마지막 장」을 고른다 (늦게 바뀌지 않게).
const storyLinks = $$('#story-nav a');
let currentChapter = '';
function markChapter() {
  const index = $('.story-index');
  // 휴대폰에서는 목차가 위에 붙어 있으니 그 아래부터 잰다.
  const top = index.offsetWidth >= story.clientWidth - 1 ? index.getBoundingClientRect().bottom : 0;
  const line = top + (story.clientHeight - top) * 0.6;
  let active = chapters[0];
  chapters.forEach((chapter) => {
    if (chapter.getBoundingClientRect().top <= line) active = chapter;
  });
  if (story.scrollTop + story.clientHeight >= story.scrollHeight - 4) active = chapters[chapters.length - 1];
  if (active.id === currentChapter) return;
  currentChapter = active.id;
  storyLinks.forEach((link) => {
    const on = link.getAttribute('href') === `#${currentChapter}`;
    link.setAttribute('aria-current', String(on));
    // 휴대폰의 가로 목차는 지금 장이 보이게 옆으로 민다.
    const list = link.closest('ol');
    if (on && list.scrollWidth > list.clientWidth) {
      const left = list.scrollLeft + link.getBoundingClientRect().left - list.getBoundingClientRect().left - 16;
      list.scrollTo({ left, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  });
}
let markFrame = 0;
story.addEventListener('scroll', () => {
  cancelAnimationFrame(markFrame);
  markFrame = requestAnimationFrame(markChapter);
}, { passive: true });

$$('#story-nav a').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    $(link.getAttribute('href')).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });
});

function openStory(opener) {
  // 누른 버튼 자리에서 원이 커지며 화면이 뒤집힌다.
  const rect = opener.getBoundingClientRect();
  story.style.setProperty('--x', `${rect.left + rect.width / 2}px`);
  story.style.setProperty('--y', `${rect.top + rect.height / 2}px`);
  story.classList.remove('closing');
  story.showModal();
  // 첫 링크에 초점 테두리가 남지 않게 창 자체에 초점을 둔다.
  story.focus({ preventScroll: true });
  story.scrollTop = 0;
  currentChapter = '';
  markChapter();
}

function closeStory() {
  if (!story.open || story.classList.contains('closing')) return;
  if (reduceMotion) {
    story.close();
    return;
  }
  story.classList.add('closing');
  // 안쪽 블록의 움직임 끝 신호는 무시하고, 화면 전체가 닫히는 움직임이 끝났을 때만 닫는다.
  const onEnd = (event) => {
    if (event.target !== story) return;
    story.removeEventListener('animationend', onEnd);
    story.classList.remove('closing');
    story.close();
  };
  story.addEventListener('animationend', onEnd);
}

$$('[data-story]').forEach((button) => button.addEventListener('click', () => openStory(button)));
$$('[data-story-close]').forEach((button) => button.addEventListener('click', closeStory));
story.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeStory();
});
