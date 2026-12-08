/* 지난 시간 과제 4 정답에 «읽음»을 이어 붙인 것입니다 — 목록은 NewsList 가 그리고,
   비었을 때는 «먼저 return» 합니다 (4일차 20번).
   🔴 onRead 도 받아서 카드로 넘깁니다 — 안 넘기면 「읽음」을 누를 때 오류가 납니다.
   오늘 실습 ① ★[4] 는 아래 EmptyMessage 의 문구를 바꾸는 것입니다. */
import NewsCard from './NewsCard.jsx';

function EmptyMessage() {
  return <p className="empty">기사가 없습니다</p>;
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
