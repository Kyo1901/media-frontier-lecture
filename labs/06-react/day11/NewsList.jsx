import NewsCard from './NewsCard.jsx';

function EmptyMessage() {
  return <p className="empty">찾는 기사가 없습니다</p>;
}

/* 🔴 오늘 [6] — 읽음이 Context 로 가면 onRead 는 받지도 넘기지도 않습니다 (6 · 21번) */
function NewsList({ articles, onRead }) {
  if (articles.length === 0) return <EmptyMessage />;

  return (
    <ul>
      {articles.map((a) => (
        <NewsCard key={a.id} section={a.section} title={a.title} reporter={a.reporter}
                  published={a.published} views={a.views} popular={a.views > 3000}
                  onRead={onRead} id={a.id} />
      ))}
    </ul>
  );
}

export default NewsList;
