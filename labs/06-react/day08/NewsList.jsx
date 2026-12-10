/* 지난 시간 정답 그대로입니다 — 목록은 NewsList 가 그리고, 비었을 때는 「찾는 기사가 없습니다」(5일차 실습 ① ★[4]).
   받는 동안은 App 이 «불러오는 중» 화면을 그리므로 이 글자가 먼저 나오지 않습니다(7일차). 오늘은 안 고칩니다. */
import NewsCard from './NewsCard.jsx';

function EmptyMessage() {
  return <p className="empty">찾는 기사가 없습니다</p>;
}

function NewsList({ articles, onRead }) {
  if (articles.length === 0) return <EmptyMessage />;

  return (
    <ul>
      {articles.map((a) => (
        <NewsCard key={a.id} section={a.section} title={a.title} reporter={a.reporter}
                  published={a.published} views={a.views} popular={a.views > 3000}
                  onRead={onRead} />
      ))}
    </ul>
  );
}

export default NewsList;
