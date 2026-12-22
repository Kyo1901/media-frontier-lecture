/* 16일차 출발 = 15일차 정답 그대로(제작 ⑤ 까지 · ★ 기자별 · «기존 답» 주석 포함) */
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
