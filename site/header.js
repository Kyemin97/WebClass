// 모든 쪽 공통 머리글
// - 맨 위에 붙는 전체 폭 막대. 메인 첫 화면 사진 위에서는 투명(흰 글자·흰 로고)
// - 내릴 때는 숨고, 조금이라도 올리면 나타난다
// - 메뉴에 마우스를 올리면 아래로 전체 메뉴가 펼쳐진다 (마우스가 있는 넓은 화면에서만)
(() => {
  const header = document.getElementById('header');
  if (!header) return;

  // 전체 메뉴: [메뉴 이름, 주소, [[항목, 주소, 작은 설명], ...]]
  const MENU = [
    ['공법', 'tech.html', [
      ['루프가드', 'tech.html#roofguard', '지붕'],
      ['월터가드', 'tech.html#wallguard', '외벽'],
      ['펜터가드', 'tech.html#penterguard', '주차장 바닥'],
      ['로드가드', 'tech.html#roadguard', '도로·보행로'],
      ['폴리우레아', 'tech.html#polyurea', '빠른 방수'],
      ['에어레카', 'tech.html#aireka', '외벽 진단']
    ]],
    ['시공 사례', 'cases.html', [
      ['지붕 사례', 'cases.html?part=roof'],
      ['외벽 사례', 'cases.html?part=wall'],
      ['바닥 사례', 'cases.html?part=floor'],
      ['옥상남TV 현장 영상', 'cases.html#videos']
    ]],
    ['회사', 'company.html', [
      ['인사말', 'company.html#greeting'],
      ['네 가지 약속', 'company.html#promise'],
      ['걸어온 길', 'company.html#history'],
      ['특허·인증', 'company.html#certs'],
      ['언론 보도', 'company.html#news'],
      ['ESG 경영', 'company.html#together']
    ]],
    ['협약사', 'company.html#partners', [
      ['전국 협약사 지도', 'company.html#partners'],
      ['협약 문의', 'consult.html?cat=partner#apply']
    ]],
    ['상담·FAQ', 'consult.html', [
      ['증상으로 공법 찾기', 'consult.html#finder'],
      ['상담 신청', 'consult.html#apply'],
      ['자주 묻는 질문', 'consult.html#faq'],
      ['공법 자료 내려받기', 'consult.html#docs'],
      ['전화 상담 1599-7041', 'tel:1599-7041']
    ]]
  ];

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  /* ---------- 펼침 메뉴 만들기 ---------- */
  const mega = make('nav', 'mega');
  mega.setAttribute('aria-label', '전체 메뉴');
  const grid = make('div', 'mega-grid');
  const cols = MENU.map(([name, href, items]) => {
    const col = make('div', 'mega-col');
    const head = make('a', 'mega-head', name);
    head.href = href;
    const list = make('ul', 'mega-list');
    items.forEach(([label, link, note]) => {
      const li = make('li');
      const a = make('a');
      a.href = link;
      if (note) a.append(make('small', '', note));
      a.append(document.createTextNode(label));
      li.append(a);
      list.append(li);
    });
    col.append(head, list);
    grid.append(col);
    return col;
  });
  mega.append(grid);
  header.append(mega);

  const desktop = window.matchMedia('(hover: hover) and (min-width: 761px)');
  const menuLinks = [...header.querySelectorAll('.menu a')];
  let openTimer = 0;
  let closeTimer = 0;
  const setHot = (index) => cols.forEach((col, i) => col.classList.toggle('is-hot', i === index));
  function openMenu(index) {
    clearTimeout(closeTimer);
    header.classList.add('menu-open');
    document.body.classList.remove('hdr-hidden');
    setHot(index);
  }
  function closeMenu() {
    clearTimeout(openTimer);
    header.classList.remove('menu-open');
    setHot(-1);
  }
  menuLinks.forEach((link, index) => {
    link.addEventListener('pointerenter', () => {
      if (!desktop.matches) return;
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      // 이미 열려 있으면 바로, 처음 열 때는 스쳐 지나가는 것에 반응하지 않게 조금 기다린다
      openTimer = setTimeout(() => openMenu(index), header.classList.contains('menu-open') ? 0 : 120);
    });
    link.addEventListener('focus', () => { if (desktop.matches) openMenu(index); });
  });
  cols.forEach((col, index) => col.addEventListener('pointerenter', () => setHot(index)));
  header.addEventListener('pointerenter', () => clearTimeout(closeTimer));
  header.addEventListener('pointerleave', () => {
    clearTimeout(openTimer);
    closeTimer = setTimeout(closeMenu, 200);
  });
  header.addEventListener('focusout', (event) => {
    if (!header.contains(event.relatedTarget)) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) closeMenu();
  });
  mega.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
  desktop.addEventListener('change', closeMenu);

  /* ---------- 휴대폰 아래 고정 막대: 전화 상담 · 상담 신청 ----------
     머리글이 숨어도 늘 누를 수 있게. 상담 신청은 머리글 버튼을 그대로 복사한다
     (메인은 팝업, 상담 쪽은 신청 칸, 다른 쪽은 상담 쪽 신청 칸) */
  const cta = header.querySelector('.header-cta');
  if (cta) {
    const bar = make('div', 'm-bar');
    const tel = make('a', 'btn btn-line m-tel', '전화 상담');
    tel.href = 'tel:1599-7041';
    tel.setAttribute('aria-label', '전화 상담 1599-7041');
    const apply = cta.cloneNode(true);
    apply.classList.remove('header-cta');
    bar.append(tel, apply);
    document.body.append(bar);
    document.body.classList.add('has-m-bar');
  }

  /* ---------- 내리면 숨고 올리면 나타나기, 첫 화면 위 투명 ---------- */
  const hero = document.querySelector('.intro');
  let lastY = window.scrollY;
  let frame = 0;
  function update() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 8);
    header.classList.toggle('on-hero', Boolean(hero) && hero.getBoundingClientRect().bottom > header.offsetHeight);
    const busy = header.classList.contains('menu-open') || header.contains(document.activeElement);
    if (y < 160 || y < lastY - 4 || busy) document.body.classList.remove('hdr-hidden');
    else if (y > lastY + 4) document.body.classList.add('hdr-hidden');
    lastY = y;
  }
  window.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  }, { passive: true });
  header.addEventListener('focusin', () => document.body.classList.remove('hdr-hidden'));
  update();
})();
