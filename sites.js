/* 사이트 목록 — 새 사이트는 폴더를 넣고 아래에 한 줄만 추가하면 됩니다.
   dir: 폴더 이름 / name: 이름 / desc: 짧은 설명 / find: 검색용 다른 이름 / ready: 파일을 넣었으면 true */
const GROUPS = [
  { name: "감정·관계", color: "#b9545c", files: [
    { dir: "room-4-u", name: "ROOM 4 U", desc: "애정 네 분류", find: "룸포유 하트 심장", ready: false },
    { dir: "what-are-we", name: "WHAT ARE WE", desc: "관계성 고찰", find: "왓아위", ready: false },
    { dir: "flora-file", name: "FLORA FILE", desc: "어울리는 꽃", find: "플로라 파일", ready: true },
    { dir: "echo-lab", name: "ECHO LAB", desc: "감정을 소리로", find: "에코랩 음향", ready: false }
  ]},
  { name: "세계관·공간", color: "#5b6b4a", files: [
    { dir: "open-house", name: "OPEN HOUSE", desc: "집 평면도", find: "오픈하우스 인테리어", ready: false },
    { dir: "handle-with-fear", name: "HANDLE WITH FEAR", desc: "인외 관리 지침", find: "핸들위드피어 나폴리탄 괴담", ready: false }
  ]},
  { name: "커플 체크", color: "#a3621a", files: [
    { dir: "check-mate", name: "CHECK♡MATE", desc: "커플 체크리스트", find: "체크메이트", ready: false },
    { dir: "hold-me", name: "HOLD ME", desc: "애착 욕구", find: "홀드미", ready: false },
    { dir: "hands-off", name: "HANDS OFF", desc: "이성 허용 목록", find: "핸즈오프", ready: false },
    { dir: "leaf-me-alone", name: "LEAF ME ALONE", desc: "애사친 범위표", find: "깻잎", ready: false },
    { dir: "no-comment", name: "NO COMMENT", desc: "열애설 반응", find: "노코멘트 가십", ready: false },
    { dir: "touch-and-go", name: "TOUCH & GO", desc: "신체 접촉 권한", find: "터치앤고", ready: false }
  ]},
  { name: "보고서·평가", color: "#2f6f73", files: [
    { dir: "lift-me", name: "LIFT ME", desc: "부양력", find: "리프트미", ready: false },
    { dir: "human-error", name: "HUMAN ERROR", desc: "인간성 품질 검사", find: "휴먼에러", ready: false },
    { dir: "net-worth-it", name: "NET WORTH IT", desc: "자산내역", find: "넷워스잇", ready: false },
    { dir: "no-returns", name: "NO RETURNS", desc: "이상형 부합도", find: "노리턴즈", ready: false },
    { dir: "happy-you-year", name: "HAPPY YOU YEAR", desc: "연말 만족도 조사", find: "해피유이어", ready: true }
  ]},
  { name: "폰·SNS", color: "#4a62a0", files: [
    { dir: "unlocked", name: "UNLOCKED", desc: "폰 통째로 보기", find: "언락 폰 털기", ready: false },
    { dir: "flip-side-x", name: "FLIP SIDE X", desc: "캐릭터 트위터", find: "플립사이드 뒷계", ready: false },
    { dir: "flip-side-insta", name: "FLIP SIDE INSTA", desc: "캐릭터 인스타", find: "플립사이드 본계", ready: false },
    { dir: "last-call", name: "LAST CALL", desc: "만취 문자", find: "라스트콜 술주정 카톡", ready: false },
    { dir: "recap", name: "리캡", desc: "시청 기록", find: "recap", ready: false },
    { dir: "love-recap", name: "러브 리캡", desc: "연애판 리캡", find: "love recap", ready: false }
  ]}
];
