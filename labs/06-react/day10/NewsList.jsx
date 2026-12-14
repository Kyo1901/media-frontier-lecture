import NewsCard from './NewsCard.jsx';

function EmptyMessage() {
  return <p className="empty">찾는 기사가 없습니다</p>;
}

function NewsList({ articles, onRead }) {
  if (articles.length === 0) return <EmptyMessage />;

  return (
    <ul>
      {articles.map((a) => (
        /* 🔴 오늘 [4] — 카드에 id 도 넘깁니다 (13번) */
        <NewsCard key={a.id} section={a.section} title={a.title} reporter={a.reporter}
                  published={a.published} views={a.views} popular={a.views > 3000}
                  onRead={onRead} />
      ))}
    </ul>
  );
}

export default NewsList;
