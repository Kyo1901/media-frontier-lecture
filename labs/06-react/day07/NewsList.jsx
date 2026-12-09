/* 지난 시간 정답 그대로입니다 — 목록은 NewsList 가 그리고, 비었을 때는 「찾는 기사가 없습니다」(5일차 실습 ① ★[4]).
   🔴 오늘 받기 «전»에도 articles 가 빈 배열이라 이 글자가 먼저 나옵니다(11번 슬라이드) — 아직 «못 받은» 것인데요.
      그래서 로딩 상태를 따로 둡니다. 이 파일은 안 고칩니다. */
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
