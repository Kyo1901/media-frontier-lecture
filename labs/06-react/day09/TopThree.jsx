/* ✂ 제작 ② [6] — 조회수 큰 순서로 셋. articles 는 받은 «전체»입니다 (15번) */
function TopThree({ articles }) {
  const top = []; // ← 여기를 채웁니다

  return (
    <section className="top">
      <h2>많이 본 기사</h2>
      <ol>
        {top.map((a) => (
          <li key={a.id}>{a.title} · {a.views.toLocaleString()}</li>
        ))}
      </ol>
    </section>
  );
}

export default TopThree;
