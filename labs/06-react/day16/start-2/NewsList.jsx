/* 16일차 스타일 끝낸 출발(14:38 에 갈아타는 폴더) = 16일차 출발 + 실습 스타일 완성 */
import NewsCard from './NewsCard.jsx';

function EmptyMessage() {
  return <p className="empty">찾는 기사가 없습니다</p>;
}

function NewsList({ articles }) {
  if (articles.length === 0) return <EmptyMessage />;

  return (
    <ul>
      {articles.map((a) => (
        <NewsCard key={a.id} section={a.section} title={a.title} reporter={a.reporter}
                  published={a.published} views={a.views} popular={a.views > 3000}
                  id={a.id} />
      ))}
    </ul>
  );
}

export default NewsList;
