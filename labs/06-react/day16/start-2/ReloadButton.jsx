/* ============================================================
   16일차 스타일 끝낸 출발(14:38 에 갈아타는 폴더) = 16일차 출발 + 실습 스타일 완성
   「새로 받기」 · 「다시 시도」 — 같은 모양 · 같은 일이 두 곳 → 이름을 붙여 하나로 (13일차 18번)
   🔴 글자는 children 으로 받습니다 (11일차 — Provider 가 안쪽을 받던 그것)
   🔴 reload 는 Context 에서 직접 꺼냅니다 — ArticleList 가 넘겨줄 필요가 없습니다
   ============================================================ */
import Button from '@mui/material/Button';
import { useArticleContext } from './ArticleContext.jsx';

function ReloadButton({ children }) {
  const { reload } = useArticleContext();
  return <Button variant="contained" onClick={reload}>{children}</Button>;
}

export default ReloadButton;
