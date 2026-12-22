/* ============================================================
   16일차 출발 = 15일차 정답 그대로(제작 ⑤ 까지 · ★ 기자별 · «기존 답» 주석 포함)
   제작 ⑤ 단계 1 — App 의 Routes «위»에 둡니다. 목록 · 상세 모두에 보입니다 (10일차 9번)
   제작 ⑤ 단계 2 — 메뉴는 Link 로 주소를 바꿉니다. 섹션 메뉴는 /?section=<섹션> (10일차 12번 · 제작 ②)
   🔴 to 에 섹션만 적었으니 메뉴를 누르면 검색어 · 정렬은 지워집니다 (14일차 12번)
   ============================================================ */
import { Link } from 'react-router';

const SECTIONS = ["정치", "경제", "문화", "스포츠", "사회"];

function SiteHeader() {
  return (
    <nav>
      <Link to="/" className="btn">전체</Link>
      {SECTIONS.map((s) => (
        <Link key={s} to={`/?section=${s}`} className="btn">{s}</Link>
      ))}
    </nav>
  );
}

export default SiteHeader;
