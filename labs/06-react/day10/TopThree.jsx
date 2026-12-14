function TopThree({ articles }) {
  const top = [...articles].sort((a, b) => b.views - a.views).slice(0, 3);

  return (
    <section className="top">
      <h2>많이 본 기사</h2>
      <ol>
        {top.map((a) => (
          /* ★[9] 이 제목도 Link 로 (27번) */
          <li key={a.id}>{a.title} · {a.views.toLocaleString()}</li>
        ))}
      </ol>
    </section>
  );
}

export default TopThree;

