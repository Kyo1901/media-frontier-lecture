/* 4일차에 받은 기사 여섯 개 그대로입니다 — 크롤링·JS 에서 계속 쓴 1·2·3·6·7·8번 기사, 조회수도 실제 값입니다.
   🔴 4일차 과제 3 으로 기사를 둘 더 넣었다면 이 파일 «만» 덮어쓰십시오 — 오늘 숫자(6 / 6 · 1 / 6 · 0 / 6)가 이 여섯 건 기준입니다.

   🔴 인기(3,000 초과) 넷 · 보통 둘 — 인기 넷 중 화제(10,000 초과)가 둘입니다.
   🔴 「예산」 검색은 한 건(여야 예산안), 섹션 「경제」도 한 건(반도체) — 둘을 같이 걸면 0 건입니다. */

export const articles = [
  { id: 1, section: "정치",   title: "여야 예산안 놓고 공방",        reporter: "조채원", published: "2026-04-01 10:30", views: 3562 },
  { id: 2, section: "경제",   title: "반도체 정책 발표에 업계 촉각",  reporter: "장지민", published: "2026-04-01 22:40", views: 5159 },
  { id: 3, section: "문화",   title: "미술관 전시 개막",            reporter: "강도현", published: "2026-04-01 22:55", views: 12217 },
  { id: 6, section: "스포츠", title: "국가대표 감독 교체",           reporter: "오수빈", published: "2026-04-02 12:29", views: 10873 },
  { id: 7, section: "스포츠", title: "K리그 결승 진출",             reporter: "김예은", published: "2026-04-02 14:06", views: 847 },
  { id: 8, section: "사회",   title: "의료 관련 신고 급증",          reporter: "김예은", published: "2026-04-02 16:02", views: 1109 },
];
