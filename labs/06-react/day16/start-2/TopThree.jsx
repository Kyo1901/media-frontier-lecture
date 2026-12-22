/* 16일차 스타일 끝낸 출발(14:38 에 갈아타는 폴더) = 16일차 출발 + 실습 스타일 완성 */
import { Link } from 'react-router';

function TopThree({ articles }) {
  const top = [...articles].sort((a, b) => b.views - a.views).slice(0, 3);

  return (
    <section className="top">
      <h2>많이 본 기사</h2>
      <ol>
        {top.map((a) => (
          <li key={a.id}><Link to={`/기사/${a.id}`}>{a.title}</Link> · {a.views.toLocaleString()}</li>
        ))}
      </ol>
    </section>
  );
}

export default TopThree;
