// 상담 쪽 전용 스크립트
document.documentElement.classList.replace('no-js', 'anim');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

// 상담 항목: 메인 쪽 팝업과 같은 목록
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

// 찾은 공법의 시공 현장 (펜테크 공법 페이지 「적용 사례」 사진)
const CASE_ROOT = 'https://pentech.kr/images/technology/';
const CASES = {
  '루프가드': ['roofguard', [['list_01/example_11.webp', '부산 LG메트로시티'], ['list_01/example_09.webp', '삼척 교동 코아루타워 아파트'], ['list_01/example_10.webp', '고양 옥빛마을 일신 13단지 아파트']]],
  '월터가드': ['wallguard', [['list_02/example_01.webp', 'DMC한양아파트'], ['list_02/example_03.webp', '포항 삼도아파트'], ['list_02/example_05.webp', '서초 래미안아파트']]],
  '펜터가드': ['penterguard', [['list_03/example_01.webp', '아파트 지하주차장'], ['list_03/example_03.webp', '쇼핑몰 주차장'], ['list_03/example_04.webp', '물류센터 주차구역']]],
  '로드가드': ['roadguard', [['list_04/example_01.webp', '횡단보도·어린이 보호구역'], ['list_04/example_02.webp', '경사 보행로'], ['list_04/example_03.webp', '학교 주변 보도']]],
  '폴리우레아': ['polyurea', [['list_05/example_05.webp', '인천환경관리공단 옥상방수'], ['list_05/example_01.webp', '광주시민체육관 야외 수영장'], ['list_05/example_03.webp', '호원고등학교 지하주차장']]]
};

function showCases(name) {
  const box = $('#r-cases');
  const found = CASES[name];
  box.hidden = !found;
  if (!found) return;
  const [key, photos] = found;
  const link = `cases.html?method=${key}`;
  $('#r-cases-more').href = link;
  $('#r-case-list').replaceChildren(...photos.map(([file, place], index) => {
    const li = document.createElement('li');
    li.style.setProperty('--i', index);
    const a = document.createElement('a');
    a.href = link;
    const img = document.createElement('img');
    img.src = CASE_ROOT + file;
    img.alt = '';
    img.width = 378;
    img.height = 272;
    img.loading = 'lazy';
    const cap = document.createElement('span');
    cap.textContent = place;
    a.append(img, cap);
    li.append(a);
    return li;
  }));
}

// 증상 목록: [증상, 설명, 추천 결과]
const SYMPTOMS = {
  roof: {
    q: '지붕·옥상에 어떤 문제가 있나요?',
    list: [
      ['비가 샙니다', '천장에 물자국이 생기거나 물이 떨어져요', 'roofguard'],
      ['방수층이 들뜨거나 갈라졌어요', '옥상 바닥이 부풀거나 금이 가 있어요', 'roofguard'],
      ['여름에 꼭대기 층이 너무 덥습니다', '햇빛을 받아 지붕이 뜨거워요', 'roofguardHeat'],
      ['급하게 보수하고 빨리 써야 해요', '공사 기간을 줄여야 해요', 'polyureaRoof']
    ]
  },
  wall: {
    q: '외벽에 어떤 문제가 있나요?',
    list: [
      ['외벽에 금이 갔어요', '가는 실금부터 큰 균열까지', 'wallguard'],
      ['외벽으로 물이 스며듭니다', '창가나 벽에 물자국·곰팡이가 생겨요', 'wallguard'],
      ['마감재가 들뜨거나 떨어집니다', 'ALC·타일·드라이비트 외벽', 'wallguard'],
      ['높은 외벽이라 어디가 문제인지 모르겠어요', '고층 아파트 외벽', 'aireka']
    ]
  },
  parking: {
    q: '주차장·실내 바닥에 어떤 문제가 있나요?',
    list: [
      ['바닥이 닳고 먼지가 납니다', '콘크리트 바닥이 갈려 나와요', 'penterguard'],
      ['타이어 소리가 크고 미끄럽습니다', '회전하거나 멈출 때 미끄러워요', 'penterguard'],
      ['공사 냄새 민원이 걱정됩니다', '입주민 공간·상가가 가까워요', 'penterguard'],
      ['공사 기간을 최대한 줄여야 해요', '오래 막아 둘 수 없어요', 'polyureaFloor']
    ]
  },
  road: {
    q: '도로·보행로에 어떤 문제가 있나요?',
    list: [
      ['비 오는 날 미끄럽습니다', '경사로·보행로·교차로', 'roadguard'],
      ['눈에 띄는 안전 표시가 필요해요', '어린이·노인 보호구역, 글자·무늬 표시', 'roadguardSign']
    ]
  }
};

// 추천 결과 (내용은 펜테크 공법 페이지·자주 묻는 질문 기준)
const RESULTS = {
  roofguard: {
    name: '루프가드', cat: 'roof',
    why: '시트를 깔고 방수제를 충분히 적셔, 지붕 전체를 하나의 방수층으로 덮습니다. 기존 방수층이 안정적이면 걷어내지 않고 덧씌울 수 있습니다.',
    facts: ['7단계 공정', '햇빛 열 반사 마감', '슬라브·슁글·기와·칼라강판'],
    side: ['폴리우레아', '공사를 급하게 끝내야 한다면 20~30초 만에 굳는 폴리우레아도 있습니다.']
  },
  roofguardHeat: {
    name: '루프가드', cat: 'roof',
    why: '마지막 칠이 햇빛 열을 반사하는 마감(차열)입니다. 시험에서 마감한 지붕과 안 한 지붕의 표면 온도가 15℃ 차이 났습니다.',
    facts: ['표면 온도 15℃ 차 (시험)', '여름철 냉방비 절감', '방수와 함께'],
    side: null
  },
  polyureaRoof: {
    name: '폴리우레아', cat: 'polyurea',
    why: '뿌리면 20~30초 만에 굳어 이음새 없는 방수막이 됩니다. 급하게 보수해야 하는 현장에 맞습니다.',
    facts: ['20~30초 경화', '이음새 없는 방수막', '지붕·수조·바닥'],
    side: ['루프가드', '일반적인 지붕 누수라면 루프가드도 함께 비교해 보세요.']
  },
  polyureaFloor: {
    name: '폴리우레아', cat: 'polyurea',
    why: '뿌리면 20~30초 만에 굳어 통행을 빨리 다시 열 수 있습니다. 차량 하중이 반복되는 바닥에도 씁니다.',
    facts: ['20~30초 경화', '빠른 통행 재개', '주차장·바닥·계단'],
    side: ['펜터가드', '냄새가 적고 약 하루 뒤 차가 다니는 주차장 바닥재입니다.']
  },
  wallguard: {
    name: '월터가드', cat: 'wall',
    why: '틈을 메우고 시트로 보강한 뒤 방수 페인트로 마감합니다. 겉만 칠하는 도장과 달리 균열 안쪽까지 보강합니다.',
    facts: ['재도장 주기 8~10년', 'ALC·적벽돌·타일·드라이비트', '건물 상태에 맞춘 공정'],
    side: ['에어레카', '높은 외벽은 드론과 AI로 균열 위치부터 찾아 보수 범위를 정할 수 있습니다.']
  },
  aireka: {
    name: '에어레카', cat: 'aireka',
    why: '드론으로 외벽을 찍고 AI가 균열의 위치·폭·길이·면적을 찾아 기록합니다. 공사 전·보수 후·준공 후를 같은 기준으로 비교합니다.',
    facts: ['드론 촬영', 'AI 균열 분석', '공사 전 · 보수 후 · 준공 후'],
    side: ['월터가드', '찾은 균열은 월터가드로 보강하고 방수합니다.']
  },
  penterguard: {
    name: '펜터가드', cat: 'parking',
    why: '냄새가 적은 바닥재를 덧입혀 마모·먼지·미끄럼을 줄입니다. 약 하루 뒤 차가 다닐 수 있습니다(현장 조건에 따라 다름).',
    facts: ['냄새 적음', '약 1일 후 차량 통행', '미끄럼 방지 · 소음 감소'],
    side: null
  },
  roadguard: {
    name: '로드가드', cat: 'road',
    why: '작은 골재를 섞은 포장재를 입혀, 젖은 노면에서도 마찰력을 지킵니다.',
    facts: ['미끄럼방지 포장', '보행로·경사로·교차로', '제설제·오염에 강함'],
    side: null
  },
  roadguardSign: {
    name: '로드가드', cat: 'road',
    why: '선명한 색의 미끄럼방지 포장과 도막형 바닥재로 글자·기호·무늬를 바닥에 직접 표시합니다.',
    facts: ['선명한 색상', '스텐실 글자·무늬', '어린이·노인 보호구역'],
    side: null
  }
};

/* ---------- 머리글 그림자 ---------- */
const header = $('#header');
const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

/* ---------- 증상으로 공법 찾기 ---------- */
let chosen = null;

function goStep(step) {
  $$('.f-step').forEach((panel) => {
    const on = panel.dataset.step === String(step);
    panel.hidden = !on;
    panel.classList.toggle('on', on);
  });
  $$('[data-step-dot]').forEach((dot) => {
    const n = Number(dot.dataset.stepDot);
    dot.classList.toggle('on', n === step);
    dot.classList.toggle('done', n < step);
  });
  const panel = $(`.f-step[data-step="${step}"]`);
  // 바뀐 단계로 초점을 옮기되, 첫 버튼에 테두리가 남지 않게 단계 칸 자체에 둔다.
  panel.tabIndex = -1;
  panel.focus({ preventScroll: true });
}

function makeOption(title, desc, index) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'f-opt';
  button.style.setProperty('--i', index);
  const b = document.createElement('b');
  b.textContent = title;
  const span = document.createElement('span');
  span.textContent = desc;
  button.append(b, span);
  return button;
}

function showSymptoms(part) {
  const data = SYMPTOMS[part];
  $('#f-q2').textContent = data.q;
  const box = $('#f-symptoms');
  box.replaceChildren();
  data.list.forEach(([title, desc, result], index) => {
    const option = makeOption(title, desc, index);
    option.addEventListener('click', () => showResult(result));
    box.append(option);
  });
  goStep(2);
}

function showResult(key) {
  const result = RESULTS[key];
  chosen = result.cat;
  $('#r-name').textContent = result.name;
  $('#r-why').textContent = result.why;
  $('#r-facts').replaceChildren(...result.facts.map((fact) => {
    const li = document.createElement('li');
    li.textContent = fact;
    return li;
  }));
  showCases(result.name);
  $('#r-side').hidden = !result.side;
  if (result.side) {
    $('#r-side-name').textContent = result.side[0];
    $('#r-side-why').textContent = result.side[1];
  }
  goStep(3);
}

$$('.f-parts .f-opt').forEach((button, index) => {
  button.style.setProperty('--i', index);
  button.addEventListener('click', () => showSymptoms(button.dataset.part));
});
$$('[data-back]').forEach((button) => button.addEventListener('click', () => goStep(Number(button.dataset.back))));

/* ---------- 상담 신청 폼 ---------- */
const form = $('#consult-form');
const fields = form.elements;

Object.entries(CATEGORIES).forEach(([key, label]) => {
  fields.category.add(new Option(label, key));
});

// 찾기 결과나 「잘 모르겠어요」에서 넘어오면 항목을 채워 두고 폼으로 이동한다.
function prefill(key, fromFinder) {
  form.hidden = false;
  $('#consult-done').hidden = true;
  fields.category.value = key;
  fields.category.classList.remove('filled');
  void fields.category.offsetWidth;
  fields.category.classList.add('filled');
  setError('category', '');
  updateKind();
  $('#apply').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  // 휴대폰에서는 자판이 바로 뜨지 않게, 마우스가 있는 화면에서만 이름 칸에 커서를 둔다.
  if (window.matchMedia('(hover: hover)').matches) fields.name.focus({ preventScroll: true });
}

$('#r-apply').addEventListener('click', (event) => {
  event.preventDefault();
  prefill(chosen, true);
});
$('[data-unsure]').addEventListener('click', () => prefill('unknown', false));

// 다른 쪽에서 「consult.html?cat=partner」처럼 들어오면 그 항목을 채워 둔다.
const linkedCategory = new URLSearchParams(window.location.search).get('cat');
if (linkedCategory && linkedCategory in CATEGORIES) {
  window.addEventListener('load', () => prefill(linkedCategory, false));
}

function updateKind() {
  $('#kind-field').hidden = fields.category.value === 'partner';
  $('#kind-hint').hidden = fields.kind.value !== '견적';
}

function updateCount() {
  $('#message-count').textContent = `${fields.message.value.length} / 500자`;
}

function setError(name, text) {
  $(`#${name}-error`).textContent = text;
  fields[name].setAttribute('aria-invalid', String(text !== ''));
}

fields.message.addEventListener('input', updateCount);

['input', 'change'].forEach((type) => {
  form.addEventListener(type, (event) => {
    const { name } = event.target;
    if (name && $(`#${name}-error`)) setError(name, '');
    if (name === 'category' || name === 'kind') updateKind();
  });
});

function validate() {
  const digits = fields.phone.value.replace(/[\s-]/g, '');
  const checks = [
    ['category', fields.category.value ? '' : '상담 항목을 골라 주세요.'],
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
  $('#done-category').textContent = CATEGORIES[fields.category.value];
  $('#done-kind-row').hidden = fields.category.value === 'partner';
  $('#done-kind').textContent = fields.kind.value === '견적' ? '상담과 견적' : '상담';
  form.reset();
  updateCount();
  updateKind();
  form.hidden = true;
  $('#consult-done').hidden = false;
  $('#done-title').focus();
});

$('#done-again').addEventListener('click', () => {
  $('#consult-done').hidden = true;
  form.hidden = false;
  fields.category.focus();
});

/* ---------- 자주 묻는 질문: 분류 고르기 ---------- */
const segBar = $('.faq-filter .seg-bar');
function moveSegBar() {
  const active = $('.faq-filter .seg-btn[aria-pressed="true"]');
  segBar.style.width = `${active.offsetWidth}px`;
  segBar.style.transform = `translateX(${active.offsetLeft}px)`;
}

$$('.faq-filter .seg-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    $$('.faq-filter .seg-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    moveSegBar();
    const shown = [];
    $$('#faq-list details').forEach((item) => {
      const on = filter === 'all' || item.dataset.cat === filter;
      item.hidden = !on;
      if (on) shown.push(item);
    });
    if (!reduceMotion) {
      shown.forEach((item, index) => {
        item.classList.remove('enter');
        item.style.setProperty('--i', index);
        void item.offsetWidth;
        item.classList.add('enter');
      });
    }
  });
});

moveSegBar();
window.addEventListener('resize', moveSegBar);
document.fonts?.ready.then(moveSegBar);
