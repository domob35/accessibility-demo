// 화면 설정 토글 (다크 모드, 모바일 뷰)
const themeToggle = document.getElementById("theme-toggle");
const mobileToggle = document.getElementById("mobile-toggle");
const body = document.body;
const appWrapper = document.querySelector(".app-wrapper");

// 함수에 기본 텍스트와 변경될 텍스트를 전달받도록 매개변수를 추가
function setupToggleButton(
  button,
  targetElement,
  className,
  defaultText,
  activeText,
) {
  button.addEventListener("click", function () {
    // 타겟 요소에 클래스 토글 (화면 변화)
    const isActive = targetElement.classList.toggle(className);

    // 버튼 자체에 active 클래스 토글 (버튼 색상 변화)
    this.classList.toggle("active", isActive);

    // 활성화 상태면 activeText(예: 라이트 모드)를, 아니면 defaultText(다크 모드)를 넣음
    this.textContent = isActive ? activeText : defaultText;
  });
}

// 다크 모드 버튼 설정 (켜지면 '라이트 모드'로 글자 변경)
setupToggleButton(themeToggle, body, "dark-mode", "다크 모드", "라이트 모드");

// 모바일 버전 버튼 설정 (켜지면 'PC 버전'으로 글자 변경)
setupToggleButton(
  mobileToggle,
  appWrapper,
  "mobile-view",
  "모바일 버전",
  "PC 버전",
);

// 메인 탭 제어 로직
const mainTabs = document.querySelectorAll(".main-tabs .tab-btn");
const mainPanels = document.querySelectorAll("main > .panel");

mainTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    // 모든 탭과 패널 초기화
    mainTabs.forEach((t) => t.setAttribute("aria-selected", "false"));
    mainPanels.forEach((p) => {
      p.classList.remove("active");
      p.setAttribute("hidden", "true");
    });

    // 선택된 탭과 패널 활성화
    tab.setAttribute("aria-selected", "true");
    mainPanels[index].classList.add("active");
    mainPanels[index].removeAttribute("hidden");
  });
});

// 서브 탭 제어 로직
const subTabs = document.querySelectorAll(".sub-tabs .tab-btn");
const subPanels = document.querySelectorAll(".sub-panel");

subTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    // 모든 서브 탭과 패널 초기화 (비활성화)
    subTabs.forEach((t) => t.setAttribute("aria-selected", "false"));
    subPanels.forEach((p) => {
      p.classList.remove("active");
    });

    // 클릭한 서브 탭과 연결된 패널 활성화
    tab.setAttribute("aria-selected", "true");
    subPanels[index].classList.add("active");
  });
});

// ==================== 공지사항 데이터 및 정렬 ====================

// 가상 데이터 5개
const notices = [
  {
    id: 1,
    title: "[안내] 시스템 점검 사전 안내",
    content:
      "안정적인 서비스 제공을 위해 2026년 5월 1일 새벽 2시부터 4시까지 시스템 점검을 진행합니다. 이용에 불편을 드려 죄송합니다.",
    created: "2026-02-20",
    updated: "2026-04-08",
  },
  {
    id: 2,
    title: "[공지] 웹 접근성 개선 안내",
    content:
      "웹 지침을 준수하여 시각, 청각 장애인 분들도 편리하게 이용하실 수 있도록 웹페이지 접근성을 대폭 개선하였습니다.",
    created: "2026-03-01",
    updated: "2026-04-21",
  },
  {
    id: 3,
    title: "[안내] 고객센터 운영 시간 변경",
    content:
      "고객센터 전화 상담 시간이 기존 오후 6시에서 오후 5시 30분으로 단축 운영됩니다. 1:1 문의 게시판은 24시간 정상 운영됩니다.",
    created: "2026-03-10",
    updated: "2026-03-23",
  },
  {
    id: 4,
    title: "[업데이트] 다크 모드 기능 추가",
    content:
      "눈의 피로를 덜어주는 다크 모드 기능이 추가되었습니다. 화면 우측 상단의 화면 설정 토글을 통해 이용해 보세요.",
    created: "2026-03-17",
    updated: "2026-06-10",
  },
  {
    id: 5,
    title: "[공지] 개인정보 처리방침 변경",
    content:
      "개인정보 보호법 개정에 따라 당사의 개인정보 처리방침이 일부 변경되었습니다. 자세한 내용은 홈페이지 하단의 방침 전문을 확인해 주세요.",
    created: "2026-05-03",
    updated: "2026-05-09",
  },
];

const noticeListEl = document.getElementById("notice-list");
const sortSelect = document.getElementById("sort-select");
const announcer = document.getElementById("notice-announcer");

// 게시글 화면 렌더링 함수 (성능 최적화 적용)
function renderNotices(data) {
  // 배열 요소들을 순회하며 HTML 문자열 배열로 만들고(map), 하나로 합침(join)
  const htmlString = data
    .map(
      (notice) => `
    <li class="notice-item">
      <div class="notice-title">
        <button type="button" class="post-link" onclick="openPostDetail('notice', ${notice.id})">${notice.title}</button>
      </div>
      <div class="notice-dates">작성일: ${notice.created} | 최근 수정일: ${notice.updated}</div>
    </li>
  `,
    )
    .join("");

  // DOM 조작을 딱 1번만 실행하여 성능을 최적화합니다.
  noticeListEl.innerHTML = htmlString;
}

// 페이지 로드 시 초기 렌더링 (최신순 기본)
notices.sort((a, b) => new Date(b.created) - new Date(a.created));
renderNotices(notices);

// 셀렉트 박스(정렬) 변경 이벤트
sortSelect.addEventListener("change", (e) => {
  const sortType = e.target.value;
  let announceText = "";

  if (sortType === "newest") {
    // 최신순 정렬 (작성일 내림차순)
    notices.sort((a, b) => new Date(b.created) - new Date(a.created));
    announceText = "게시글이 최신 작성일 기준으로 정렬되었습니다.";
  } else if (sortType === "updated") {
    // 업데이트순 정렬 (수정일 내림차순)
    notices.sort((a, b) => new Date(b.updated) - new Date(a.updated));
    announceText = "게시글이 최근 업데이트 기준으로 정렬되었습니다.";
  }

  // 정렬된 데이터로 화면 다시 그리기
  renderNotices(notices);

  // 접근성 최적화: 텍스트를 비운 뒤 약간의 지연 후 텍스트를 삽입하여 스크린 리더가 확실히 인지하게 함
  announcer.textContent = "";
  setTimeout(() => {
    announcer.textContent = announceText;
  }, 100); // 0.1초 지연
});

// ==================== 자유게시판 및 페이지네이션 제어 ====================

// 1. 게시판 가상 데이터 (총 7개 - 3페이지 분량)
const boardData = [
  {
    id: 7,
    title: "다음 업데이트 일정 궁금합니다.",
    content:
      "새로운 기능들이 많이 추가된다고 들었는데, 혹시 다음 대규모 업데이트는 언제쯤으로 예정되어 있나요?",
    author: "강민우",
    date: "2026-06-20",
  },
  {
    id: 6,
    title: "데모 페이지 오류 제보",
    content:
      "모바일 화면에서 간혹 메뉴가 겹쳐보이는 현상이 있습니다. 확인 부탁드립니다.",
    author: "정하나",
    date: "2026-06-18",
  },
  {
    id: 5,
    title: "센스리더 사용 팁 공유합니다.",
    content:
      "탭 이동하실 때 방향키 대신 Tab 키를 적극적으로 활용하시면 훨씬 빠르게 탐색이 가능합니다.",
    author: "최동수",
    date: "2026-06-15",
  },
  {
    id: 4,
    title: "좋은 정보 감사합니다.",
    content:
      "웹 접근성을 공부하고 있었는데 이 데모 페이지가 정말 큰 도움이 되었습니다. 감사합니다!",
    author: "박지민",
    date: "2026-06-12",
  },
  {
    id: 3,
    title: "다크모드 정말 편리하네요!",
    content:
      "밤에 스마트폰으로 볼 때 눈이 안 아파서 너무 좋습니다. 접근성 최고네요.",
    author: "이영희",
    date: "2026-06-10",
  },
  {
    id: 2,
    title: "웹 접근성 관련 질문 있습니다.",
    content:
      "대체 텍스트를 작성할 때 이미지가 장식용인 경우에는 어떻게 처리하는 것이 표준에 맞나요?",
    author: "김철수",
    date: "2026-06-05",
  },
  {
    id: 1,
    title: "첫 번째 가입 인사드립니다.",
    content:
      "안녕하세요! 새롭게 가입했습니다. 앞으로 자주 들러서 좋은 정보 많이 얻어가겠습니다.",
    author: "홍길동",
    date: "2026-06-01",
  },
];

let currentPage = 1;
const postsPerPage = 3; // 한 페이지당 보여줄 글 개수

const boardListEl = document.getElementById("board-list");
const pageNumbersEl = document.getElementById("page-numbers");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const boardAnnouncer = document.getElementById("board-announcer");

// 2. 게시글 화면에 그리기
function renderBoard() {
  const startIdx = (currentPage - 1) * postsPerPage;
  const endIdx = startIdx + postsPerPage;
  const currentPosts = boardData.slice(startIdx, endIdx); // 현재 페이지 데이터 추출

  boardListEl.innerHTML = currentPosts
    .map(
      (post) => `
    <li class="board-item">
      <div class="board-title">
        <button type="button" class="post-link" onclick="openPostDetail('board', ${post.id})">${post.title}</button>
      </div>
      <div class="board-meta">작성자: ${post.author} | 작성일: ${post.date}</div>
    </li>
  `,
    )
    .join("");

  renderPagination(); // 페이지 버튼 업데이트

  // 스크린 리더에게 페이지 이동 사실 알림
  boardAnnouncer.textContent = "";
  setTimeout(() => {
    boardAnnouncer.textContent = `게시판 ${currentPage} 페이지가 로드되었습니다.`;
  }, 100);
}

// 3. 페이지 번호 버튼 그리기
function renderPagination() {
  const totalPages = Math.ceil(boardData.length / postsPerPage);
  pageNumbersEl.innerHTML = ""; // 기존 번호 초기화

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `page-btn ${i === currentPage ? "active" : ""}`;
    btn.textContent = i;

    // 접근성 속성: 현재 페이지는 aria-current로 알림, 나머지는 label 부여
    if (i === currentPage) {
      btn.setAttribute("aria-current", "page");
      btn.setAttribute("title", "현재 페이지");
    } else {
      btn.setAttribute("aria-label", `${i} 페이지로 이동`);
    }

    // 숫자 버튼 클릭 이벤트
    btn.addEventListener("click", () => {
      currentPage = i;
      renderBoard();
    });

    pageNumbersEl.appendChild(btn);
  }

  // 첫/마지막 페이지일 때 이전/다음 버튼 비활성화 (disabled)
  btnPrev.disabled = currentPage === 1;
  btnNext.disabled = currentPage === totalPages;
}

// 4. 이전 / 다음 버튼 이벤트
btnPrev.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderBoard();
  }
});

btnNext.addEventListener("click", () => {
  const totalPages = Math.ceil(boardData.length / postsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    renderBoard();
  }
});

// 5. 초기 실행
renderBoard();

// ==================== 게시글 상세 보기 기능 ====================
let currentPostType = ""; // 'notice' 또는 'board'
let currentPostIndex = -1;
let currentPostList = [];

const detailPanel = document.getElementById("panel-post-detail");
const titleEl = document.getElementById("post-detail-title");
const metaEl = document.getElementById("post-detail-meta");
const contentEl = document.getElementById("post-detail-content");

const btnPrevPost = document.getElementById("btn-prev-post");
const btnNextPost = document.getElementById("btn-next-post");
const btnList = document.getElementById("btn-list");

// 1. 게시글 열기 함수
window.openPostDetail = function (type, id) {
  currentPostType = type;
  currentPostList = type === "notice" ? notices : boardData;
  currentPostIndex = currentPostList.findIndex((item) => item.id === id);

  const post = currentPostList[currentPostIndex];

  // 내용 채우기
  titleEl.textContent = post.title;
  contentEl.textContent = post.content;

  if (type === "notice") {
    metaEl.textContent = `작성일: ${post.created} | 수정일: ${post.updated}`;
  } else {
    metaEl.textContent = `작성자: ${post.author} | 작성일: ${post.date}`;
  }

  // 이전/다음 버튼 상태 업데이트 (첫 글이면 이전 비활성화, 마지막 글이면 다음 비활성화)
  btnPrevPost.disabled = currentPostIndex === 0;
  btnNextPost.disabled = currentPostIndex === currentPostList.length - 1;

  // 모든 탭 패널 숨기고 상세 화면 노출
  document.querySelectorAll("main > .panel").forEach((p) => {
    p.classList.remove("active");
    p.setAttribute("hidden", "true");
  });

  detailPanel.classList.add("active");
  detailPanel.removeAttribute("hidden");

  // [접근성] 스크린 리더가 즉시 제목을 읽도록 초점 이동
  titleEl.focus();
};

// 2. 버튼 클릭 이벤트 (이전글, 다음글, 목록)
btnPrevPost.addEventListener("click", () => {
  if (currentPostIndex > 0) {
    const prevPost = currentPostList[currentPostIndex - 1];
    openPostDetail(currentPostType, prevPost.id);
  }
});

btnNextPost.addEventListener("click", () => {
  if (currentPostIndex < currentPostList.length - 1) {
    const nextPost = currentPostList[currentPostIndex + 1];
    openPostDetail(currentPostType, nextPost.id);
  }
});

btnList.addEventListener("click", () => {
  // 상세 화면 숨기기
  detailPanel.classList.remove("active");
  detailPanel.setAttribute("hidden", "true");

  // 원래 있던 탭(공지사항 또는 게시판) 다시 노출
  const targetPanelId =
    currentPostType === "notice" ? "panel-notice" : "panel-board";
  const targetPanel = document.getElementById(targetPanelId);
  targetPanel.classList.add("active");
  targetPanel.removeAttribute("hidden");

  // [접근성] 스크린 리더 초점을 목록으로 복귀
  if (currentPostType === "notice") {
    document.getElementById("sort-select").focus();
  } else {
    document.getElementById("btn-prev").focus();
  }
});
