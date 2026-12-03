const DUTIES_DATA = [
  {
    title: '해양수산 공무원 직무·역량 강화 교육',
    description:
      '중앙부처 및 지자체 해양수산 공무원이 정책 기획력과 현장 대응력을 갖출 수 있도록 직급별·분야별 맞춤형 교육을 제공합니다.',
    points: [
      '신규 임용자 공직 가치관 및 해양수산 기초 실무 과정',
      '해양환경, 수산자원 관리, 해운·항만 물류 등 직무 전문 과정',
      '중간관리자 및 고위공무원 대상 해양정책 리더십 과정'
    ],
    highlights: [
      '현장 중심 사례 연구 및 정책 워크숍',
      '최신 법령·제도 개편 사항 실시간 반영',
      '지자체 수산직 공무원 직무 역량 상향 평준화'
    ]
  },
  {
    title: '어업인 및 수산업 종사자 전문 교육',
    description:
      '지속 가능한 어촌 사회와 어업 경쟁력 강화를 위해 어업인, 수산업 경영인, 귀어·귀촌 희망자를 위한 실전 교육을 운영합니다.',
    points: [
      '귀어·귀촌 희망자 대상 어촌 정착 및 기초 양식·어선어업 실무',
      '수산물 위생·안전, 가공·유통 및 스마트 양식 기술 교육',
      '어선 안전조업 및 해상 재난·응급상황 대응 훈련'
    ],
    highlights: [
      '어업인 소득 증대 및 고부가가치 수산업 전환 지원',
      '현장 어업인 수요 기반 찾아가는 맞춤형 교육',
      '초보 귀어인의 안정적 어촌 정착 지원'
    ]
  },
  {
    title: '스마트·사이버 교육 플랫폼 운영',
    description:
      '시간과 장소의 제약 없이 누구나 해양수산 지식을 습득할 수 있도록 고품질 온라인 콘텐츠와 실시간 화상 교육을 제공합니다.',
    points: [
      'PC·모바일 연동 24시간 상시 학습 가능한 사이버 교육센터 운영',
      '직무·법정 의무교육 및 대국민 해양상식 이러닝 콘텐츠 제작',
      '실시간 쌍방향 화상 강의(Live) 및 하이브리드 교육 지원'
    ],
    highlights: [
      '연중 상시 수강 가능한 100여 종 이상의 이러닝 과정',
      '모바일 친화적 학습 환경 제공',
      '수료증 온라인 즉시 발급 지원'
    ]
  },
  {
    title: '대국민 및 청소년 해양교육 확대',
    description:
      '국민 모두가 바다의 가치와 해양안전의 중요성을 체감할 수 있도록 청소년과 일반 국민을 위한 체험형·개방형 교육을 추진합니다.',
    points: [
      '초·중·고교생 대상 해양환경 보전 및 진로 탐색 캠프',
      '일반 국민 대상 해양안전 수칙 및 해양레저 안전 교육',
      '해양수산 유관기관과 연계한 대국민 해양문화 확산 프로그램'
    ],
    highlights: [
      '미래 세대의 해양 의식 및 환경 감수성 함양',
      '국민 참여형 해양안전 문화 정착',
      '방학 기간 특별 체험 프로그램 운영'
    ]
  },
  {
    title: '교육과정 연구개발 및 국제협력',
    description:
      '급변하는 글로벌 해양수산 환경에 선제적으로 대응하기 위해 신규 교육과정을 연구하고, 개발도상국과의 수산 연수 협력을 강화합니다.',
    points: [
      '탄소중립·디지털 전환 등 미래 해양수산 이슈 기반 신규 과정 개발',
      '개발도상국 수산 공무원 및 전문가 초청 연수(ODA 연계)',
      '국내외 해양교육 기관·대학과의 학술 및 강사 교류'
    ],
    highlights: [
      '대한민국 선진 수산·양식 기술의 글로벌 확산',
      '교육 효과성 분석 및 품질 관리 체계 고도화',
      '국제 해양 거버넌스 협력 네트워크 구축'
    ]
  }
];

const PROGRAMS_DATA = [
  {
    id: 1,
    category: 'official',
    categoryLabel: '공무원',
    title: '해양수산 신규공무원 기본과정',
    summary: '해양수산부 및 지자체 신규 임용 공무원을 위한 공직가치·기초직무 통합 교육',
    duration: '2주 (집합)',
    method: '오프라인 합숙/통학'
  },
  {
    id: 2,
    category: 'official',
    categoryLabel: '공무원',
    title: '스마트 항만·해운물류 실무',
    summary: '친환경 선박, 자율운항, 스마트 항만 등 최신 해운·항만 정책 및 기술 이해',
    duration: '3일 (집합)',
    method: '강의 및 현장견학'
  },
  {
    id: 3,
    category: 'fisherman',
    categoryLabel: '어업인·귀어인',
    title: '귀어·귀촌 종합실무과정',
    summary: '어촌 정착 절차, 어업면허·허가, 양식 및 어선어업 기초를 다루는 입문 과정',
    duration: '5일 (집합)',
    method: '이론 및 어촌 현장실습'
  },
  {
    id: 4,
    category: 'fisherman',
    categoryLabel: '어업인·귀어인',
    title: '수산물 가공·유통 및 창업 전략',
    summary: '수산물 위생관리(HACCP), 온라인 판로 개척 및 고부가가치 상품화 교육',
    duration: '3일 (집합)',
    method: '사례 중심 워크숍'
  },
  {
    id: 5,
    category: 'public',
    categoryLabel: '일반국민·청소년',
    title: '청소년 해양안전·생태 체험 캠프',
    summary: '해양생태계 보전, 생존수영 및 구명장비 사용법 등 청소년 체험형 교육',
    duration: '2일 (방학 특강)',
    method: '체험 및 실습'
  },
  {
    id: 6,
    category: 'public',
    categoryLabel: '일반국민·청소년',
    title: '국민 누구나 알기 쉬운 바다 상식',
    summary: '기후변화와 바다, 수산물의 영양, 해양레저 안전을 배우는 온라인 열린 강좌',
    duration: '상시 (4차시)',
    method: '사이버 교육센터(온라인)'
  }
];

// Render Duty Panel
const dutyPanel = document.getElementById('dutyPanel');
const dutyTabs = document.querySelectorAll('.duty-tab');

function renderDuty(index) {
  const data = DUTIES_DATA[index];
  dutyTabs.forEach((tab, i) => {
    const isActive = i === index;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  dutyPanel.innerHTML = `
    <div class="duty-info">
      <h3>${data.title}</h3>
      <p>${data.description}</p>
      <ul class="duty-points">
        ${data.points.map((pt) => `<li>${pt}</li>`).join('')}
      </ul>
    </div>
    <div class="duty-highlight-box">
      <h4>핵심 기대효과</h4>
      <ul>
        ${data.highlights.map((hl) => `<li>${hl}</li>`).join('')}
      </ul>
    </div>
  `;
}

dutyTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    renderDuty(Number(tab.dataset.tab));
  });
});

// Quick cards in Hero link to specific duty tab
document.querySelectorAll('.quick-card[data-duty-target]').forEach((card) => {
  card.addEventListener('click', () => {
    const targetIdx = Number(card.dataset.dutyTarget);
    renderDuty(targetIdx);
  });
});

// Render Programs
const programsGrid = document.getElementById('programsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderPrograms(filter = 'all') {
  const filtered =
    filter === 'all'
      ? PROGRAMS_DATA
      : PROGRAMS_DATA.filter((p) => p.category === filter);

  programsGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="program-card">
        <div>
          <span class="program-badge">${item.categoryLabel}</span>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </div>
        <div class="program-footer">
          <span>${item.duration}</span>
          <button type="button" class="detail-btn" data-id="${item.id}">상세보기 &rarr;</button>
        </div>
      </article>
    `
    )
    .join('');

  programsGrid.querySelectorAll('.detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(Number(btn.dataset.id)));
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderPrograms(btn.dataset.filter);
  });
});

// Modal
const modal = document.getElementById('courseModal');
const modalClose = document.getElementById('modalClose');
const modalConfirm = document.getElementById('modalConfirm');

function openModal(id) {
  const course = PROGRAMS_DATA.find((p) => p.id === id);
  if (!course) return;

  document.getElementById('modalBadge').textContent = course.categoryLabel;
  document.getElementById('modalTitle').textContent = course.title;
  document.getElementById('modalDesc').textContent = course.summary;
  document.getElementById('modalMeta').innerHTML = `
    <div><strong>교육 기간:</strong> ${course.duration}</div>
    <div><strong>운영 방식:</strong> ${course.method}</div>
    <div><strong>신청 방법:</strong> 해양수산인재개발원 교육신청 시스템 온라인 접수</div>
  `;
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
}

modalClose.addEventListener('click', closeModal);
modalConfirm.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});

// Font Size Accessibility
let currentFontSize = 16;
const htmlEl = document.documentElement;

document.getElementById('fontDecrease').addEventListener('click', () => {
  currentFontSize = Math.max(13, currentFontSize - 1);
  htmlEl.style.fontSize = `${currentFontSize}px`;
});

document.getElementById('fontReset').addEventListener('click', () => {
  currentFontSize = 16;
  htmlEl.style.fontSize = '16px';
});

document.getElementById('fontIncrease').addEventListener('click', () => {
  currentFontSize = Math.min(20, currentFontSize + 1);
  htmlEl.style.fontSize = `${currentFontSize}px`;
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Initialize
renderDuty(0);
renderPrograms('all');
