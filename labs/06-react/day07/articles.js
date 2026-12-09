/* 지난 시간까지 쓴 기사 여섯 개입니다 — 실습 ① [1] 을 하기 «전»까지 App.jsx 가 이 파일을 import 합니다.
   🔴 오늘은 같은 여섯 건을 articles.json(public/) 에서 «받아» 씁니다 — 값은 한 글자도 같습니다.
   [1] 을 끝내면 이 파일은 더 안 쓰입니다(지우지 않아도 됩니다).
   「예산」 검색은 한 건(여야 예산안), 인기(3,000 초과) 넷 · 보통 둘(K리그 · 의료)입니다. */

export const articles = [
  { id: 1, section: "정치",   title: "여야 예산안 놓고 공방",        reporter: "조채원", published: "2026-04-01 10:30", views: 3562 },
  { id: 2, section: "경제",   title: "반도체 정책 발표에 업계 촉각",  reporter: "장지민", published: "2026-04-01 22:40", views: 5159 },
  { id: 3, section: "문화",   title: "미술관 전시 개막",            reporter: "강도현", published: "2026-04-01 22:55", views: 12217 },
  { id: 6, section: "스포츠", title: "국가대표 감독 교체",           reporter: "오수빈", published: "2026-04-02 12:29", views: 10873 },
  { id: 7, section: "스포츠", title: "K리그 결승 진출",             reporter: "김예은", published: "2026-04-02 14:06", views: 847 },
  { id: 8, section: "사회",   title: "의료 관련 신고 급증",          reporter: "김예은", published: "2026-04-02 16:02", views: 1109 },
];
