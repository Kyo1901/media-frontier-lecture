/* ============================================================
   16일차 스타일 끝낸 출발(14:38 에 갈아타는 폴더) = 16일차 출발 + 실습 스타일 완성
   제작 ⑤ 단계 1 — App 의 Routes «위»에 둡니다. 목록 · 상세 모두에 보입니다 (10일차 9번)
   제작 ⑤ 단계 2 — 메뉴는 Link 로 주소를 바꿉니다. 섹션 메뉴는 /?section=<섹션> (10일차 12번 · 제작 ②)
   🔴 to 에 섹션만 적었으니 메뉴를 누르면 검색어 · 정렬은 지워집니다 (14일차 12번)
   단계 1 : 주소의 section 이 그 메뉴면 className="btn on", 아니면 className="btn" 입니다. 주소를 읽기만 하므로 첫째 값만 꺼냅니다
   ============================================================ */
import { Link, useSearchParams } from 'react-router';

const SECTIONS = ["정치", "경제", "문화", "스포츠", "사회"];

function SiteHeader() {
  const [searchParams] = useSearchParams();
  const section = searchParams.get('section') ?? "";

  return (
    <nav>
      <Link to="/" className={section === "" ? "btn on" : "btn"}>전체</Link>
      {SECTIONS.map((s) => (
        <Link key={s} to={`/?section=${s}`} className={section === s ? "btn on" : "btn"}>{s}</Link>
      ))}
    </nav>
  );
}

export default SiteHeader;
