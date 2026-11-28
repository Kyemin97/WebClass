// 회사 쪽 전용 스크립트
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

/* ---------- 자료 (펜테크 홈페이지 연혁·특허 및 인증·협약사 리스트, 2026-11-27 기준) ---------- */
const HISTORY = [
  ['2024~2026', 'AI 기반 미래 확장과 지속 가능성', [
    ['2025', [
      ['12', '에어레카(AI 기반 건축물 외벽 균열 정밀 진단 시스템) 출시'],
      ['12', '환경표지 인증 갱신 (루프가드 · 방수 바닥재용 페인트)'],
      ['11', '중국 신생그룹 업무협약(MOU)'],
      ['09', '특허 취득 (콘크리트 바닥용 친환경 폴리우레탄계 도료)'],
      ['09', '환경표지 인증 갱신 (폴리우레아) · 베트남 하이펙글로벌 업무협약'],
      ['07', 'AI 진단시스템 산학협력 업무협약'],
      ['03', '본사·공장 확장 준공식'],
      ['02', '베트남 짜빈대학교 업무협약']
    ]],
    ['2024', [
      ['09', '사단법인 「사랑의 파란우산」 설립'],
      ['05', '환경표지 인증 갱신 (도막형바닥재 · 미끄럼방지포장재)'],
      ['02', '필리핀 디모데학교 월터가드 공사'],
      ['01', 'ESG 경영 선포식']
    ]]
  ]],
  ['2020~2023', '시장 혁신의 전환점', [
    ['2023', [
      ['06', '폴리우레아 KC 인증 획득'],
      ['05', '포항 삼도 · DMC한양 외벽에 방수페인트 적용'],
      ['01', '환경표지 인증 (루프가드 · 방수 바닥재용 페인트) · 특허 취득 (미끄럼방지 포장재)'],
      ['01', 'K-방수 선포식 개최 (50개 업체)']
    ]],
    ['2022', [
      ['11', '특허 취득 (외벽방수공법 · 탄성복합방수공법)'],
      ['07', '환경표지 인증 (폴리우레아)'],
      ['01', '건축공사업 면허 취득 · 교회방수 업무협약']
    ]],
    ['2021', [
      ['12', '특허 취득 (차열 특성 폴리우레아 도막방수공법)'],
      ['06', '노루페인트 업무협약'],
      ['05', '환경표지 인증 (도막형바닥재 · 미끄럼방지포장재)'],
      ['02', '공동대표이사 취임 (여성기업 선정)'],
      ['01', '아파트 지붕디자인 공모전 개최']
    ]],
    ['2020', [
      ['09', '포장공사 면허 취득'],
      ['07', '옥상남 유튜브 채널 시작'],
      ['06', '특허 취득 (반사차열공법)'],
      ['03', '연구개발전담부서 인정']
    ]]
  ]],
  ['2010~2019', '성장과 확장, 기술 고도화', [
    ['2019', [['09', '주안대학원대학교 산학협약']]],
    ['2018', [
      ['12', '필리핀 방수재 수출 · 로드가드 상표 등록'],
      ['11', '특허 취득 (바닥재 시공)'],
      ['05', '단체표준인증 (도막형바닥재 · 미끄럼방지 포장재) · 특허 취득 (외벽 시트 보수공법)']
    ]],
    ['2017', [['06', '특허 취득 (무기질 방수공법)']]],
    ['2016', [
      ['11', 'LH 우수 신기술 선정'],
      ['03', '특허 취득 (옥상 방수층 보수공법)'],
      ['02', '공장 등록'],
      ['01', '본사 사옥 신축 이전']
    ]],
    ['2014', [['08', '시설물 유지관리업 면허 취득'], ['05', 'KOTRA 수출기업화사업 선정']]],
    ['2013', [['09', '루프가드 상표 등록']]],
    ['2012', [['05', '미장·방수·조적 공사업 면허 취득'], ['04', '첫 특허 취득 (노출식 차열방수 복합공법)']]]
  ]],
  ['2007~2009', '창립과 기반 형성의 시작', [
    ['2009', [['05', 'KR산업 협력업체 등록']]],
    ['2008', [['10', '벽산건설 협력업체 등록']]],
    ['2007', [['06', '도장공사 면허 취득 · 계룡건설 협력업체 등록'], ['04', '㈜펜테크 설립']]]
  ]]
];

const CERT_ROOT = 'https://pentech.kr/upload/certification/';
// [분류, 이름, 파일]
// 언론 보도 (pentech.kr 「소식 · 언론보도」, 새 글이 위) [번호, 날짜, 신문, 제목, 사진]
const NEWS = [
  ['407', '2026.10.28', '아파트관리신문', '공사 견적 비교부터 에너지 분석까지…공동주택관리산업전서 눈길', '1793590598_tEWqVp_0.jpeg'],
  ['405', '2026.10.28', '아파트관리신문', '펜테크, 드론·AI 활용한 아파트 외벽 진단 기술 선보여', '1793590381_QDn6xV_0.jpeg'],
  ['404', '2026.10.27', '머니투데이', '펜테크, 킨텍스·코엑스 동시 참가… AI 외벽진단·방수 기술로 시장 공략', '1793590279_QgH8R3_0.jpeg'],
  ['406', '2026.10.06', '아파트관리신문', '펜테크, 2026 대한민국 산업대상 수상', '1793590461_j9hHcP_0.jpg'],
  ['414', '2026.09.15', '머니투데이', '\'2026 대한민국 AI 산업 대상\' 수상', '1793591940_GEdCQI_0.jpg'],
  ['408', '2026.08.24', '아파트관리신문', '펜테크·한국주택관리협회, 관리 선진화·산업화 MOU 체결', '1793590728_9GMOgr_0.png'],
  ['409', '2026.08.21', '국토일보', '한국주택관리협회·㈜펜테크, 공동주택·집합건물 관리산업 선진화 ‘맞손’', '1793590867_uGP8Vc_0.jpg'],
  ['410', '2026.08.18', '한국아파트신문', '펜테크, 코엑스 코리아빌드위크 전시회 참가', '1793590945_VzVD7L_0.jpg'],
  ['411', '2026.08.11', '머니투데이', '펜테크, 코리아빌드위크 참가…데이터 기반 건물 유지관리 플랫폼 및 AI 서비스로 도약', '1793591211_aH456I_0.jpg'],
  ['412', '2026.07.23', '머니투데이', '펜테크, AI 기반 외벽 진단 플랫폼 \'에어레카\' 핵심 특허 등록', '1793591464_CVy1sT_0.png'],
  ['413', '2026.07.16', '아파트관리신문', '공동주택도 드론이 대세... 펜테크 에어레카 핵심 특허 등록', '1793591698_E068Bc_0.jpg'],
  ['28', '2026.01.25', '디스커버리뉴스', '인천 5개 기업, 취약계층 집수리 자원봉사에 후원금 전달', '1769333495_IWV4U1_0.webp'],
  ['27', '2026.01.25', '아유경제', '인천시, ‘자원봉사자 재능 나눔 집 가꾸기’ 성과보고 및 간담회 개최', '1769333482_NpTD6u_0.webp'],
  ['26', '2026.01.25', '한국아파트신문', '펜테크 “융복합형 차열방수페인트 특허 취득”', '1769333446_bvBEZM_0.webp'],
  ['25', '2026.01.25', '', 'AI로 아파트 외벽 누수·균열 즉시 진단… 펜테크, ‘AIREKA’ 공식 출시', '1769333421_RYmY8B_0.webp']
];
const NEWS_LINK = 'https://pentech.kr/kor/news/detail.html?id=';
const NEWS_IMG = 'https://pentech.kr/upload/board/';

const CERTS = [
  ['patent', '건축물 외관 검사 시스템 (에어레카)', '1793588970_bwjw1j_0.png'],
  ['patent', '콘크리트 바닥용 친환경 폴리우레탄계 도료 조성물', '1772094707_DLgAPn_0.webp'],
  ['patent', '융복합형 차열방수페인트 조성물', '1772094696_UJxneN_0.webp'],
  ['patent', '내마모성·차열성 미끄럼방지 포장재', '1772094683_eE2LJX_0.webp'],
  ['patent', '탄성복합방수구조 및 탄성복합방수공법', '1772094671_laFhOo_0.webp'],
  ['patent', '건물 외벽 보수보강 및 방수공법', '1772094651_ArRixH_0.webp'],
  ['patent', '차열 특성 폴리우레아 도막방수재', '1772094638_QdW59Z_0.webp'],
  ['patent', '건물 옥상면 반사차열공법', '1772094626_AXf8Ak_0.webp'],
  ['patent', '바닥재 시공방법', '1772094613_5CVVWE_0.webp'],
  ['patent', '건축물 외벽 시트보수공법 및 이동식 고정장치', '1772094597_ZWOdgH_0.webp'],
  ['patent', '무기질 복합 방수공법', '1772094578_B68GBS_0.webp'],
  ['patent', '습기유도로를 적용한 옥상 방수층 보수공법', '1772094562_9rVkQ6_0.webp'],
  ['patent', '노출식 차열방수 복합공법', '1772094512_CDMFTR_0.webp'],
  ['patent', '노출식 차열방수 복합공법 (해외)', '1772094547_tXDus9_0.webp'],
  ['eco', '환경표지 인증서 (루프가드 프리미엄)', '1772094747_lsIMli_0.webp'],
  ['eco', '환경표지 인증서 (폴리우레아)', '1772094760_4Z5A9q_0.webp'],
  ['eco', '환경표지 인증서 (도막형바닥재)', '1772094733_vmFUb0_0.webp'],
  ['mark', '상표 등록 (로드가드)', '1772094258_Jo2aXg_0.webp'],
  ['mark', '상표 등록 (펜터가드, 건축용 발수재료)', '1772094245_0wHQWp_0.webp'],
  ['mark', '상표 등록 (펜터가드, 건축용 도료)', '1772094224_uVyJUD_0.webp'],
  ['mark', '베트남 상표권 등록 (Mr. ROOF)', '1793589194_EYoc7L_0.roof-%E1%84%89%E1%85%A1%E1%86%BC%E1%84%91%E1%85%AD%E1%84%80%E1%85%AF%E1%86%AB-%E1%84%87%E1%85%A6%E1%84%90%E1%85%B3%E1%84%82%E1%85%A1%E1%86%B7-png']
];
const CERT_KIND = { patent: '특허', eco: '환경표지', mark: '상표' };

// 시·도 칸 지도: [이름, 열, 행]. 실제 모양이 아니라 대략의 위치만 따른다.
const REGIONS = [
  ['인천', 1, 1], ['경기', 2, 1], ['서울', 3, 1], ['강원', 4, 1],
  ['충남', 1, 2], ['세종', 2, 2], ['충북', 3, 2], ['경북', 4, 2],
  ['전북', 1, 3], ['대전', 2, 3], ['대구', 3, 3], ['울산', 4, 3],
  ['광주', 1, 4], ['전남', 2, 4], ['경남', 3, 4], ['부산', 4, 4],
  ['제주', 1, 5]
];

// 협약사: 시·도 → [이름, 시·군·구]
const PARTNERS = {
  서울: [['㈜국제특수건설', '강서구'], ['㈜명하씨앤씨', '강서구'], ['㈜모아씨앤에스', '강서구'], ['㈜부영씨엔씨', '광진구'], ['㈜성일피앤씨', '송파구'], ['㈜세진씨엔씨', '서초구'], ['㈜원웅', '서초구'], ['㈜윤산씨앤씨', '강남구'], ['㈜이음건설', '강서구'], ['㈜적산건설', '송파구'], ['경창산업개발 주식회사', '송파구'], ['새로이건설㈜', '송파구'], ['석진건설㈜', '강남구'], ['세일산업개발㈜', '마포구'], ['씨엔에스건설㈜', '금천구'], ['이루미건설 주식회사', '중랑구'], ['주식회사 미르건설', '용산구'], ['주식회사 엘에스도장건설', '강서구'], ['주식회사 정광이엔씨', '광진구'], ['태원건설㈜', '송파구'], ['효원이엔씨㈜', '송파구'], ['하나건설공사 주식회사', '금천구']],
  경기: [['㈜경하이앤씨', '시흥시'], ['㈜뉴영진', '평택시'], ['㈜대성이앤씨', '시흥시'], ['㈜레인보우테크', '성남시'], ['㈜신현공사', '안양시'], ['㈜에스엠에이', '부천시'], ['㈜용우테크', '시흥시'], ['㈜지호건설', '시흥시'], ['㈜효덕산업', '남양주시'], ['금정산업㈜', '김포시'], ['신화건설㈜', '광명시'], ['엘케이개발㈜', '용인시'], ['주식회사 더세움', '고양시'], ['주식회사 삼인유엔아이', '광명시'], ['주식회사 스타건설', '부천시'], ['주식회사 에이플러스건설', '고양시'], ['주식회사 에이피티건설', '광명시'], ['주식회사 예은건설', '안양시'], ['주식회사 혜인', '양평군'], ['초담건설㈜', '하남시'], ['피티코리아㈜', '부천시'], ['한별이엔씨 주식회사', '하남시']],
  인천: [['㈜서전이엔씨', '동구'], ['㈜수산기업', '남동구'], ['㈜씨케이건설', '계양구'], ['삼정아이엔지건설㈜', '계양구'], ['주식회사 본이앤씨', '서구'], ['주식회사 정문씨앤씨', '서구'], ['지유건 주식회사', '계양구']],
  부산: [['㈜건양산업', '사하구'], ['㈜삼강기업', '연제구'], ['㈜은화', '금정구'], ['㈜일성기업', '동래구'], ['㈜통영산업건설', '금정구'], ['㈜흥산건설산업', '부산진구'], ['건진개발㈜', '사상구'], ['주식회사 서한기업', '금정구'], ['주식회사 조광피엔텍', '사상구'], ['희민건설주식회사', '수영구']],
  경남: [['㈜은성이엔씨', '창원시'], ['유현건설 주식회사', '김해시'], ['주식회사 경성기업', '창원시'], ['주식회사 금환기업', '창원시'], ['주식회사 덕경', '진주시'], ['주식회사 케이원씨앤씨', '창원시'], ['주식회사 화옥산업', '창원시'], ['케이.비건설㈜', '창원시']],
  충남: [['㈜기림이앤씨', '천안시'], ['㈜도원씨엔씨', '천안시'], ['알지씨앤씨㈜', '천안시'], ['제일특수케미칼㈜', '천안시'], ['주식회사 에이원건설', '천안시']],
  대구: [['㈜미화건설', '수성구'], ['㈜예화건설', '달서구'], ['㈜이두건설', '달서구'], ['주식회사 제이비이엔씨', '수성구']],
  충북: [['㈜대림기업', '청주시'], ['로토텍다이아몬드㈜', '청주시'], ['상연토건㈜', '단양군'], ['주식회사 금도', '청주시']],
  대전: [['㈜아트텍', '서구'], ['신한건설산업㈜', '유성구'], ['하린이앤씨주식회사', '서구']],
  경북: [['주식회사 에스비건설', '경주시'], ['주식회사 행복을주는사람들', '구미시']],
  울산: [['㈜일진건설', '중구']],
  전북: [['㈜남성이앤씨', '전주시']]
};

/* ---------- 머리글, 스크롤하면 나타나기 ---------- */
const header = $('#header');
const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

/* ---------- 메뉴: 협약사 구간에서는 「협약사」, 나머지는 「회사」 ---------- */
const menu = $('.menu');
const menuLinks = { company: menu.querySelector('a[href="company.html"]'), partners: menu.querySelector('a[href="company.html#partners"]') };
const pill = el('span', 'menu-pill no-anim');
pill.setAttribute('aria-hidden', 'true');
menu.prepend(pill);
menu.classList.add('has-pill');
let menuActive = menuLinks.company;
function movePill() {
  pill.style.width = `${menuActive.offsetWidth}px`;
  pill.style.transform = `translateX(${menuActive.offsetLeft}px)`;
}
function setMenu(link) {
  menuActive = link;
  Object.values(menuLinks).forEach((a) => a.classList.toggle('on', a === link));
  movePill();
}
setMenu(menuLinks.company);
requestAnimationFrame(() => requestAnimationFrame(() => pill.classList.remove('no-anim')));
// 협약사 구간이 화면 가운데 띠를 지나는 동안만 「협약사」
new IntersectionObserver(([entry]) => {
  setMenu(entry.isIntersecting ? menuLinks.partners : menuLinks.company);
}, { rootMargin: '-45% 0px -45% 0px' }).observe($('#partners'));
window.addEventListener('resize', movePill);
document.fonts?.ready.then(movePill);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    revealObserver.unobserve(entry.target);
  });
}, { rootMargin: '0px 0px 5% 0px' });
const watch = (node) => revealObserver.observe(node);

/* ---------- 걸어온 길 ---------- */
const erasBox = $('#eras');
HISTORY.forEach(([range, name, years]) => {
  const era = el('div', 'era');
  const head = el('div', 'era-head');
  head.append(el('b', '', range), el('span', '', name));
  era.append(head);
  years.forEach(([year, items]) => {
    const row = el('div', 'year');
    row.append(el('p', 'year-no', year));
    const ul = el('ul');
    items.forEach(([month, text]) => {
      const li = el('li');
      li.append(el('span', '', `${month}월`), el('p', '', text));
      ul.append(li);
    });
    row.append(ul);
    era.append(row);
    watch(row);
  });
  erasBox.append(era);
});

/* ---------- 특허·인증 ---------- */
const grid = $('#cert-grid');
let shownCerts = CERTS.map((_, index) => index);

function renderCerts(filter) {
  shownCerts = CERTS.map((cert, index) => [cert, index])
    .filter(([cert]) => filter === 'all' || cert[0] === filter)
    .map(([, index]) => index);
  grid.replaceChildren();
  shownCerts.forEach((index, order) => {
    const [kind, name, file] = CERTS[index];
    const li = el('li');
    const button = el('button', 'cert-btn');
    button.type = 'button';
    const img = el('img');
    img.src = CERT_ROOT + file;
    img.alt = '';
    img.loading = 'lazy';
    img.width = 500;
    img.height = 705;
    button.append(img, el('span', 'cert-kind', CERT_KIND[kind]), el('span', 'cert-name', name));
    button.setAttribute('aria-label', `${CERT_KIND[kind]} ${name} 크게 보기`);
    button.addEventListener('click', () => openViewer(order));
    li.append(button);
    if (!reduceMotion) {
      li.style.setProperty('--i', order);
      li.classList.add('enter');
    }
    grid.append(li);
  });
  const count = $('#cert-count');
  count.replaceChildren(el('b', '', String(shownCerts.length)), document.createTextNode(filter === 'all' ? '건의 증서' : `건의 ${$('.cert-filter [aria-pressed="true"]').textContent} 증서`));
}

const segBar = $('.cert-filter .seg-bar');
function moveSegBar() {
  const active = $('.cert-filter .seg-btn[aria-pressed="true"]');
  segBar.style.width = `${active.offsetWidth}px`;
  segBar.style.transform = `translateX(${active.offsetLeft}px)`;
}
$$('.cert-filter .seg-btn').forEach((button) => {
  button.addEventListener('click', () => {
    $$('.cert-filter .seg-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    moveSegBar();
    renderCerts(button.dataset.filter);
  });
});
renderCerts('all');
moveSegBar();
window.addEventListener('resize', moveSegBar);
document.fonts?.ready.then(moveSegBar);

// 크게 보기
const viewer = $('#viewer');
let viewIndex = 0;
function showCert() {
  const [kind, name, file] = CERTS[shownCerts[viewIndex]];
  const img = $('#cv-img');
  img.src = CERT_ROOT + file;
  img.alt = `${CERT_KIND[kind]} ${name}`;
  img.classList.remove('swap');
  void img.offsetWidth;
  img.classList.add('swap');
  $('#cv-title').textContent = `${CERT_KIND[kind]} · ${name}`;
  $('#cv-count').textContent = `${viewIndex + 1} / ${shownCerts.length}`;
}
function openViewer(order) {
  viewIndex = order;
  showCert();
  viewer.showModal();
  viewer.focus({ preventScroll: true });
}
const step = (delta) => {
  viewIndex = (viewIndex + delta + shownCerts.length) % shownCerts.length;
  showCert();
};
$('#cv-prev').addEventListener('click', () => step(-1));
$('#cv-next').addEventListener('click', () => step(1));
$('[data-cv-close]').addEventListener('click', () => viewer.close());
viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') step(-1);
  if (event.key === 'ArrowRight') step(1);
});

/* ---------- 전국 협약사 칸 지도 ---------- */
const TOTAL = Object.values(PARTNERS).reduce((sum, list) => sum + list.length, 0);
const MAX = Math.max(...Object.values(PARTNERS).map((list) => list.length));
const map = $('#tile-map');

function countUp(node, target) {
  if (reduceMotion) {
    node.textContent = String(target);
    return;
  }
  const from = Number(node.textContent) || 0;
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min((now - start) / 700, 1);
    node.textContent = String(Math.round(from + (target - from) * (1 - (1 - p) ** 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function showPanel(region) {
  const list = $('#mp-list');
  list.replaceChildren();
  list.classList.remove('swap');
  void list.offsetWidth;
  if (!reduceMotion) list.classList.add('swap');
  if (!region) {
    $('#mp-label').textContent = '전국';
    $('#mp-desc').textContent = '많은 지역부터 보기';
    countUp($('#mp-count'), TOTAL);
    Object.entries(PARTNERS)
      .sort((a, b) => b[1].length - a[1].length)
      .forEach(([name, partners], index) => {
        const li = el('li', 'mp-bar');
        li.style.setProperty('--i', index);
        const bar = el('i');
        bar.style.width = `${(partners.length / MAX) * 100}%`;
        li.append(el('b', '', name), el('span'), el('span', '', `${partners.length}곳`));
        li.children[1].append(bar);
        list.append(li);
      });
    return;
  }
  const partners = PARTNERS[region] || [];
  $('#mp-label').textContent = region;
  $('#mp-desc').textContent = partners.length ? '이 지역의 협약사' : '아직 이 지역에는 협약사가 없습니다. 협약을 원하시면 문의해 주세요.';
  countUp($('#mp-count'), partners.length);
  partners.forEach(([name, place], index) => {
    const li = el('li');
    li.style.setProperty('--i', index);
    li.append(el('b', '', name), el('span', '', place));
    list.append(li);
  });
}

REGIONS.forEach(([name, col, row], index) => {
  const count = (PARTNERS[name] || []).length;
  const tile = el('button', count ? 'tile' : 'tile empty');
  tile.type = 'button';
  tile.style.gridColumn = String(col);
  tile.style.gridRow = String(row);
  // 협약사가 많을수록 칸이 밝아진다
  tile.style.setProperty('--a', count ? String(0.12 + (count / MAX) * 0.5) : '0.05');
  tile.style.setProperty('--d', `${index * 0.04}s`);
  tile.setAttribute('aria-pressed', 'false');
  tile.setAttribute('aria-label', `${name} 협약사 ${count}곳`);
  tile.append(el('span', 't-name', name), el('span', 't-num', count ? String(count) : '0'));
  tile.addEventListener('click', () => {
    const on = tile.getAttribute('aria-pressed') !== 'true';
    $$('.tile').forEach((t) => t.setAttribute('aria-pressed', 'false'));
    tile.setAttribute('aria-pressed', String(on));
    showPanel(on ? name : null);
    // 좁은 화면에서는 지도 아래에 있는 결과 칸이 보이도록 내려 준다.
    if (window.innerWidth <= 1000) $('#map-panel').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
  });
  map.append(tile);
});
watch(map);
showPanel(null);

$$('.reveal').forEach(watch);

/* ---------- 언론 보도: 6건씩 ---------- */
const NEWS_PAGE = 6;
let newsPage = 0;
const newsGrid = $('#news-grid');
const newsPager = $('#news-pager');
function renderNews(scroll) {
  newsGrid.replaceChildren();
  NEWS.slice(newsPage * NEWS_PAGE, (newsPage + 1) * NEWS_PAGE).forEach(([id, date, paper, title, img], i) => {
    const li = el('li', reduceMotion ? '' : 'enter');
    li.style.setProperty('--i', i);
    const a = el('a', 'news-card');
    a.href = NEWS_LINK + id;
    a.target = '_blank';
    a.rel = 'noopener';
    const thumb = el('span', 'news-thumb');
    const pic = el('img');
    pic.src = NEWS_IMG + img;
    pic.alt = '';
    pic.loading = 'lazy';
    pic.width = 480;
    pic.height = 300;
    thumb.append(pic);
    const meta = el('span', 'news-meta', paper ? `${paper} · ${date}` : date);
    a.append(thumb, meta, el('b', 'news-card-title', title), el('span', 'sr-only', ' (새 창)'));
    li.append(a);
    newsGrid.append(li);
  });
  const pages = Math.ceil(NEWS.length / NEWS_PAGE);
  newsPager.replaceChildren();
  const go = (n) => {
    newsPage = n;
    renderNews(true);
  };
  const arrow = (label, text, n, off) => {
    const b = el('button', 'pg-btn', text);
    b.type = 'button';
    b.setAttribute('aria-label', label);
    b.disabled = off;
    b.addEventListener('click', () => go(n));
    return b;
  };
  newsPager.append(arrow('이전 쪽', '←', newsPage - 1, newsPage === 0));
  for (let n = 0; n < pages; n += 1) {
    const b = el('button', 'pg-btn', String(n + 1));
    b.type = 'button';
    b.setAttribute('aria-label', `${n + 1}쪽`);
    if (n === newsPage) b.setAttribute('aria-current', 'page');
    b.addEventListener('click', () => go(n));
    newsPager.append(b);
  }
  newsPager.append(arrow('다음 쪽', '→', newsPage + 1, newsPage === pages - 1));
  if (scroll) {
    const top = $('#news').getBoundingClientRect().top;
    if (top < 0) $('#news').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}
renderNews(false);

// 「company.html#partners」처럼 들어오면, 위쪽 내용(연혁·증서·보도)을 다 그린 뒤 그 자리로 다시 맞춘다.
if (window.location.hash) {
  const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
  if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto' }));
}
