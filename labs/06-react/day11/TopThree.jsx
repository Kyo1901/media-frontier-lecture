/* 10일차 정답 그대로 — 오늘 안 고칩니다 */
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
