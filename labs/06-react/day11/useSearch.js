/* 10일차 정답 그대로 — Provider(제공자) 안에서 부릅니다 (11번) */

import { useState } from 'react';

export function useSearch(initialState = "") {
  const [search, setSearch] = useState(initialState);
  return { search, onType: (e) => setSearch(e.target.value), clear: () => setSearch("") };
}
