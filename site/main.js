/* ㈜펜테크 — 육면체 무대 · 창 · 상담 서랍. 자료는 맨 위 한 곳에 둔다 */
(() => {
  /* =========================================================
     자료 (모두 site/ 의 자료와 pentech.kr 에서 옮김)
     ========================================================= */
  // 카테고리: [키, 이름, 휴대폰 이름, 작은 설명]
  const CATS = [
    ['main', '펜테크', '펜테크', '무엇을 하나요'],
    ['tech', '공법', '공법', '6가지 공법'],
    ['cases', '시공 사례', '사례', '현장 사진'],
    ['tv', '옥상남TV', '옥상남TV', '시공 영상'],
    ['company', '회사', '회사', '연혁 · 특허'],
    ['partner', '협약사', '협약사', '협약사 모집'],
    ['ask', '상담', '상담', '1599-7041']
  ];
  // 면마다 주소 (…/site/#aireka). 첫 면은 주소 끝이 없다. 페이지 안의 다른 id 와 겹치지 않는 이름만 쓴다
  const FACE_ADDR = {
    's-roof': 'roof', 's-wall': 'wall', 's-floor': 'floor', 's-diag': 'diagnosis',
    'm-roofguard': 'roofguard', 'm-wallguard': 'wallguard', 'm-penterguard': 'penterguard', 'm-roadguard': 'roadguard', 'm-polyurea': 'polyurea', 'm-aireka': 'aireka',
    'c-photos': 'photos', 't-part': 'tv-parts', 't-groups': 'tv-groups', 'co-about': 'company', 'co-history': 'history',
    'p-map': 'partners', 'a-ask': 'consult', 'a-faq': 'questions'
  };
  // 상담 항목: [키, 이름, 작은 설명]
  const TOPICS = [
    ['roof', '지붕·옥상 방수', '루프가드'],
    ['wall', '외벽 균열·누수', '월터가드'],
    ['parking', '주차장·실내 바닥', '펜터가드'],
    ['road', '도로·보행로 미끄럼', '로드가드'],
    ['polyurea', '빨리 끝내야 하는 공사', '폴리우레아'],
    ['aireka', '외벽 진단', '에어레카'],
    ['partner', '협약사 가입', '협약 문의'],
    ['unknown', '잘 모르겠어요', '전화로 함께 찾아요']
  ];
  // 시공 순서 사진: pentech.kr/images/technology/폴더/step_번호.webp
  const STEP_ROOT = 'https://pentech.kr/images/technology/';
  const PROCESSES = {
    roofguard: ['list_01', [['01', '1차', '바탕칠(하도)'], ['02', '2차', '모서리 등 약한 곳 덧대기'], ['03', '3~4차', '시트를 붙이고 방수제 적시기'], ['04', '5차', '가운데칠(중도) 첫 번째'], ['05', '6차', '가운데칠(중도) 두 번째'], ['06', '7차', '햇빛 열을 반사하는 마감칠']]],
    wallguard: ['list_02', [['08', '1차', '틈 메우기'], ['09', '2차', '바탕칠(하도)'], ['10', '3차', '가운데칠(중도) 첫 번째'], ['11', '4차', '시트를 붙이고 적시기'], ['12', '5차', '가운데칠(중도) 두 번째'], ['13', '6차', '마감칠(상도)']]],
    penterguard: ['list_03', [['01', '1차', '바닥의 균열 보수'], ['02', '2차', '바탕칠(하도)'], ['03', '3차', '가운데칠·마감칠'], ['04', '완료', '지하주차장 시공 완료']]],
    roadguard: ['list_04', [['06', '준비', '작업 전 바탕 정리'], ['07', '1차', '바탕칠(하도)'], ['08', '2차', '미끄럼방지 포장재 바르기'], ['09', '완료', '콘크리트면 시공 완료']]],
    polyurea: ['list_05', [['01', '1차', '바닥의 균열 보수'], ['02', '2차', '바탕칠(하도)'], ['03', '3차', '바탕 조정'], ['04', '4차', '폴리우레아 가운데칠'], ['05', '5차', '햇빛 열을 반사하는 마감칠'], ['06', '완료', '지붕 시공 완료']]]
  };
  // 현장 사진 34장: [부위, 공법, 현장, 사진]
  const PHOTO_ROOT = 'https://pentech.kr/images/technology/';
  const PART_NAMES = { all: '전체', roof: '지붕', wall: '외벽', floor: '바닥' };
  const PHOTOS = [
    ['roof', '루프가드', '부산 LG메트로시티', 'list_01/example_11.webp'], ['wall', '월터가드', 'DMC한양아파트', 'list_02/example_01.webp'], ['floor', '펜터가드', '아파트 지하주차장', 'list_03/example_01.webp'], ['roof', '루프가드', '삼척 교동 코아루타워 아파트', 'list_01/example_09.webp'],
    ['wall', '월터가드', '경주 삼익아파트', 'list_02/example_02.webp'], ['floor', '폴리우레아', '광주시민체육관 야외 수영장', 'list_05/example_01.webp'], ['roof', '루프가드', '고양 옥빛마을 일신 13단지 아파트', 'list_01/example_10.webp'], ['wall', '월터가드', '포항 삼도아파트', 'list_02/example_03.webp'],
    ['floor', '로드가드', '횡단보도·어린이 보호구역', 'list_04/example_01.webp'], ['roof', '루프가드', '서산 서정운산마을 아파트', 'list_01/example_13.webp'], ['wall', '월터가드', '주안 한신아파트', 'list_02/example_04.webp'], ['floor', '펜터가드', '쇼핑몰 주차장', 'list_03/example_03.webp'],
    ['roof', '루프가드', '슁글 지붕 시공 완료', 'list_01/example_01.webp'], ['wall', '월터가드', '서초 래미안아파트', 'list_02/example_05.webp'], ['floor', '로드가드', '경사 보행로', 'list_04/example_02.webp'], ['roof', '루프가드', '기와 지붕 시공 완료', 'list_01/example_03.webp'],
    ['wall', '월터가드', '인천 십정 백영아파트', 'list_02/example_07.webp'], ['floor', '폴리우레아', '호원고등학교 지하주차장', 'list_05/example_03.webp'], ['roof', '루프가드', '슬라브 지붕 시공 완료', 'list_01/example_05.webp'], ['wall', '월터가드', '경동아파트', 'list_02/example_08.webp'],
    ['floor', '펜터가드', '물류센터 주차구역', 'list_03/example_04.webp'], ['roof', '폴리우레아', '인천환경공단 옥상방수', 'list_05/example_05.webp'], ['floor', '로드가드', '학교 주변 보도', 'list_04/example_03.webp'], ['roof', '루프가드', '슁글 지붕 시공 완료', 'list_01/example_02.webp'],
    ['floor', '폴리우레아', '남동럭비경기장 스탠드 방수', 'list_05/example_04.webp'], ['roof', '루프가드', '기와 지붕 시공 완료', 'list_01/example_04.webp'], ['floor', '펜터가드', '서산 서정운산마을 아파트', 'list_03/example_05.webp'], ['roof', '루프가드', '슬라브 지붕 시공 완료', 'list_01/example_06.webp'],
    ['floor', '로드가드', '학교 운동장 스탠드', 'list_04/example_04.webp'], ['roof', '루프가드', '기타 지붕 시공 완료', 'list_01/example_07.webp'], ['floor', '폴리우레아', '실내수영장', 'list_05/example_02.webp'], ['roof', '루프가드', '슬라브 지붕 시공 완료', 'list_01/example_08.webp'],
    ['floor', '펜터가드', '아파트 지하주차장', 'list_03/example_02.webp'], ['floor', '로드가드', '공원 산책로', 'list_04/example_05.webp']
  ];
  // 옥상남TV 부위별 대표 영상: 부위 → [영상 번호, 분류, 제목]
  const VIDEOS = {
    roof: [['A-2iZnkZ9Fo', '루프가드 · 슬라브 옥상', '고질적인 누수에 루프가드를 해야 하는 이유'], ['7xTBTR9cNz8', '루프가드 · 슁글 지붕', '부산 용호동 LG메트로시티 아파트 시공 전후'], ['D3QtLHcFpRU', '루프가드 · 금속기와', '금속기와 박공지붕 시공 과정 공개'], ['wRLu0gqleZE', '폴리우레아 · 옥상', '인천환경공단 폴리우레아 옥상방수']],
    wall: [['VmghBW3ZedI', '월터가드 · ALC블록', '아파트 ALC블록 외벽 보수 방법'], ['p4hQ7C6Scuk', '월터가드 · 드라이비트', '골치 아픈 드라이비트 외벽 방수공사'], ['rB2B1vz7nBY', '월터가드 · 타일', '타일 방수 깔끔하게 처리하는 방법']],
    floor: [['lHHShmBjngA', '펜터가드 · 지하주차장', '도대체 무엇에 쓰는 물건인고?'], ['4mUDoZ0Jqx4', '펜터가드 · 주차장 바닥', '3무(無) 1통(通) 주차장 바닥공사'], ['FCAdFuHo1nE', '로드가드 · 도막형바닥재', '도막형바닥재(스텐실) 시공 영상'], ['sOnqqD5pO6A', '폴리우레아 · 주차장', '에폭시와 폴리우레아는 다릅니다']]
  };
  // 옥상남TV 분류별 영상 11묶음 34개: [부위, 분류, 공법, [[영상 번호, 제목], ...]]
  const VIDEO_GROUPS = [
    ['roof', '슬라브 옥상', '루프가드', [['A-2iZnkZ9Fo', '고질적인 누수에 루프가드를 해야 하는 이유'], ['wSZ9GYbHfoA', '준공검사: 슬라브 지붕 방수공법 비교'], ['lQAzrXGMaAk', '태백 단독주택 옥상, 루프가드 직접 시공 사례']]],
    ['roof', '파라펫(옥상 난간벽)', '루프가드', [['36cPU5Ue2kc', '꼭대기 층 누수, 원인을 제대로 잡아야 합니다'], ['ISUK2pOaM4U', '파라펫 시공 방법'], ['MaaetyKECRM', '파라펫 시공 영상']]],
    ['roof', '아스팔트 슁글', '루프가드', [['7xTBTR9cNz8', '부산 용호동 LG메트로시티 아파트 시공 전후'], ['IXmismGm7_Q', '부산 가야반도 보라빌아파트 슁글 준공 (시공사·감리 인터뷰, 드론 영상)'], ['dzRLmCX-Hfs', '아파트 슁글 지붕 방수 유지보수']]],
    ['roof', '금속기와 · 칼라강판', '루프가드', [['L6ZxXGyxnkU', '잠실 아파트 금속기와 누수, 시공 전후 점검'], ['D3QtLHcFpRU', '금속기와 박공지붕 시공 과정 (함침)'], ['byK9A3CIBiQ', '샌드위치 패널 지붕 누수 시공 전후'], ['MAEPgp0Gw-Y', '칼라강판 지붕 차열방수 시공'], ['B-rcjBJYnp0', '칼라강판 지붕 루프가드 방수']]],
    ['roof', '공공시설 옥상', '폴리우레아', [['wRLu0gqleZE', '인천환경공단 폴리우레아 옥상방수'], ['m5jXJ_SRzWg', '남동부수도사업소 폴리우레아 옥상방수']]],
    ['wall', 'ALC 블록', '월터가드', [['frrHIi2P1YI', '만수동 금호아파트 ALC블록 보수'], ['VmghBW3ZedI', '아파트 ALC블록 외벽 보수 방법'], ['RK4e4IPsM9w', 'ALC 벽체 누수 해결 방법']]],
    ['wall', '드라이비트 · 타일 · 적벽돌', '월터가드', [['p4hQ7C6Scuk', '드라이비트 외벽 방수공사'], ['Q53Yk9m1zrI', '드라이비트 외벽의 문제점'], ['rB2B1vz7nBY', '타일 방수 처리 (부천 대우테크노파크)'], ['yrR0ezoFB0Q', '작업 공간이 좁은 타일 외벽 방수'], ['Pkct9eI18U4', '지은 지 60년 넘은 주택 보수'], ['QBQfyFJxImQ', '교회 적벽돌 방수'], ['9_TeIpvfIEc', '적벽돌에 발수제를 뿌리면 안 되는 이유 (여수 성암교회)'], ['oAe9cH9k5Vg', '적벽돌 방수 도장, 누수와 도장을 함께']]],
    ['wall', '오래가는 재도장', '월터가드', [['ACqCK0UZCUY', '용인 김량장동 금호어울림 재도장'], ['ntsHWE8hDDk', '일반 수성페인트와 루프가드 방수페인트 오염 비교'], ['V4QDc69Y6RM', '프리미엄 방수페인트 월터가드']]],
    ['floor', '지하주차장', '펜터가드', [['lHHShmBjngA', '지하주차장 바닥재 펜터가드'], ['4mUDoZ0Jqx4', '냄새·소음 걱정 없는 주차장 바닥공사']]],
    ['floor', '도막형바닥재 · 미끄럼방지', '로드가드', [['FCAdFuHo1nE', '도막형바닥재 스텐실 시공']]],
    ['floor', '주차장 · 바닥 방수', '폴리우레아', [['sOnqqD5pO6A', '에폭시와 폴리우레아는 다릅니다']]]
  ];
  // 특허·인증 21개: [분류, 이름, 파일]
  const CERT_ROOT = 'https://pentech.kr/upload/certification/';
  const CERT_KIND = { all: '전체', patent: '특허', eco: '환경표지', mark: '상표' };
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
  // 연혁 (pentech.kr 연혁 + 2026년은 펜테크 언론보도): [기간, 이름, [[연도, [[월, 내용], ...]], ...]]
  const HISTORY = [
    ['2007~2009', '창립과 기반 형성의 시작', [
      ['2007', [['04', '㈜펜테크 설립'], ['06', '도장공사 면허 취득 · 계룡건설 협력업체 등록']]],
      ['2008', [['10', '벽산건설 협력업체 등록']]],
      ['2009', [['05', 'KR산업 협력업체 등록']]]
    ]],
    ['2010~2019', '성장과 확장, 기술 고도화', [
      ['2012', [['04', '첫 특허 취득 (노출식 차열방수 복합공법)'], ['05', '미장·방수·조적 공사업 면허 취득']]],
      ['2013', [['09', '루프가드 상표 등록']]],
      ['2014', [['05', 'KOTRA 수출기업화사업 선정'], ['08', '시설물 유지관리업 면허 취득']]],
      ['2016', [['01', '본사 사옥 신축 이전'], ['02', '공장 등록'], ['03', '특허 취득 (옥상 방수층 보수공법)'], ['11', 'LH 우수 신기술 선정']]],
      ['2017', [['06', '특허 취득 (무기질 방수공법)']]],
      ['2018', [['05', '단체표준인증 (도막형바닥재 · 미끄럼방지 포장재) · 특허 취득 (외벽 시트 보수공법)'], ['11', '특허 취득 (바닥재 시공)'], ['12', '필리핀 방수재 수출 · 로드가드 상표 등록']]],
      ['2019', [['09', '주안대학원대학교 산학협약']]]
    ]],
    ['2020~2023', '시장 혁신의 전환점', [
      ['2020', [['03', '연구개발전담부서 인정'], ['06', '특허 취득 (반사차열공법)'], ['07', '옥상남TV 시작'], ['09', '포장공사 면허 취득']]],
      ['2021', [['01', '아파트 지붕디자인 공모전 개최'], ['02', '공동대표이사 취임 (여성기업 선정)'], ['05', '환경표지 인증 (도막형바닥재 · 미끄럼방지포장재)'], ['06', '노루페인트 업무협약'], ['12', '특허 취득 (차열 특성 폴리우레아 도막방수공법)']]],
      ['2022', [['01', '건축공사업 면허 취득 · 교회방수 업무협약'], ['07', '환경표지 인증 (폴리우레아)'], ['11', '특허 취득 (외벽방수공법 · 탄성복합방수공법)']]],
      ['2023', [['01', 'K-방수 선포식 개최 (50개 업체)'], ['01', '환경표지 인증 (루프가드 · 방수 바닥재용 페인트) · 특허 취득 (미끄럼방지 포장재)'], ['05', '포항 삼도 · DMC한양 외벽에 방수페인트 적용'], ['06', '폴리우레아 KC 인증 획득']]]
    ]],
    ['2024~2026', 'AI 기반 미래 확장과 지속 가능성', [
      ['2024', [['01', 'ESG 경영 선포식'], ['02', '필리핀 디모데학교 월터가드 공사'], ['05', '환경표지 인증 갱신 (도막형바닥재 · 미끄럼방지포장재)'], ['09', '사단법인 「사랑의 파란우산」 설립']]],
      ['2025', [['02', '베트남 짜빈대학교 업무협약'], ['03', '본사·공장 확장 준공식'], ['07', 'AI 진단시스템 산학협력 업무협약'], ['09', '환경표지 인증 갱신 (폴리우레아) · 베트남 하이펙글로벌 업무협약'], ['09', '특허 취득 (콘크리트 바닥용 친환경 폴리우레탄계 도료)'], ['11', '중국 신생그룹 업무협약(MOU)'], ['12', '환경표지 인증 갱신 (루프가드 · 방수 바닥재용 페인트)'], ['12', '에어레카(AI 기반 건축물 외벽 균열 정밀 진단 시스템) 출시']]],
      ['2026', [['07', '에어레카 핵심 특허 등록'], ['08', '한국주택관리협회 업무협약(MOU) · 코리아빌드위크 참가'], ['09', '2026 대한민국 AI 산업 대상 수상 (AI 기반 유지관리 부문)']]]
    ]]
  ];
  // 언론 보도 15건: [번호, 날짜, 신문, 제목, 사진]
  const NEWS_LINK = 'https://pentech.kr/kor/news/detail.html?id=';
  const NEWS_IMG = 'https://pentech.kr/upload/board/';
  const NEWS = [
    ['407', '2026.10.28', '아파트관리신문', '공사 견적 비교부터 에너지 분석까지…공동주택관리산업전서 눈길', '1793590598_tEWqVp_0.jpeg'],
    ['405', '2026.10.28', '아파트관리신문', '펜테크, 드론·AI 활용한 아파트 외벽 진단 기술 선보여', '1793590381_QDn6xV_0.jpeg'],
    ['404', '2026.10.27', '머니투데이', '펜테크, 킨텍스·코엑스 동시 참가… AI 외벽진단·방수 기술로 시장 공략', '1793590279_QgH8R3_0.jpeg'],
    ['406', '2026.10.06', '아파트관리신문', '2026 대한민국 AI 산업 대상, AI 기반 유지관리 부문 대상 수상', '1793590461_j9hHcP_0.jpg'],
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
  // 시·도 칸 지도: [이름, 열, 행, 협약사 수]
  const REGIONS = [
    ['인천', 1, 1, 7], ['경기', 2, 1, 22], ['서울', 3, 1, 22], ['강원', 4, 1, 0],
    ['충남', 1, 2, 5], ['세종', 2, 2, 0], ['충북', 3, 2, 4], ['경북', 4, 2, 2],
    ['전북', 1, 3, 1], ['대전', 2, 3, 3], ['대구', 3, 3, 4], ['울산', 4, 3, 1],
    ['광주', 1, 4, 0], ['전남', 2, 4, 0], ['경남', 3, 4, 8], ['부산', 4, 4, 10],
    ['제주', 1, 5, 0]
  ];
  // 협약사 89곳: 지역 → [회사, 시·군·구] (pentech.kr 협약사 목록)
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
  // 펜테크 이야기 「하는 일」: 공법에 올라가면 바뀌는 한 줄 근거 [숫자, 설명, 작은 글씨]
  const SPEC_FACTS = {
    roofguard: ['15℃', '마감칠(차열)을 한 지붕과 안 한 지붕의 표면 온도 차', '루프가드 · 시험'],
    wallguard: ['8~10년', '외벽을 다시 칠하기까지의 주기', '월터가드 · 재도장 주기'],
    penterguard: ['약 1일', '시공 뒤 차가 다시 다닐 수 있을 때까지 (현장 조건에 따라 다름)', '펜터가드'],
    roadguard: ['특허', '내마모성·차열성 미끄럼방지 포장재', '로드가드 · 환경표지 · 상표'],
    polyurea: ['20~30초', '뿌린 뒤 굳는 시간', '폴리우레아 · 특허 · 환경표지'],
    aireka: ['3단계', '공사 전 · 보수 후 · 준공 후를 같은 기준으로 기록', '에어레카 · 특허']
  };
  // 자주 묻는 질문 14개: [분류, 질문, 답] (앞의 4개는 상담 면에 바로 보인다)
  const FAQ_CATS = { all: '전체', roof: '지붕', wall: '외벽', floor: '바닥', term: '용어' };
  const FAQS = [
    ['roof', '경사진 지붕에도 방수공사를 할 수 있나요?', '네, 가능합니다. 루프가드는 복합시트에 방수재를 충분히 적셔 붙이는 방식이라 평지붕뿐 아니라 경사지붕에도 안정적인 방수층을 만들 수 있습니다. 경사 각도와 지붕 형태, 지금 마감 상태에 따라 방법이 달라지므로 진단 후 정합니다.'],
    ['wall', '작은 균열도 꼭 보수해야 하나요?', '네. 처음에는 머리카락처럼 가늘어도 빗물이 스며들고 얼었다 녹기를 반복하면 빠르게 커집니다. 작을 때 보수하면 공사 범위와 비용을 크게 줄일 수 있습니다.'],
    ['floor', '주차장 바닥 공사 후 언제부터 다닐 수 있나요?', '현장 조건에 따라 다르지만, 보통 사람은 다음 날 오전부터, 차량은 시공 24시간 뒤부터 다닐 수 있습니다. 구간을 나눠 시공해 입주민 불편을 줄입니다.'],
    ['term', '하도·중도·상도가 무엇인가요?', '하도는 바닥면과 방수재가 잘 붙도록 먼저 바르는 바탕칠, 중도는 실제로 물을 막는 가운데 층, 상도는 방수층을 햇빛·마모·오염에서 지키는 마감칠입니다.'],
    ['roof', '기존 방수층을 모두 걷어내야 하나요?', '기존 방수층이 구조적으로 안정되어 있으면 걷어내지 않고 덧씌워 시공할 수 있어, 공사 기간과 폐기물 비용을 줄일 수 있습니다. 다만 심하게 파손되었거나 아래 콘크리트가 약해진 곳은 제거한 뒤 시공합니다.'],
    ['roof', '금속기와가 찌그러졌는데 교체해야 하나요?', '실리콘으로 틈을 막는 것은 응급처치에 그쳐 다시 새는 경우가 많습니다. 루프가드는 복합시트가 기와의 굴곡을 따라 방수층을 만들기 때문에, 기와를 바꾸지 않고도 누수를 해결할 수 있습니다.'],
    ['roof', '단독주택은 직접 시공할 수도 있나요?', '조건에 따라 일부 가능합니다. 지붕 구조가 단순하고 경사가 높지 않으며 누수 원인이 분명한 곳은, 진단 상담과 펜테크의 시공 설명서에 따라 직접 시공하도록 안내해 드립니다. 경사가 높거나 기와처럼 숙련이 필요한 곳은 전문 시공을 권합니다.'],
    ['wall', '실리콘이나 페인트만 발라도 되지 않나요?', '잠깐은 괜찮아 보여도 겉만 막기 때문에 다시 갈라지기 쉽습니다. 균열 안쪽을 보강하고 방수층을 만들어야 누수가 다시 생기지 않습니다.'],
    ['wall', '옥상 난간벽(파라펫)은 외벽인가요?', '외벽처럼 보이지만 빗물이 들어오고 고이는 자리라 지붕에 가까운 부위입니다. 코킹과 수성 도장만으로는 부족하고, 지붕과 같은 기준으로 방수해야 합니다.'],
    ['wall', '드라이비트나 타일 외벽도 방수할 수 있나요?', '누수 원인과 부위에 따라 가능합니다. 기존 무늬와 색상을 최대한 살리는 마감도 고를 수 있으며, 적용 여부는 진단 후 정확히 판단합니다.'],
    ['floor', '지하주차장 공사 냄새 민원이 걱정됩니다', '펜터가드는 시너가 아닌 천연 성분 경화제를 써서, 일반 에폭시·우레탄 바닥 도장보다 작업 중과 작업 후 냄새가 훨씬 적습니다.'],
    ['floor', '겨울에도 시공할 수 있나요?', '혹한기를 빼면, 낮 기온과 바닥 온도 등 조건이 맞을 때 시공할 수 있습니다. 품질을 지킬 수 없는 조건이면 시기를 조정합니다.'],
    ['floor', '폴리우레아는 우레탄·에폭시와 무엇이 다른가요?', '에폭시의 단단함과 우레탄의 늘어나는 성질을 함께 갖춘 소재입니다. 20~30초면 표면이 굳어 공사 기간을 크게 줄일 수 있습니다.'],
    ['term', '함침이 무엇인가요?', '방수재가 시트 안쪽까지 충분히 스며들도록 적시는 공정입니다. 겉만 바르는 것보다 훨씬 오래갑니다.']
  ];
  // 도우미: 부위 → 증상 → 추천 공법
  const PARTS = [['roof', '지붕·옥상'], ['wall', '외벽'], ['parking', '주차장·실내 바닥'], ['road', '도로·보행로']];
  const SYMPTOMS = {
    roof: ['지붕·옥상에 어떤 문제가 있나요?', [['비가 샙니다', '천장에 물자국이 생기거나 물이 떨어져요', 'roofguard'], ['방수층이 들뜨거나 갈라졌어요', '옥상 바닥이 부풀거나 금이 가 있어요', 'roofguard'], ['여름에 꼭대기 층이 너무 덥습니다', '햇빛을 받아 지붕이 뜨거워요', 'roofguardHeat'], ['급하게 보수하고 빨리 써야 해요', '공사 기간을 줄여야 해요', 'polyureaRoof']]],
    wall: ['외벽에 어떤 문제가 있나요?', [['외벽에 금이 갔어요', '가는 실금부터 큰 균열까지', 'wallguard'], ['외벽으로 물이 스며듭니다', '창가나 벽에 물자국·곰팡이가 생겨요', 'wallguard'], ['마감재가 들뜨거나 떨어집니다', 'ALC·타일·드라이비트 외벽', 'wallguard'], ['높은 외벽이라 어디가 문제인지 모르겠어요', '고층 아파트 외벽', 'aireka']]],
    parking: ['주차장·실내 바닥에 어떤 문제가 있나요?', [['바닥이 닳고 먼지가 납니다', '콘크리트 바닥이 갈려 나와요', 'penterguard'], ['타이어 소리가 크고 미끄럽습니다', '회전하거나 멈출 때 미끄러워요', 'penterguard'], ['공사 냄새 민원이 걱정됩니다', '입주민 공간·상가가 가까워요', 'penterguard'], ['공사 기간을 최대한 줄여야 해요', '오래 막아 둘 수 없어요', 'polyureaFloor']]],
    road: ['도로·보행로에 어떤 문제가 있나요?', [['비 오는 날 미끄럽습니다', '경사로·보행로·교차로', 'roadguard'], ['눈에 띄는 안전 표시가 필요해요', '어린이·노인 보호구역, 글자·무늬 표시', 'roadguardSign']]]
  };
  // [공법, 상담 항목, 공법 면, 설명, 특징]
  const RESULTS = {
    roofguard: ['루프가드', 'roof', 'roofguard', '시트에 방수제를 충분히 적셔 지붕 전체를 한 겹의 방수층으로 덮습니다. 기존 방수층이 안정적이면 걷어내지 않고 덧씌울 수 있습니다.', ['7단계 공정', '햇빛 열 반사 마감', '슬라브·슁글·기와·칼라강판']],
    roofguardHeat: ['루프가드', 'roof', 'roofguard', '마지막 칠이 햇빛 열을 반사합니다. 시험에서 마감한 지붕과 안 한 지붕의 표면 온도가 15℃ 차이 났습니다.', ['표면 온도 15℃ 차 (시험)', '방수와 함께']],
    polyureaRoof: ['폴리우레아', 'polyurea', 'polyurea', '뿌리면 20~30초 만에 굳어 이음새 없는 방수막이 됩니다. 급하게 보수해야 하는 현장에 맞습니다.', ['20~30초 경화', '이음새 없는 방수막']],
    polyureaFloor: ['폴리우레아', 'polyurea', 'polyurea', '뿌리면 20~30초 만에 굳어 통행을 빨리 다시 열 수 있습니다.', ['20~30초 경화', '빠른 통행 재개']],
    wallguard: ['월터가드', 'wall', 'wallguard', '틈을 메우고 시트로 보강한 뒤 방수 페인트로 마감합니다. 겉만 칠하는 도장과 달리 균열 안쪽까지 보강합니다.', ['재도장 주기 8~10년', 'ALC·적벽돌·타일·드라이비트']],
    aireka: ['에어레카', 'aireka', 'aireka', '드론으로 외벽을 찍고 AI가 균열의 위치·폭·길이·면적을 찾아 기록합니다.', ['드론 촬영', 'AI 균열 분석', '공사 전 · 보수 후 · 준공 후']],
    penterguard: ['펜터가드', 'parking', 'penterguard', '냄새가 적은 바닥재를 덧입혀 마모·먼지·미끄럼을 줄입니다. 약 하루 뒤 차가 다닐 수 있습니다(현장 조건에 따라 다름).', ['냄새 적음', '약 1일 후 차량 통행']],
    roadguard: ['로드가드', 'road', 'roadguard', '작은 골재를 섞은 포장재를 입혀, 젖은 노면에서도 마찰력을 지킵니다.', ['미끄럼방지 포장', '보행로·경사로·교차로']],
    roadguardSign: ['로드가드', 'road', 'roadguard', '선명한 색의 미끄럼방지 포장으로 글자·기호·무늬를 바닥에 직접 표시합니다.', ['선명한 색상', '어린이·노인 보호구역']]
  };

  /* ---------- 작은 도구 ---------- */
  const $ = (s) => document.querySelector(s);
  const ATTRS = /^(data-|aria-)|^(for|role|type|name|value|href|target|rel|src|alt|width|height|loading|placeholder|inputmode|autocomplete|maxlength|rows|id)$/;
  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (ATTRS.test(k)) n.setAttribute(k, v);
      else n[k] = v;
    });
    n.append(...kids.filter((x) => x !== null && x !== undefined && x !== false));
    return n;
  };
  // 회전: 처음에는 꺼 둔다(어지럽지 않게). 「회전 켜기 · 끄기」로 고른 값이 있으면 그것을 따른다
  const MOTION_KEY = 'pentech-motion';
  const savedMotion = (() => { try { return localStorage.getItem(MOTION_KEY); } catch (e) { return null; } })();
  let reduce = savedMotion ? savedMotion === 'calm' : true;
  document.documentElement.classList.toggle('calm', reduce);
  // 기기의 움직임 줄이기 설정: 회전과 따로, 창이 열리는 효과 · 사진이 날아가는 효과 같은 다른 움직임을 모두 끈다
  const stillMQ = matchMedia('(prefers-reduced-motion: reduce)');
  let still = stillMQ.matches;
  document.documentElement.classList.toggle('still', still);
  stillMQ.addEventListener('change', (e) => { still = e.matches; document.documentElement.classList.toggle('still', still); });
  const narrow = matchMedia('(max-width: 760px)');
  const ease = (x) => x * x * (3 - 2 * x);
  const yt = (id) => `https://www.youtube.com/watch?v=${id}`;
  const thumb = (id, q = 'mqdefault') => `https://i.ytimg.com/vi/${id}/${q}.jpg`;
  const newWin = () => el('span', { class: 'sr-only', text: ' (새 창)' });

  // 단추 묶음: 하나를 누르면 그 단추만 눌린 상태
  function seg(box, items, current, onPick) {
    const btns = items.map(([key, label, count]) => {
      const b = el('button', { type: 'button', 'aria-pressed': String(key === current) }, label, count === undefined ? null : el('small', { text: count }));
      b.addEventListener('click', () => { btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); onPick(key); });
      return b;
    });
    box.replaceChildren(...btns);
    onPick(current);
  }

  // 쪽 나누기: 이전 · 1 2 3 · 다음. 누른 뒤에는 지금 쪽 번호에 머문다
  function pager(nav, total, per, at, onPage) {
    const pages = Math.ceil(total / per);
    nav.hidden = pages < 2;
    const name = nav.getAttribute('aria-label');
    const go = (k) => {
      if (k < 0 || k >= pages || k === at) return;
      onPage(k);
      const cur = [...document.querySelectorAll('nav.pager')].find((x) => x.getAttribute('aria-label') === name);
      if (cur && cur.querySelector('[aria-current="page"]')) cur.querySelector('[aria-current="page"]').focus();
    };
    const btn = (label, k, props) => el('button', { type: 'button', text: label, onclick: () => go(k), ...props });
    // 쪽이 많으면 지금 쪽 둘레의 번호만 보이고(휴대폰 3개 · 컴퓨터 5개) 뒤에 전체 쪽 수를 적는다
    const span = narrow.matches ? 3 : 5;
    const from = pages <= span ? 0 : Math.max(0, Math.min(pages - span, at - Math.floor(span / 2)));
    const count = Math.min(pages, span);
    nav.replaceChildren(
      btn('이전', at - 1, { 'aria-disabled': String(at === 0) }),
      ...Array.from({ length: count }, (_, n) => from + n).map((k) => btn(String(k + 1), k, k === at ? { 'aria-current': 'page', 'aria-label': `${k + 1}쪽, 지금 쪽` } : { 'aria-label': `${k + 1}쪽` })),
      ...(pages > span ? [el('span', { text: `/ ${pages}`, 'aria-label': `모두 ${pages}쪽` })] : []),
      btn('다음', at + 1, { 'aria-disabled': String(at === pages - 1) }));
  }

  // 칸에 들어가는 만큼씩 쪽을 나눈다. 화면이 낮거나 글자를 키워도 길게 스크롤하지 않고 「이전 · 1 2 3 · 다음」으로 넘긴다
  // room: 줄이 놓이는 칸 · items: 줄(또는 묶음) · nav: 쪽 단추 자리 · onShow(첫 줄 번호) · startAt: 처음 보일 줄 · outer: 크기를 지켜볼 상자
  let lastFit = null;
  function fitPages(room, items, nav, onShow, startAt, outer) {
    let starts = [0];
    let want = startAt || 0;
    const show = (p) => {
      const from = starts[p];
      const to = p + 1 < starts.length ? starts[p + 1] : items.length;
      items.forEach((x, k) => { x.hidden = k < from || k >= to; });
      room.scrollTop = 0;
      want = from;
      pager(nav, starts.length, 1, p, show);
      if (onShow) onShow(from);
    };
    const measure = () => {
      if (!room.isConnected || !outer.clientHeight) return;
      // 쪽 단추 자리를 먼저 둔 채로 칸 높이를 잰다
      nav.hidden = false;
      if (!nav.firstChild) pager(nav, 2, 1, 0, () => {});
      items.forEach((x) => { x.hidden = false; });
      const roomH = room.clientHeight;
      starts = [0];
      let top = items.length ? items[0].offsetTop : 0;
      items.forEach((x, k) => {
        if (k > 0 && x.offsetTop + x.offsetHeight - top > roomH) { starts.push(k); top = x.offsetTop; }
      });
      let p = 0;
      starts.forEach((st, i) => { if (st <= want) p = i; });
      show(p);
    };
    const ro = new ResizeObserver(() => {
      if (!room.isConnected) { ro.disconnect(); return; }
      measure();
    });
    ro.observe(outer);
    lastFit = measure;
  }

  /* =========================================================
     육면체 무대
     ========================================================= */
  const run = $('#run');
  const stage = $('#stage');
  const scenes = [...document.querySelectorAll('.scene')];
  const N = scenes.length;
  const catOf = (sc) => CATS.findIndex(([key]) => key === sc.dataset.cat);
  const indexOf = (id) => scenes.findIndex((sc) => sc.id === id);
  let front = 0;
  let jumping = false;

  // 카테고리 띠: 늘 그 자리, 밑줄만 지금 카테고리로 움직인다
  const strip = $('#strip');
  const mark = $('#strip-mark');
  const stripBtns = CATS.map(([key, name, short, note]) => {
    const b = el('button', { type: 'button', 'aria-label': name },
      el('b', {}, el('span', { class: 'lg', text: name }), el('span', { class: 'sh', text: short })),
      el('small', { text: note }));
    b.addEventListener('click', () => jumpTo(scenes.findIndex((sc) => sc.dataset.cat === key)));
    strip.append(b);
    return b;
  });
  function setStrip(ca, cb, t) {
    const A = stripBtns[ca];
    const B = stripBtns[cb];
    const x = A.offsetLeft + (B.offsetLeft - A.offsetLeft) * t;
    const w = A.offsetWidth + (B.offsetWidth - A.offsetWidth) * t;
    mark.style.transform = `translateX(${x.toFixed(1)}px) scaleX(${(w / 100).toFixed(4)})`;
    const on = t < 0.5 ? ca : cb;
    stripBtns.forEach((btn, k) => {
      btn.classList.toggle('on', k === on);
      if (k === on) btn.setAttribute('aria-current', 'true'); else btn.removeAttribute('aria-current');
    });
  }

  // 면마다 「다음」 알림
  scenes.forEach((sc, k) => {
    const next = scenes[(k + 1) % N];
    const side = next.dataset.cat !== sc.dataset.cat;
    const label = side ? CATS[catOf(next)][1] : next.dataset.name;
    const b = el('button', { type: 'button', class: side ? 'sc-next to-cat' : 'sc-next' }, el('span', { class: 'nx-pre', text: '다음 · ' }), label, el('i', { 'aria-hidden': 'true', text: side ? '→' : '↓' }));
    b.addEventListener('click', () => jumpTo((k + 1) % N, true));
    sc.append(b);
  });

  // 단계 점
  const dotsBox = $('#dots');
  let dotsCat = '';
  function drawDots(sc) {
    const cat = sc.dataset.cat;
    const list = scenes.filter((s) => s.dataset.cat === cat);
    if (cat !== dotsCat) {
      dotsCat = cat;
      // 점을 가리키거나 포커스하면 옆에 면 이름이 나오고, 누르면 그 면으로 간다
      dotsBox.replaceChildren(...(list.length > 1 ? list.map((s) => {
        const k = scenes.indexOf(s);
        return el('button', { type: 'button', class: 'dot', onclick: () => jumpTo(k, k > front) }, el('i', { 'aria-hidden': 'true' }), el('span', { text: s.dataset.name }));
      }) : []));
    }
    [...dotsBox.children].forEach((d, k) => {
      const on = list[k] === sc;
      d.classList.toggle('on', on);
      if (on) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
  }

  // 두 면(a → b)을 t(0~1)만큼 돌린 모습. 같은 카테고리면 위아래로, 다르면 옆으로.
  function paint(ai, bi, t, fwd) {
    const a = scenes[ai];
    const b = bi === null ? null : scenes[bi];
    const showB = Boolean(b) && t > 0;
    const sideways = Boolean(b) && b.dataset.cat !== a.dataset.cat;
    const dir = b && bi < ai && !fwd ? -1 : 1;
    const d = (sideways ? stage.clientWidth : stage.clientHeight) / 2;
    const ang = t * 90 * dir;
    const s = 1 - 0.22 * Math.sin(Math.PI * t);
    const pre = `scale(${s.toFixed(4)}) translateZ(${-d}px)`;

    scenes.forEach((sc) => {
      sc.classList.toggle('over', reduce && showB && sc === b);
      sc.classList.toggle('under', reduce && showB && sc === a);
      if (sc === a || (showB && sc === b)) return;
      sc.classList.remove('vis');
      sc.style.transform = '';
    });
    a.classList.add('vis');
    if (reduce) {
      // 회전 끄기: 돌지 않고, 다음 면이 조금 올라오며 앞 면 위에 한 겹 덮인다 (모양은 style.css 의 .over)
      a.style.transform = '';
      if (showB) { b.style.transform = ''; b.style.setProperty('--t', t.toFixed(3)); a.style.setProperty('--t', t.toFixed(3)); }
    } else if (sideways) {
      a.style.transform = `${pre} rotateY(${-ang}deg) translateZ(${d}px)`;
      if (showB) b.style.transform = `${pre} rotateY(${-ang}deg) rotateY(${90 * dir}deg) translateZ(${d}px)`;
    } else {
      a.style.transform = `${pre} rotateX(${ang}deg) translateZ(${d}px)`;
      if (showB) b.style.transform = `${pre} rotateX(${ang}deg) rotateX(${-90 * dir}deg) translateZ(${d}px)`;
    }
    if (showB) b.classList.add('vis');

    const f = showB && t >= 0.5 ? b : a;
    front = scenes.indexOf(f);
    scenes.forEach((sc) => { sc.inert = sc !== f; });
    document.body.dataset.tone = f.dataset.tone || 'dark';
    document.body.dataset.face = f.id;
    // 첫 면에 멈춰 있을 때만 로고 판을 둔다 (돌기 시작하면 사라진다)
    document.body.toggleAttribute('data-start', (ai === 0 && (!showB || t < 0.04)) || (bi === 0 && t > 0.96));
    setStrip(catOf(a), b ? catOf(b) : catOf(a), b ? t : 0);
    drawDots(f);
  }

  // 스크롤 한 칸(면 하나)의 길이. 마지막 면 뒤에 한 칸을 더 두어 첫 면으로 돌아간다
  const unit = () => (document.documentElement.scrollHeight - innerHeight) / N;

  // 스크롤 → 지금 면(i)과 다음 면 사이 진행. 면마다 앞 35%는 멈춰 읽는 구간
  function render() {
    if (jumping) return;
    const pos = Math.min(N, Math.max(0, scrollY / unit()));
    // 맨 끝까지 내리면 (상담 → 펜테크로 다 돈 뒤) 스크롤 자리를 첫 면으로 옮긴다
    if (pos > N - 0.5 && Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 2) {
      document.documentElement.classList.add('jumping');
      scrollTo({ top: 0, behavior: 'instant' });
      paint(0, 1, 0, true);
      requestAnimationFrame(() => { document.documentElement.classList.remove('jumping'); render(); });
      return;
    }
    const i = Math.min(N - 1, Math.floor(pos));
    // 회전 끄기에서는 겹치는 구간을 짧게(40~70%) 두어 두 면의 글자가 오래 겹쳐 보이지 않게 한다
    const t = reduce ? ease(Math.min(1, Math.max(0, (pos - i - 0.4) / 0.3))) : ease(Math.min(1, Math.max(0, (pos - i - 0.35) / 0.65)));
    paint(i, (i + 1) % N, t, true);
    syncAddr();
    // 첫 면에서 조금이라도 내리면 로고 판을 걷는다
    if (pos > 0.03 && pos < N - 0.03) document.body.removeAttribute('data-start');
  }

  // 면마다 주소: 보이는 면이 바뀌면 주소 끝을 바꿔 둔다 (「뒤로」 기록은 쌓지 않는다)
  const addrOf = (k) => (FACE_ADDR[scenes[k].id] ? `#${FACE_ADDR[scenes[k].id]}` : '');
  const faceOfAddr = (hash) => { const id = Object.keys(FACE_ADDR).find((key) => `#${FACE_ADDR[key]}` === hash); return id ? indexOf(id) : (hash ? -1 : 0); };
  const urlOf = (k) => location.pathname + location.search + addrOf(k);
  // 처음 주소에서 시작 면을 읽기 전까지는 주소를 건드리지 않는다
  let booting = true;
  function syncAddr() {
    if (booting || jumping || location.hash === addrOf(front)) return;
    history.replaceState(null, '', urlOf(front));
  }

  // 누르면 쪽을 옮기지 않고 육면체가 돌아 그 면으로 간다 (스크롤 자리는 바로 옮겨 둔다)
  // 누른 이동은 「뒤로」 기록에 남긴다. fromHistory: 「뒤로 · 앞으로」로 온 이동이라 기록을 더 남기지 않는다
  function jumpTo(target, fwd, fromHistory) {
    if (target < 0 || target >= N) return;
    if (!fromHistory && target !== front) history.pushState(null, '', urlOf(target));
    if (reduce) {
      scrollTo({ top: Math.round(target * unit()), behavior: 'instant' });
      render();
      const h = scenes[target].querySelector('h1, h2');
      if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
      return;
    }
    const top = Math.round(target * unit());
    const from = front;
    if (from === target) { scrollTo({ top, behavior: 'smooth' }); return; }
    jumping = true;
    document.documentElement.classList.add('jumping');
    scrollTo({ top, behavior: 'instant' });
    const start = performance.now();
    const dur = scenes[from].dataset.cat === scenes[target].dataset.cat ? 800 : 1000;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      paint(from, target, ease(p), fwd);
      if (p < 1) { requestAnimationFrame(step); return; }
      jumping = false;
      document.documentElement.classList.remove('jumping');
      render();
      const h = scenes[target].querySelector('h1, h2');
      if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    };
    requestAnimationFrame(step);
  }

  run.style.setProperty('--n', N + 1);
  [...scenes, null].forEach((_, k) => { const s = el('span', { class: 'snap' }); s.style.setProperty('--k', k); run.append(s); });
  let frame = 0;
  addEventListener('scroll', () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(render); }, { passive: true });
  addEventListener('resize', render);

  // 회전 끄기: 면마다 멈춰 선다. 면 길이의 30%보다 덜 움직이면 그 면으로 돌아가고, 더 가면 다음(앞) 면에 선다
  let anchor = 0;
  let settleWait = 0;
  function settle() {
    if (!reduce || jumping) return;
    const pos = scrollY / unit();
    if (Math.abs(pos - Math.round(pos)) < 0.003) { anchor = Math.round(pos) % N; return; }
    const d = pos - anchor;
    let target = anchor;
    if (d > 0.3) target = Math.floor(pos + 0.7);
    else if (d < -0.3) target = Math.ceil(pos - 0.7);
    target = Math.max(0, Math.min(N, target));
    scrollTo({ top: Math.round(target * unit()), behavior: 'smooth' });
  }
  if ('onscrollend' in window) addEventListener('scrollend', settle);
  else addEventListener('scroll', () => { clearTimeout(settleWait); settleWait = setTimeout(settle, 180); }, { passive: true });
  // 화살표 키는 한 번에 한 면씩 (조금씩 움직이면 제자리로 돌아오므로)
  addEventListener('keydown', (e) => {
    if (!reduce || jumping || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    if (e.target.closest('input, textarea, select, dialog, [contenteditable]') || document.querySelector('dialog[open]')) return;
    e.preventDefault();
    const target = Math.max(0, Math.min(N, anchor + (e.key === 'ArrowDown' ? 1 : -1)));
    scrollTo({ top: Math.round(target * unit()), behavior: 'smooth' });
  });

  // 「회전 끄기 · 켜기」: 스크롤 자리는 그대로, 보던 면에 머문 채 넘어가는 모습만 바꾼다
  const motionBtn = $('#motion');
  const motionText = $('#motion-t');
  function setMotion(calm) {
    reduce = calm;
    document.documentElement.classList.toggle('calm', calm);
    motionText.textContent = calm ? '회전 켜기' : '회전 끄기';
    render();
  }
  motionBtn.addEventListener('click', () => {
    setMotion(!reduce);
    try { localStorage.setItem(MOTION_KEY, reduce ? 'calm' : 'move'); } catch (e) { /* 저장할 수 없으면 이번에만 바꾼다 */ }
  });
  setMotion(reduce);
  document.fonts.ready.then(render);

  // 주소로 열기: 즐겨찾기나 링크의 주소 끝(#aireka)이 가리키는 면에서 시작한다
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const startFace = faceOfAddr(location.hash);
  booting = false;
  if (startFace > 0) {
    anchor = startFace;
    scrollTo({ top: Math.round(startFace * unit()), behavior: 'instant' });
    render();
  } else if (startFace < 0) {
    history.replaceState(null, '', urlOf(0));
  }
  // 「뒤로 · 앞으로」나 주소창에서 주소 끝을 바꾸면 그 면으로 간다
  addEventListener('popstate', () => {
    const k = Math.max(0, faceOfAddr(location.hash));
    if (k !== front) jumpTo(k, k > front, true);
  });

  // 면 내용이 화면보다 길면(창이 낮거나 글자를 크게 키웠을 때) 내용을 그만큼만 줄여 머리글 · 띠 · 아래 버튼과 겹치지 않게 한다
  function fitFaces() {
    scenes.forEach((sc) => {
      const box = sc.querySelector('.sc-in');
      if (!box) return;
      box.style.setProperty('--fit', '1');
      const kids = [...box.children].filter((k) => k.offsetHeight > 0);
      if (!kids.length) return;
      const cs = getComputedStyle(box);
      const room = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const first = kids[0];
      const last = kids[kids.length - 1];
      const need = last.offsetTop + last.offsetHeight + parseFloat(getComputedStyle(last).marginBottom) - first.offsetTop + parseFloat(getComputedStyle(first).marginTop);
      if (need <= room + 1) return;
      const f = Math.max(0.7, room / need);
      box.style.setProperty('--fit', f.toFixed(3));
      // 줄이면 줄바꿈도 줄어 자리가 남는다. 돌고 있지 않은 면은 넘치지 않는 데까지 다시 키운다 (반씩 좁혀 찾기)
      if (sc.style.transform) return;
      const fits = (x) => {
        box.style.setProperty('--fit', x.toFixed(3));
        return kids[kids.length - 1].getBoundingClientRect().bottom - kids[0].getBoundingClientRect().top <= room;
      };
      let lo = f;
      let hi = 1;
      for (let n = 0; n < 6; n += 1) { const mid = (lo + hi) / 2; if (fits(mid)) lo = mid; else hi = mid; }
      box.style.setProperty('--fit', lo.toFixed(3));
    });
  }
  let fitWait = 0;
  const refit = () => { clearTimeout(fitWait); fitWait = setTimeout(fitFaces, 60); };
  addEventListener('resize', refit);
  document.fonts.ready.then(refit);
  // 면 안의 거르기 · 지역 목록 · 사진이 바뀌면 다시 잰다
  stage.addEventListener('click', refit);
  stage.addEventListener('load', refit, true);
  refit();

  /* =========================================================
     면 안의 내용
     ========================================================= */
  // 시공 순서: 단계를 누르면 사진과 설명이 바뀐다
  document.querySelectorAll('[data-proc]').forEach((fig) => {
    const [folder, steps] = PROCESSES[fig.dataset.proc];
    const img = el('img', { alt: '', width: 600, height: 450, loading: 'lazy' });
    const cap = el('figcaption');
    const row = el('div', { class: 'proc-steps', role: 'group', 'aria-label': '시공 순서' });
    let at = 0;
    const prev = el('button', { type: 'button', class: 'pn', 'aria-label': '이전 단계', text: '←' });
    const next = el('button', { type: 'button', class: 'pn', 'aria-label': '다음 단계', text: '→' });
    const where = el('span', { class: 'pn-at', 'aria-hidden': 'true' });
    const btns = steps.map(([, label], k) => el('button', { type: 'button', class: 'st', text: label, onclick: () => show(k) }));
    function show(k) {
      if (k < 0 || k >= steps.length) return;
      at = k;
      const [no, label, text] = steps[k];
      img.src = `${STEP_ROOT}${folder}/step_${no}.webp`;
      img.alt = `${label} ${text}`;
      cap.replaceChildren(el('b', { text: label }), text, el('span', { class: 'sr-only', text: ` (${k + 1} / ${steps.length})` }));
      btns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === k)));
      prev.setAttribute('aria-disabled', String(k === 0));
      next.setAttribute('aria-disabled', String(k === steps.length - 1));
      where.textContent = `${k + 1} / ${steps.length}`;
    }
    prev.addEventListener('click', () => show(at - 1));
    next.addEventListener('click', () => show(at + 1));
    row.append(prev, ...btns, where, next);
    fig.append(img, cap, row);
    show(0);
  });

  const partItems = (keys, count) => keys.map((k) => [k, PART_NAMES[k], count ? count(k) : undefined]);
  const photoItems = (list) => list.map(([p, method, place, path]) => ({ src: PHOTO_ROOT + path, alt: `${place} ${method} 시공 현장`, cap: place, sub: `${PART_NAMES[p]} · ${method}`, w: 378, h: 272 }));

  // 시공 사례 면: 사진 8장, 누르면 크게 보기
  const phGrid = $('#ph-grid');
  const phAll = $('#ph-all');
  seg($('#ph-seg'), partItems(['all', 'roof', 'wall', 'floor']), 'all', (part) => {
    const list = PHOTOS.filter((p) => part === 'all' || p[0] === part);
    const shown = list.slice(0, 8);
    phGrid.replaceChildren(...shown.map(([p, method, place, path], i) => {
      const img = el('img', { src: PHOTO_ROOT + path, alt: '', width: 378, height: 272, loading: 'lazy' });
      const b = el('button', { type: 'button', 'aria-label': `${place} · ${PART_NAMES[p]} · ${method} 크게 보기` }, img,
        el('span', { 'aria-hidden': 'true' }, el('small', { text: `${PART_NAMES[p]} · ${method}` }), place));
      b.addEventListener('click', () => openLB(photoItems(list), i, img, b));
      return el('li', {}, b);
    }));
    $('#ph-all-t').textContent = `${part === 'all' ? '' : PART_NAMES[part] + ' '}사진 ${list.length}장 모두 보기`;
    phAll.dataset.part = part;
  });

  // 옥상남TV 면 1: 부위별 대표 영상
  const tv = $('#tv');
  seg($('#tv-seg'), partItems(['roof', 'wall', 'floor']), 'roof', (part) => {
    const [first, ...rest] = VIDEOS[part];
    const main = el('a', { class: 'tv-main', href: yt(first[0]), target: '_blank', rel: 'noopener' },
      el('img', { src: thumb(first[0], 'hqdefault'), alt: '', width: 480, height: 360 }),
      el('i', { class: 'tv-play', 'aria-hidden': 'true' }),
      el('span', {}, el('small', { text: first[1] }), first[2], newWin()));
    const list = el('ul', { class: 'tv-list' }, ...rest.map(([id, tag, name]) =>
      el('li', {}, el('a', { href: yt(id), target: '_blank', rel: 'noopener' },
        el('img', { src: thumb(id), alt: '', width: 320, height: 180, loading: 'lazy' }),
        el('span', {}, el('small', { text: tag }), name, newWin())))));
    tv.replaceChildren(main, list);
  });

  // 옥상남TV 면 2: 분류별 묶음. 누르면 그 묶음이 펼쳐진 영상 창
  const groupCount = (part) => VIDEO_GROUPS.filter((g) => g[0] === part).length;
  seg($('#vg-seg'), partItems(['roof', 'wall', 'floor'], (k) => `${groupCount(k)}묶음`), 'roof', (part) => {
    $('#vg-grid').replaceChildren(...VIDEO_GROUPS.map((g, gi) => [g, gi]).filter(([g]) => g[0] === part).map(([[, name, method, vids], gi]) =>
      el('li', {}, el('button', { type: 'button', class: 'vg-card', 'data-viewer': 'videos', 'data-part': part, 'data-group': gi },
        el('img', { src: thumb(vids[0][0]), alt: '', width: 320, height: 180, loading: 'lazy' }),
        el('span', {}, el('b', { text: name }), el('small', { text: `${method} · 영상 ${vids.length}개` }))))));
  });

  // 회사 면: 증서 몇 장
  $('#certs').append(...[0, 12, 5, 14, 17].map((k) => el('li', {}, el('img', { src: CERT_ROOT + CERTS[k][2], alt: CERTS[k][1], width: 300, height: 420, loading: 'lazy' }))));

  // 협약사 칸 지도: 지역을 누르면 제목 자리에 그 지역 협약사 목록이 열리고, 「협약 문의」는 아래로 비켜난다
  const TOTAL = Object.values(PARTNERS).reduce((sum, list) => sum + list.length, 0);
  const pScene = $('#p-map');
  const pHome = $('#p-home');
  const pActs = $('#p-acts');
  const pRegion = el('div', { class: 'p-region', hidden: true });
  $('#p-view').append(pRegion);
  $('#p-total').textContent = TOTAL;
  const mapBtns = {};
  $('#map').append(...REGIONS.map(([name, c, r]) => {
    const n = (PARTNERS[name] || []).length;
    const kids = [el('span', { text: name }), el('b', {}, String(n), el('span', { class: 'sr-only', text: '곳' }))];
    const inner = n ? el('button', { type: 'button', 'aria-pressed': 'false', 'aria-controls': 'p-view', onclick: () => showRegion(pScene.dataset.region === name ? '' : name) }, ...kids) : el('div', {}, ...kids);
    if (n) mapBtns[name] = inner;
    const li = el('li', { class: n === 0 ? 'zero' : (n >= 20 ? 'hot' : '') }, inner);
    li.style.setProperty('--c', c);
    li.style.setProperty('--r', r);
    return li;
  }));
  function showRegion(name, page = 0) {
    const from = pActs.getBoundingClientRect().top;
    pScene.dataset.region = name;
    pScene.classList.toggle('picked', Boolean(name));
    if (name) {
      const list = PARTNERS[name];
      const per = narrow.matches ? 6 : 10;
      const nav = el('nav', { class: 'pager', 'aria-label': `${name} 협약사 쪽` });
      pRegion.replaceChildren(
        el('button', { type: 'button', class: 'p-back', text: `← 전국 ${TOTAL}곳`, onclick: () => { showRegion(''); mapBtns[name].focus(); } }),
        el('h3', { id: 'p-region-h' }, name, el('span', { text: `협약사 ${list.length}곳` })),
        el('ul', { class: 'p-list', 'aria-labelledby': 'p-region-h' }, ...list.slice(page * per, page * per + per).map(([co, gu], i) => {
          const li = el('li', {}, co, el('small', { text: gu }));
          li.style.setProperty('--i', i);
          return li;
        })),
        nav);
      pager(nav, list.length, per, page, (k) => showRegion(name, k));
    }
    pHome.hidden = Boolean(name);
    pRegion.hidden = !name;
    Object.entries(mapBtns).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === name)));
    const dy = from - pActs.getBoundingClientRect().top;
    if (!still && Math.abs(dy) > 1) pActs.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.2, .7, .2, 1)' });
  }

  // 상담 면의 항목 단추
  $('#topics').append(...TOPICS.map(([key, name, note]) =>
    el('li', {}, el('button', { type: 'button', 'data-ask': key }, el('b', { text: name }), el('small', { text: note })))));

  // 자주 묻는 질문: 하나만 열어 둔다
  const faqItem = ([cat, q, a], tag) => el('details', {}, el('summary', {}, tag ? el('small', { text: FAQ_CATS[cat] }) : null, q), el('p', { text: a }));
  const oneOpen = (box) => box.addEventListener('toggle', (e) => {
    if (e.target.open) box.querySelectorAll('details').forEach((o) => { if (o !== e.target) o.open = false; });
  }, true);
  $('#faq').append(...FAQS.slice(0, 4).map((f) => faqItem(f)));
  oneOpen($('#faq'));

  /* =========================================================
     전체 화면 창 (사진·영상 모두 보기 · 펜테크 이야기)
     ========================================================= */
  let opener = null;
  function openWin(dlg, from) {
    opener = from || document.activeElement;
    if (!dlg.open) dlg.showModal();
    dlg.focus();
    if (!still) {
      dlg.classList.remove('opening');
      void dlg.offsetWidth;
      dlg.classList.add('opening');
      clearTimeout(dlg.openTimer);
      dlg.openTimer = setTimeout(() => dlg.classList.remove('opening'), 1200);
    }
  }
  [$('#viewer'), $('#story')].forEach((dlg) => {
    dlg.addEventListener('close', () => {
      dlg.classList.remove('opening');
      stopHalo();
      if (opener && opener.isConnected && !opener.closest('.scene[inert]')) opener.focus({ preventScroll: true });
    });
    // Esc: 크게 보기가 열려 있으면 그것만 닫는다
    dlg.addEventListener('cancel', (e) => { if (!lb.hidden) { e.preventDefault(); closeLB(); } });
  });

  /* ---------- 크게 보기 ---------- */
  const lbImg = el('img', { alt: '' });
  const lbFig = el('figure', { class: 'lb-fig' });
  const lbCap = el('p', { class: 'lb-cap' });
  const lbCount = el('p', { class: 'lb-count', 'aria-live': 'polite' });
  const lbClose = el('button', { type: 'button', class: 'btn btn-line lb-close', text: '닫기' });
  const lbPrev = el('button', { type: 'button', class: 'lb-nav lb-prev', 'aria-label': '이전', text: '←' });
  const lbNext = el('button', { type: 'button', class: 'lb-nav lb-next', 'aria-label': '다음', text: '→' });
  lbFig.append(lbImg, lbCap);
  const lb = el('div', { class: 'lb', role: 'dialog', 'aria-modal': 'true', 'aria-label': '크게 보기', hidden: true },
    el('div', { class: 'lb-top' }, lbCount, lbClose), lbFig, lbPrev, lbNext);
  document.body.append(lb);
  let lbItems = [];
  let lbAt = 0;
  let lbBack = null;
  function lbShow(k) {
    lbAt = (k + lbItems.length) % lbItems.length;
    const it = lbItems[lbAt];
    lbImg.src = it.src;
    lbImg.alt = it.alt;
    lbImg.width = it.w;
    lbImg.height = it.h;
    lbImg.style.setProperty('--ar', (it.w / it.h).toFixed(3));
    lbFig.classList.toggle('cert', Boolean(it.cert));
    lbCap.replaceChildren(it.cap, el('small', { text: it.sub }));
    lbCount.textContent = `${lbAt + 1} / ${lbItems.length}`;
  }
  function openLB(items, k, fromImg, back) {
    lbItems = items;
    lbBack = back || document.activeElement;
    (document.querySelector('dialog.win[open]') || document.querySelector('dialog.drawer[open]') || document.body).append(lb);
    lb.hidden = false;
    lbShow(k);
    lbClose.focus();
    // 누른 사진 자리에서 커지며 열린다
    if (!still && fromImg) {
      const a = fromImg.getBoundingClientRect();
      const b = lbImg.getBoundingClientRect();
      if (a.width && b.width) {
        lbImg.animate([
          { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, transformOrigin: '0 0' },
          { transform: 'none', transformOrigin: '0 0' }
        ], { duration: 480, easing: 'cubic-bezier(.2,.7,.2,1)' });
      }
    }
  }
  function closeLB() {
    lb.hidden = true;
    if (lbBack && lbBack.isConnected) lbBack.focus({ preventScroll: true });
  }
  lbClose.addEventListener('click', closeLB);
  lbPrev.addEventListener('click', () => lbShow(lbAt - 1));
  lbNext.addEventListener('click', () => lbShow(lbAt + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target === lbFig) closeLB(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); lbShow(lbAt - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); lbShow(lbAt + 1); }
    else if (e.key === 'Escape' && lb.parentElement === document.body) closeLB();
  });

  /* ---------- 사진·영상 모두 보기 ---------- */
  const viewer = $('#viewer');
  const vwTitle = $('#vw-title');
  const vwCount = $('#vw-count');
  const vwTools = $('#vw-tools');
  const vwBody = $('#vw-body');
  const vs = { kind: 'photos', part: 'all', method: '', mode: narrow.matches ? 'list' : 'halo', group: -1 };

  function openViewer(kind, opts, from) {
    Object.assign(vs, { kind, part: opts.part || 'all', method: opts.method || '', group: opts.group === undefined ? -1 : Number(opts.group) });
    // 시공 사례 면에서 열면, 면에 보이던 사진들이 날아가 고리 자리에 앉는다
    const fly = kind === 'photos' && !vs.method && from && from.id === 'ph-all'
      ? [...phGrid.querySelectorAll('img')].map((img) => ({ src: img.currentSrc || img.src, r: img.getBoundingClientRect() })).filter((f) => f.r.width > 0)
      : null;
    drawViewer();
    openWin(viewer, from);
    if (lastFit) lastFit();
    if (halo && halo.intro) halo.intro(fly);
  }
  function drawViewer() {
    stopHalo();
    lastFit = null;
    if (vs.kind === 'photos') {
      vwTitle.textContent = '현장 사진';
      const list = PHOTOS.filter((p) => (vs.part === 'all' || p[0] === vs.part) && (!vs.method || p[1] === vs.method));
      vwCount.textContent = `사진 ${list.length}장`;
      const parts = el('div', { class: 'seg', role: 'group', 'aria-label': '부위 고르기' });
      const tools = [parts];
      if (vs.method) {
        tools.push(el('button', { type: 'button', class: 'vw-chip', onclick: () => { vs.method = ''; drawViewer(); } },
          vs.method, el('span', { 'aria-hidden': 'true', text: '✕' }), el('span', { class: 'sr-only', text: ' 거르기 풀기' })));
      }
      const mode = el('div', { class: 'vw-mode', role: 'group', 'aria-label': '사진 보는 방식' }, ...[['halo', '둘러 보기'], ['list', '목록으로 보기']].map(([k, label]) =>
        el('button', { type: 'button', 'aria-pressed': String(vs.mode === k), text: label, onclick: () => { vs.mode = k; drawViewer(); } })));
      tools.push(mode);
      vwTools.replaceChildren(...tools);
      seg(parts, partItems(['all', 'roof', 'wall', 'floor']), vs.part, (p) => {
        if (p === vs.part) return;
        vs.part = p;
        drawViewer();
      });
      if (!list.length) { vwBody.replaceChildren(el('p', { class: 'vids', text: '이 부위에는 이 공법 사진이 없습니다.' })); return; }
      vwBody.replaceChildren(vs.mode === 'halo' ? makeHalo(list) : makeStack(list));
      if (lastFit) lastFit();
      if (viewer.open && halo && halo.intro) halo.intro(null);
    } else {
      vwTitle.textContent = '옥상남TV 영상';
      const groups = VIDEO_GROUPS.map((g, gi) => [g, gi]).filter(([g]) => vs.part === 'all' || g[0] === vs.part);
      vwCount.textContent = `영상 ${groups.reduce((s, [g]) => s + g[3].length, 0)}개 · ${groups.length}묶음`;
      const parts = el('div', { class: 'seg', role: 'group', 'aria-label': '부위 고르기' });
      vwTools.replaceChildren(parts, el('a', { class: 'tv-ch', href: 'https://www.youtube.com/@roofmanTV', target: '_blank', rel: 'noopener' }, '옥상남TV 채널', newWin(), el('span', { 'aria-hidden': 'true', text: ' ↗' })));
      seg(parts, partItems(['all', 'roof', 'wall', 'floor']), vs.part, (p) => {
        if (p === vs.part) return;
        vs.part = p;
        vs.group = -1;
        drawViewer();
      });
      const sections = groups.map(([[part, name, method, vids], gi]) =>
        el('section', { class: gi === vs.group ? 'v-group flash' : 'v-group', id: `vg-${gi}`, 'aria-label': `${PART_NAMES[part]} ${name}` },
          el('div', { class: 'v-head' }, el('b', { text: PART_NAMES[part] }), el('h3', { text: name }), el('span', { text: `${method} · 영상 ${vids.length}개` })),
          el('ul', { class: 'v-list' }, ...vids.map(([id, title]) => el('li', {}, el('a', { href: yt(id), target: '_blank', rel: 'noopener' },
            el('span', { class: 'v-thumb' }, el('img', { src: thumb(id), alt: '', width: 320, height: 180, loading: 'lazy' })),
            el('span', { class: 'v-t', text: title }), newWin()))))));
      // 묶음은 화면에 들어가는 만큼씩 쪽을 나눈다. 묶음을 눌러 열면 그 묶음이 있는 쪽부터
      const pagesBox = el('div', { class: 'v-pages' }, ...sections);
      const nav = el('nav', { class: 'pager', 'aria-label': '영상 묶음 쪽' });
      const box = el('div', { class: 'vids' }, pagesBox, nav);
      vwBody.replaceChildren(box);
      vwBody.scrollTop = 0;
      fitPages(pagesBox, sections, nav, null, Math.max(0, groups.findIndex(([, gi]) => gi === vs.group)), box);
      lastFit();
    }
  }

  // 둘러 보기: 기울어진 고리가 천천히 돌고, 마우스를 올리면 멈춘다. 끌어서 돌릴 수도 있다
  let halo = null;
  function stopHalo() {
    if (halo) { cancelAnimationFrame(halo.raf); clearTimeout(halo.holdTimer); halo = null; }
    viewer.querySelectorAll('.flyer').forEach((f) => f.remove());
  }
  function makeHalo(list) {
    const box = el('div', { class: 'halo' });
    const ring = el('div', { class: 'halo-ring' });
    const cap = el('p', { class: 'halo-cap', 'aria-live': 'polite' });
    const cw = narrow.matches ? 150 : 230;
    const n = list.length;
    const stepA = 360 / n;
    const R = Math.max(cw * 0.95, (n * (cw + (narrow.matches ? 14 : 24))) / (2 * Math.PI));
    const items = photoItems(list);
    const st = { angle: 0, target: null, paused: false, drag: null, moved: false, front: -1, raf: 0, last: 0, hold: false, intro: null };
    ring.style.setProperty('--cw', `${cw}px`);
    const placeCard = (b, i, rf) => { b.style.transform = `rotateY(${(i * stepA).toFixed(3)}deg) translateZ(${(R * rf).toFixed(1)}px)`; };
    const placeRing = (a) => { ring.style.transform = `translateZ(${(-R).toFixed(1)}px) rotateX(-9deg) rotateY(${a.toFixed(3)}deg)`; };
    const cards = list.map(([p, method, place, path], i) => {
      const img = el('img', { src: PHOTO_ROOT + path, alt: '', width: 378, height: 272, loading: i < 12 ? 'eager' : 'lazy', draggable: false });
      const b = el('button', { type: 'button', class: 'halo-card', 'aria-label': `${place} · ${PART_NAMES[p]} · ${method} 크게 보기` }, img);
      placeCard(b, i, 1);
      b.addEventListener('click', (e) => { if (st.moved) { e.preventDefault(); return; } openLB(items, i, img, b); });
      b.addEventListener('focus', () => { st.target = -i * stepA; });
      ring.append(b);
      return b;
    });
    box.append(ring, cap);
    box.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') st.paused = true; });
    box.addEventListener('pointerleave', () => { st.paused = false; });
    box.addEventListener('pointerdown', (e) => { st.drag = { x: e.clientX, a: st.angle }; st.moved = false; });
    const move = (e) => {
      if (!st.drag) return;
      const dx = e.clientX - st.drag.x;
      if (Math.abs(dx) > 6) st.moved = true;
      st.angle = st.drag.a + dx * (narrow.matches ? 0.35 : 0.18);
      st.target = null;
    };
    const up = () => { st.drag = null; setTimeout(() => { st.moved = false; }, 0); };
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    const tick = (now) => {
      if (!box.isConnected) { removeEventListener('pointermove', move); removeEventListener('pointerup', up); return; }
      const dt = st.last ? Math.min(50, now - st.last) : 16;
      st.last = now;
      if (st.target !== null) {
        const diff = ((st.target - st.angle) % 360 + 540) % 360 - 180;
        st.angle += still ? diff : diff * 0.14;
        if (Math.abs(diff) < 0.05) st.target = null;
      } else if (!st.paused && !st.drag && !st.hold && !still) {
        st.angle -= dt * 0.0075;
      }
      // 처음 열릴 때: 작은 고리가 돌면서 넓어진다
      let shown = st.angle;
      if (st.intro) {
        const p = Math.min(1, (now - st.intro.start) / st.intro.dur);
        const e = 1 - (1 - p) ** 3;
        shown += (1 - e) * 150;
        cards.forEach((c, i) => placeCard(c, i, 0.25 + 0.75 * e));
        ring.style.setProperty('--in', e.toFixed(3));
        if (p >= 1) st.intro = null;
      }
      placeRing(shown);
      let best = -2;
      let bi = 0;
      cards.forEach((c, i) => {
        const cos = Math.cos(((i * stepA + st.angle) * Math.PI) / 180);
        c.style.setProperty('--f', Math.max(0, cos).toFixed(3));
        if (cos > best) { best = cos; bi = i; }
      });
      if (bi !== st.front) {
        if (cards[st.front]) cards[st.front].classList.remove('front');
        st.front = bi;
        cards[bi].classList.add('front');
        const [p, method, place] = list[bi];
        cap.replaceChildren(el('b', { text: place }), el('span', { text: `${PART_NAMES[p]} · ${method}` }));
      }
      if (halo) halo.raf = requestAnimationFrame(tick);
    };
    // 고리가 처음 나타나는 모습. fly: 면에서 날아올 사진들의 자리 [{src, r}]
    const intro = (fly) => {
      if (still) return;
      const flyers = (fly || []).slice(0, n);
      st.angle = flyers.length ? -((flyers.length - 1) / 2) * stepA : st.angle;
      st.target = null;
      st.hold = true;
      // 날아갈 곳: 다 펼쳐진 고리에서 그 사진 자리
      cards.forEach((c, i) => placeCard(c, i, 1));
      placeRing(st.angle);
      ring.style.setProperty('--in', '1');
      const goals = flyers.map((_, i) => cards[i].getBoundingClientRect());
      const land = 820;
      const gap = 55;
      flyers.forEach((f, i) => {
        const g = goals[i];
        if (!g.width) return;
        const card = cards[i];
        card.classList.add('wait');
        const img = el('img', { class: 'flyer', src: f.src, alt: '' });
        img.style.left = `${g.left}px`;
        img.style.top = `${g.top}px`;
        img.style.width = `${g.width}px`;
        img.style.height = `${g.height}px`;
        viewer.append(img);
        const face = 0.18 + 0.82 * Math.max(0, Math.cos(((i * stepA + st.angle) * Math.PI) / 180));
        const lift = i % 2 ? -70 : 50;
        img.animate([
          { transform: `translate(${f.r.left - g.left}px, ${f.r.top - g.top}px) scale(${f.r.width / g.width}, ${f.r.height / g.height})`, opacity: 1 },
          { transform: `translate(${(f.r.left - g.left) * 0.4}px, ${(f.r.top - g.top) * 0.4 + lift}px) scale(1.12) rotate(${i % 2 ? -4 : 4}deg)`, opacity: 1, offset: 0.55 },
          { transform: 'none', opacity: face }
        ], { duration: land, delay: i * gap, easing: 'cubic-bezier(.55, 0, .25, 1)', fill: 'both' })
          .finished.then(() => { card.classList.remove('wait'); img.remove(); }).catch(() => {});
      });
      // 날아가지 않는 사진들은 작은 고리에서 돌며 펼쳐진다
      st.intro = { start: performance.now(), dur: flyers.length ? land - 80 : 900 };
      clearTimeout(halo.holdTimer);
      halo.holdTimer = setTimeout(() => { st.hold = false; }, land + flyers.length * gap + 400);
    };
    halo = { raf: requestAnimationFrame(tick), intro };
    return box;
  }

  // 목록으로 보기: 줄을 가리키면 그 사진이 더미 맨 앞으로 나온다
  function makeStack(list) {
    const items = photoItems(list);
    const rows = el('ul', { class: 'stk-rows' });
    const nav = el('nav', { class: 'pager', 'aria-label': '사진 목록 쪽' });
    const col = el('div', { class: 'stk-list' }, rows, nav);
    const stg = el('div', { class: 'stk-stage', 'aria-hidden': 'true' });
    const cards = list.map(([, , , path], i) => {
      const c = el('div', { class: 'stk-card' }, el('img', { src: PHOTO_ROOT + path, alt: '', width: 378, height: 272, loading: i < 8 ? 'eager' : 'lazy' }));
      stg.append(c);
      return c;
    });
    const rowBtns = [];
    const set = (i) => {
      cards.forEach((c, j) => {
        const k = j - i;
        c.style.setProperty('--k', Math.max(0, Math.min(6, k)));
        c.style.zIndex = String(100 - Math.abs(k));
        c.classList.toggle('gone', k < 0);
        c.classList.toggle('far', k > 5);
      });
      rowBtns.forEach((b, j) => b.classList.toggle('on', j === i));
    };
    list.forEach(([p, method, place], i) => {
      const b = el('button', { type: 'button', class: 'stk-row', 'aria-label': `${place} · ${PART_NAMES[p]} · ${method} 크게 보기` },
        el('img', { class: 'stk-th', src: PHOTO_ROOT + list[i][3], alt: '', width: 378, height: 272, loading: 'lazy' }),
        el('b', { text: place }), el('span', { text: `${PART_NAMES[p]} · ${method}` }));
      b.addEventListener('pointerenter', () => set(i));
      b.addEventListener('focus', () => set(i));
      b.addEventListener('click', () => openLB(items, i, narrow.matches ? null : cards[i].querySelector('img'), b));
      rowBtns.push(b);
      rows.append(el('li', {}, b));
    });
    set(0);
    fitPages(rows, [...rows.children], nav, set, 0, col);
    return el('div', { class: 'stk' }, col, stg);
  }

  $('#vw-close').addEventListener('click', () => viewer.close());
  narrow.addEventListener('change', () => { if (viewer.open && vs.kind === 'photos') drawViewer(); });

  /* ---------- 펜테크 이야기 ---------- */
  const story = $('#story');
  const stScroll = $('#st-scroll');
  const chapters = [...story.querySelectorAll('.ch')];
  const indexLinks = [...story.querySelectorAll('#st-index a')];
  const layers = [...story.querySelectorAll('.xl')];
  const LAYER_LOOK = [['#9a9ca6', '22px'], ['#5f6577', '8px'], ['#d6c9a4', '12px'], ['#6f76d9', '16px'], ['#ff8a4c', '10px']];
  layers.forEach((x) => { const [c, h] = LAYER_LOOK[x.dataset.k]; x.style.setProperty('--c', c); x.style.setProperty('--h', h); });

  // 걸어온 길: 공정표(기간 막대). 시기를 누르면 그 시기의 해마다 한 일이 아래에 열린다
  const FIRST = 2007;
  const gantt = $('#gantt');
  const hist = $('#hist');
  const eraBtns = [];
  const eraBars = [];
  HISTORY.forEach(([range, name], i) => {
    const [a, b] = range.split('~').map(Number);
    const bar = el('div', { class: 'g-bar', 'aria-hidden': 'true', onclick: () => showEra(i) }, el('i'));
    bar.style.setProperty('--a', a - FIRST + 2);
    bar.style.setProperty('--s', b - a + 1);
    bar.style.setProperty('--i', i);
    const label = el('button', { type: 'button', class: 'g-label', 'aria-pressed': 'false', 'aria-controls': 'hist', onclick: () => showEra(i) }, el('b', { text: name }), el('span', { text: range }));
    label.style.gridRow = String(i + 1);
    bar.style.gridRow = String(i + 1);
    eraBtns.push(label);
    eraBars.push(bar);
    gantt.append(label, bar);
  });
  // 아래 눈금: 해마다 한 칸, 몇 해만 숫자를 붙인다
  const axisRow = String(HISTORY.length + 1);
  const axis = el('div', { class: 'g-axis', 'aria-hidden': 'true' });
  axis.style.gridRow = axisRow;
  gantt.append(axis, ...[2007, 2010, 2015, 2020, 2026].map((y) => {
    const tick = el('span', { class: `g-tick${y === 2026 ? ' end' : ''}${y === 2010 || y === 2020 ? ' minor' : ''}`, 'aria-hidden': 'true', text: y });
    tick.style.gridRow = axisRow;
    tick.style.gridColumn = String(y - FIRST + 2);
    return tick;
  }));
  function showEra(k, focus) {
    eraBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === k)));
    eraBars.forEach((b, j) => b.classList.toggle('on', j === k));
    const [range, name, years] = HISTORY[k];
    const next = HISTORY[k + 1];
    const h = el('h4', { tabIndex: -1 }, el('span', { text: range }), name);
    hist.replaceChildren(...[
      el('div', { class: 'h-era' }, h,
        ...years.map(([year, items]) => el('div', { class: 'h-year' }, el('b', { text: year }),
          el('ul', {}, ...items.map(([m, text]) => el('li', {}, el('span', { text: `${m}월` }), text)))))),
      next ? el('button', { type: 'button', class: 'h-next', onclick: () => showEra(k + 1, true) }, `다음 시기 · ${next[0]}`, el('span', { 'aria-hidden': 'true', text: '→' })) : null
    ].filter(Boolean));
    if (focus) h.focus();
  }
  showEra(0);

  // 특허·인증 21개: 종류로 거르고, 누르면 크게 보기
  const cGrid = $('#c-grid');
  const certCount = (k) => (k === 'all' ? CERTS.length : CERTS.filter((c) => c[0] === k).length);
  seg($('#c-seg'), ['all', 'patent', 'eco', 'mark'].map((k) => [k, CERT_KIND[k], certCount(k)]), 'all', (kind) => {
    const list = CERTS.filter((c) => kind === 'all' || c[0] === kind);
    const items = list.map(([k, name, file]) => ({ src: CERT_ROOT + file, alt: `${name} 증서`, cap: name, sub: CERT_KIND[k], w: 600, h: 848, cert: true }));
    cGrid.replaceChildren(...list.map(([k, name, file], i) => {
      const img = el('img', { src: CERT_ROOT + file, alt: '', width: 300, height: 424, loading: 'lazy' });
      const b = el('button', { type: 'button', 'aria-label': `${name} 증서 크게 보기` }, img, el('span', { 'aria-hidden': 'true' }, el('small', { text: CERT_KIND[k] }), name));
      b.addEventListener('click', () => openLB(items, i, img, b));
      return el('li', {}, b);
    }));
  });

  // 하는 일: 공법에 올라가거나 가리키면 아래 근거가 그 공법 것으로 바뀐다
  const test = $('#test');
  const specBtns = [...story.querySelectorAll('[data-spec]')];
  function setSpec(key) {
    const [n, text, small] = SPEC_FACTS[key];
    if ($('#test-n').textContent === n && $('#test-s').textContent === small) return;
    specBtns.forEach((b) => b.classList.toggle('on', b.dataset.spec === key));
    $('#test-n').textContent = n;
    $('#test-t').textContent = text;
    $('#test-s').textContent = small;
    if (!still) { test.classList.remove('swap'); void test.offsetWidth; test.classList.add('swap'); }
  }
  specBtns.forEach((b) => {
    b.addEventListener('pointerenter', () => setSpec(b.dataset.spec));
    b.addEventListener('focus', () => setSpec(b.dataset.spec));
  });
  specBtns[0].classList.add('on');

  // 언론 보도 15건: 다섯 건씩 쪽을 나눈다 (원문은 pentech.kr)
  const NEWS_PER = 5;
  function drawNews(page) {
    $('#news').replaceChildren(...NEWS.slice(page * NEWS_PER, page * NEWS_PER + NEWS_PER).map(([id, date, paper, title, img], i) => {
      const li = el('li', {}, el('a', { href: NEWS_LINK + id, target: '_blank', rel: 'noopener' },
        el('img', { src: NEWS_IMG + img, alt: '', width: 112, height: 68, loading: 'lazy' }),
        el('span', {}, el('small', { text: paper ? `${date} · ${paper}` : date }), el('b', { text: title })),
        el('span', { class: 'go', 'aria-hidden': 'true', text: '↗' }), newWin()));
      li.style.setProperty('--i', i);
      return li;
    }));
    pager($('#news-pager'), NEWS.length, NEWS_PER, page, drawNews);
  }
  drawNews(0);

  // 지금 읽는 장: 차례 강조 + 방수층이 아래부터 칠해진다
  function setChapter(k) {
    indexLinks.forEach((a, j) => { if (j === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    layers.forEach((x) => { const lk = Number(x.dataset.k); x.classList.toggle('on', lk <= k); x.classList.toggle('now', lk === k); });
    const a = indexLinks[k];
    if (a && narrow.matches) a.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  const chObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) setChapter(chapters.indexOf(en.target)); });
  }, { root: stScroll, rootMargin: '-30% 0px -65% 0px' });
  const seenObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add('seen'); });
  }, { root: stScroll, threshold: 0.12 });
  chapters.forEach((c) => { chObs.observe(c); seenObs.observe(c); });
  indexLinks.forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    $(a.getAttribute('href')).scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  }));
  function openStory(at, from) {
    openWin(story, from);
    const target = at ? $(`#${at}`) : null;
    if (target) target.scrollIntoView({ block: 'start' }); else stScroll.scrollTop = 0;
    setChapter(target ? chapters.indexOf(target.closest('.ch')) : 0);
  }

  /* =========================================================
     상담 서랍: 어느 면에서든 바로 열린다
     항목 고르기 → 이름 · 연락처 → 접수 완료 (실제로 보내지 않음)
     ========================================================= */
  const drawer = $('#drawer');
  const body = $('#dr-body');
  const title = $('#dr-title');
  const topicName = (key) => { const t = TOPICS.find(([k]) => k === key); return t ? `${t[1]} · ${t[2]}` : ''; };
  const show = (heading, ...kids) => {
    title.textContent = heading;
    body.replaceChildren(el('div', { class: 'dr-step' }, ...kids));
    body.scrollTop = 0;
  };
  const pick = (name, note, onClick) => el('li', {}, el('button', { type: 'button', class: 'dr-pick', onclick: onClick }, el('b', { text: name }), note ? el('span', { text: note }) : null));
  const telBox = (text) => el('p', { class: 'dr-tel' }, text, el('br'), el('a', { href: 'tel:1599-7041', text: '1599-7041' }));
  const open = () => { if (!drawer.open) { drawer.showModal(); drawer.focus(); } };

  function stepTopics() {
    show('상담 신청',
      el('p', { class: 'dr-q', text: '무엇을 문의하시나요?' }),
      el('ul', { class: 'dr-list' }, ...TOPICS.map(([key, name, note]) => pick(name, note, () => stepForm(key)))),
      el('button', { type: 'button', class: 'dr-link', text: '증상으로 공법 찾기 →', onclick: stepParts }),
      telBox('전화로 바로 물어보셔도 됩니다'));
  }

  function stepForm(topic) {
    const f = el('form', { noValidate: true });
    const row = (label, input, extra) => {
      const err = el('p', { class: 'f-err', id: `${input.id}-err` });
      input.setAttribute('aria-describedby', err.id);
      return el('div', { class: 'f-row' }, el('label', { for: input.id, text: label }), input, extra, err);
    };
    const nameIn = el('input', { id: 'f-name', name: 'name', autocomplete: 'name', placeholder: '홍길동' });
    const telIn = el('input', { id: 'f-tel', name: 'tel', inputmode: 'tel', autocomplete: 'tel', placeholder: '010-0000-0000' });
    const bldIn = el('input', { id: 'f-bld', name: 'bld', placeholder: '○○아파트' });
    const memo = el('textarea', { id: 'f-memo', name: 'memo', rows: 3, maxlength: 500, placeholder: '증상, 위치, 원하는 시기 등' });
    const count = el('p', { class: 'f-count', text: '0 / 500자' });
    memo.addEventListener('input', () => { count.textContent = `${memo.value.length} / 500자`; });
    const agree = el('input', { id: 'f-agree', type: 'checkbox', name: 'agree' });
    const agreeErr = el('p', { class: 'f-err', id: 'f-agree-err' });
    agree.setAttribute('aria-describedby', agreeErr.id);
    const kind = topic === 'partner' ? null : el('fieldset', { class: 'f-kind' },
      el('legend', { text: '상담 또는 견적' }),
      el('label', {}, el('input', { type: 'radio', name: 'kind', value: '상담', checked: true }), el('span', { text: '상담' })),
      el('label', {}, el('input', { type: 'radio', name: 'kind', value: '견적' }), el('span', { text: '견적' })));

    f.append(
      el('div', { class: 'f-topic' }, el('div', {}, el('small', { text: '문의 항목' }), el('b', { text: topicName(topic) })),
        el('button', { type: 'button', text: '바꾸기', onclick: stepTopics })),
      kind,
      row('이름', nameIn),
      row('연락처', telIn),
      row('건물 이름 (선택)', bldIn),
      row('더 알려 주실 내용 (선택)', memo, count),
      el('div', { class: 'f-row' }, el('label', { class: 'f-agree', for: 'f-agree' }, agree, '개인정보 수집·이용에 동의합니다 (상담 연락에만 씁니다)'), agreeErr),
      el('button', { type: 'submit', class: 'btn btn-ask f-send', text: '보내기' }));

    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const digits = telIn.value.replace(/\D/g, '');
      const checks = [
        [nameIn, nameIn.value.trim() ? '' : '이름을 적어 주세요'],
        [telIn, /^[\d\s-]+$/.test(telIn.value.trim()) && digits.length >= 9 && digits.length <= 11 ? '' : '연락처를 숫자 9~11자리로 적어 주세요'],
        [agree, agree.checked ? '' : '개인정보 수집·이용에 동의해 주세요']
      ];
      let first = null;
      checks.forEach(([input, msg]) => {
        $(`#${input.id}-err`).textContent = msg;
        input.setAttribute('aria-invalid', String(Boolean(msg)));
        if (msg && !first) first = input;
      });
      if (first) { first.focus(); return; }
      const k = f.querySelector('input[name="kind"]:checked');
      stepDone([['문의 항목', topicName(topic)], k ? ['구분', k.value] : null, ['이름', nameIn.value.trim()], ['연락처', telIn.value.trim()]].filter(Boolean));
    });

    show('상담 신청', f);
    nameIn.focus();
  }

  function stepDone(rows) {
    const dl = el('dl');
    rows.forEach(([k, v]) => dl.append(el('dt', { text: k }), el('dd', { text: v })));
    show('상담 신청',
      el('div', { class: 'done' },
        el('div', { class: 'mark', 'aria-hidden': 'true' }),
        el('p', { class: 'dr-q', text: '접수되었습니다' }),
        el('p', { text: '담당자가 적어 주신 연락처로 연락드립니다.' }),
        dl,
        el('p', { class: 'note', text: '과제용 사이트라 실제로 어디에도 보내지 않았습니다.' }),
        el('button', { type: 'button', class: 'btn btn-ask f-send', text: '닫기', onclick: () => drawer.close() })));
  }

  // 도우미: 부위 → 증상 → 추천 공법
  function stepParts() {
    show('공법 찾기 도우미',
      el('p', { class: 'dr-q', text: '어디가 문제인가요?' }),
      el('ul', { class: 'dr-list' }, ...PARTS.map(([key, name]) => pick(name, '', () => stepSymptoms(key)))),
      el('button', { type: 'button', class: 'dr-link', text: '잘 모르겠어요 → 바로 상담', onclick: () => stepForm('unknown') }),
      telBox('전화로 물어보셔도 됩니다'));
  }
  function stepSymptoms(key) {
    const [q, items] = SYMPTOMS[key];
    show('공법 찾기 도우미',
      el('p', { class: 'dr-q', text: q }),
      el('ul', { class: 'dr-list' }, ...items.map(([name, note, res]) => pick(name, note, () => stepResult(res)))),
      el('button', { type: 'button', class: 'dr-link', text: '← 처음부터', onclick: stepParts }));
  }
  // 이 공법으로 시공한 현장 사진 3장 (에어레카는 사진 없음)
  function siteBox(name) {
    const list = PHOTOS.filter((ph) => ph[1] === name).slice(0, 3);
    if (!list.length) return null;
    const items = photoItems(list);
    return el('div', { class: 'dr-sites' }, el('p', { text: '이 공법으로 시공한 현장' }),
      el('ul', {}, ...list.map(([, , place, path], i) => {
        const img = el('img', { src: PHOTO_ROOT + path, alt: '', width: 378, height: 272, loading: 'lazy' });
        const b = el('button', { type: 'button', 'aria-label': `${place} 현장 사진 크게 보기` }, img, el('span', { 'aria-hidden': 'true', text: place }));
        b.addEventListener('click', () => openLB(items, i, img, b));
        return el('li', {}, b);
      })));
  }
  function stepResult(key) {
    const [name, cat, face, why, facts] = RESULTS[key];
    show('공법 찾기 도우미',
      el('div', { class: 'dr-res' },
        el('small', { text: '추천 공법' }), el('h3', { text: name }), el('p', { text: why }),
        el('ul', { class: 'dr-facts' }, ...facts.map((x) => el('li', { text: x }))),
        siteBox(name),
        el('div', { class: 'dr-acts' },
          el('button', { type: 'button', class: 'btn btn-ask', text: '이 공법으로 상담 신청', onclick: () => stepForm(cat) }),
          el('button', { type: 'button', class: 'btn btn-line', text: `${name} 자세히 보기`, onclick: () => { drawer.close(); jumpTo(indexOf(`m-${face}`)); } }))),
      el('button', { type: 'button', class: 'dr-link', text: '← 처음부터 다시', onclick: stepParts }));
  }

  // 자주 묻는 질문 14개
  function stepFaq() {
    const segBox = el('div', { class: 'seg dr-seg', role: 'group', 'aria-label': '질문 분류' });
    const list = el('div', { class: 'faq dr-faq' });
    const nav = el('nav', { class: 'pager', 'aria-label': '질문 쪽' });
    oneOpen(list);
    show('자주 묻는 질문', segBox, list, nav, telBox('찾는 답이 없으면 전화로 물어보세요'));
    seg(segBox, Object.keys(FAQ_CATS).map((k) => [k, FAQ_CATS[k]]), 'all', (cat) => {
      const order = ['roof', 'wall', 'floor', 'term'];
      const shown = order.filter((c) => cat === 'all' || c === cat).flatMap((c) => FAQS.filter((f) => f[0] === c));
      // 다섯 개씩 쪽을 나눈다
      const draw = (p) => {
        list.replaceChildren(...shown.slice(p * 5, p * 5 + 5).map((f) => faqItem(f, true)));
        pager(nav, shown.length, 5, p, draw);
      };
      draw(0);
    });
  }

  /* ---------- 누르는 곳 한데 모아 받기 ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target;
    const inStory = story.open && story.contains(t);
    const ask = t.closest('[data-ask]');
    if (ask) {
      if (inStory) story.close();
      if (ask.dataset.ask) stepForm(ask.dataset.ask); else stepTopics();
      open();
      return;
    }
    if (t.closest('[data-helper]')) { stepParts(); open(); return; }
    if (t.closest('[data-faq]')) { stepFaq(); open(); return; }
    const vw = t.closest('[data-viewer]');
    if (vw) { openViewer(vw.dataset.viewer, { part: vw.dataset.part, method: vw.dataset.method, group: vw.dataset.group }, vw); return; }
    const st = t.closest('[data-story]');
    if (st) { openStory(st.dataset.story, st); return; }
    if (t.closest('[data-close-story]')) { story.close(); return; }
    const jump = t.closest('[data-jump]');
    if (jump) {
      if (inStory) story.close();
      jumpTo(indexOf(jump.dataset.jump));
    }
  });
  $('#dr-close').addEventListener('click', () => drawer.close());
  drawer.addEventListener('cancel', (e) => { if (!lb.hidden) { e.preventDefault(); closeLB(); } });
  drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.close(); });
})();
