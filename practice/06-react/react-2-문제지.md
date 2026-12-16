# React 연습 문제지 ② — 폼 · useEffect · API · 훅 · 정렬

> 총 **20문제** — 초급 7 · 중급 9 · 고급 4 · 번호가 커질수록 어려워집니다
> 유형: 결과 예측 3 · 빈칸 채우기 1 · 오류 고치기 6 · 코드 작성 9 · 종합 구현 1
> 공개 범위: React **5~9일차**에 배운 것만 씁니다(각 문제에 「N일차」).
> 소재는 **요리 레시피**(`RECIPES`)입니다 — 수업의 뉴스 기사와 다른 소재로, 같은 개념을 새로 짜서 묻습니다.
> 풀이 페이지(**React 연습장 ②**)에서 바로 돌려 보고 채점할 수 있습니다. 정답과 해설은 `react-2-답안지.md` 에 있습니다.

## 채점은 이렇게 합니다

- 여러분의 코드를 **실제로 돌려** 화면을 봅니다 — 그려진 글자 · 요소 개수 · 누른 뒤의 모습 · `console.log` 로 찍힌 줄. **쓰는 방법은 자유**입니다.
- 화면 문제는 `export default function App()` 이 그립니다. 채점기가 직접 **누르고 · 입력하고 · 제출해 보고** 화면을 봅니다. 컴포넌트 · 훅 문제는 채점기가 그 이름을 직접 불러 봅니다 — 문제에 적힌 **이름을 그대로** 쓰십시오.
- 🔴 **인터넷이 필요합니다** — 채점 엔진(Babel · React)을 인터넷에서 받아 씁니다. 못 받으면 코드 문제는 실행 · 채점할 수 없고, 고르기 · 답 적기 문제는 그대로 풀 수 있습니다.
- 수업의 Vite 템플릿처럼 **`StrictMode`** 로 감싸 그립니다 — 개발 중에는 `useEffect` 가 두 번 돕니다. `key` 경고 같은 **개발 경고도 채점에 씁니다.**
- 문제에 「채점기는 … 바꿔서도 … 봅니다」라고 적힌 문제는 **주어진 데이터(또는 가짜 서버의 답)를 바꿔 끼운 숨은 검사**가 있습니다 — 화면 글자를 그대로 적은 답은 걸립니다.
- 라우터 문제는 `BrowserRouter` 를 수업처럼 그대로 쓰십시오 — 채점기가 `MemoryRouter` 로 바꿔 시작 주소를 정합니다.
- `fetch` 는 인터넷 대신 문제의 **가짜 서버** 표대로 답합니다(404 · 500 · 지연도 흉내 냅니다).
- 끝나지 않는 코드는 5초 뒤 멈추고 알려 줍니다. 오류 문구는 수업의 Vite 화면과 조금 다를 수 있습니다(이 연습장은 Babel 로 바꿉니다).
- 코드를 쓰지 않는 문제도 있습니다 — **하나 고르기** · **모두 고르기**(맞는 것을 빠짐없이) · **답 적기**(찍히는 값을 적는다). 「빈칸 채우기」 · 「오류 고치기」는 시작 코드를 고쳐서 냅니다.

## 목차

- **초급** (1~7번, 7문제): value 와 onChange · 입력값은 글자 · preventDefault · select · useEffect 의존성
- **중급** (8~16번, 9문제): 의존성 배열 · 정리 함수 · 멈추지 않는 effect · fetch 와 로딩 · 실패 · async effect · 커스텀 훅 · 정렬
- **고급** (17~20번, 4문제): useFetch · 훅 앞의 return · 상태 셋 → 화면 하나 · 종합

## 초급 (7문제)

### 문제 1. 안 쳐지는 입력칸

*오류 고치기 · App 화면 · 5일차*

요리 이름을 치면 아래 미리보기에 따라 나와야 하는데, 입력칸에 **글자가 쳐지지 않습니다.**
- 치는 대로 `<p>` 「미리보기: …」 가 바뀌고
- 「지우기」를 누르면 **입력칸과 미리보기가 함께** 비게 고치시오

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  return (
    <div>
      <input value={name} placeholder="요리 이름" />
      <button onClick={() => setName("")}>지우기</button>
      <p>미리보기: {name}</p>
    </div>
  );
}
```

### 문제 2. 입력값은 글자

*오류 고치기 · App 화면 · 5일차*

인원을 넣으면 「한 명 더 오면 N인분」을 보여 주는 화면입니다. 처음부터 `21인분` 이 나오고, 3 을 넣으면 `31인분` 이 됩니다.
**숫자로 더해** 처음 `3인분`, 3 을 넣으면 `4인분` 이 되게 고치시오.

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {
  const [people, setPeople] = useState("2");
  return (
    <div>
      <label>
        인원 <input type="number" value={people} onChange={(e) => setPeople(e.target.value)} />
      </label>
      <p>한 명 더 오면 {people + 1}인분</p>
    </div>
  );
}
```

### 문제 3. 제출하면 새로 고침되지 않게

*빈칸 채우기 · App 화면 · 5일차*

요리 이름을 쳐서 「추가」하면 목록에 붙는 폼입니다. 실제 브라우저에서는 제출할 때마다 **페이지가 새로 고침**되어 목록이 사라집니다. 빈칸(`___`)을 채우시오.

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [list, setList] = useState([]);
  function handleSubmit(e) {
    e.___();
    setList([...list, name]);
    setName("");
  }
  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button>추가</button>
      <ul>
        {list.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    </form>
  );
}
```

### 문제 4. 고르기 칸(select)

*코드 작성 · App 화면 · 5일차*

분류를 고르는 `<select>` 를 만드시오.
- 보기는 `한식` · `양식` · `디저트` (처음 고른 것은 `한식`)
- 아래 `<p>` 에 「고른 분류: 한식」 처럼 지금 고른 것을 보여 줍니다

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {

}
```

### 문제 5. 의존성 [] — 개발 서버에서는 두 번

*결과 예측 · 하나 고르기 · 6일차*

수업의 Vite 개발 서버(`StrictMode`)에서 처음 화면이 뜰 때, 콘솔에 `시작` 이 몇 번 찍힙니까?
```jsx
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    console.log("시작");
  }, []);
  return <h1>오늘의 레시피</h1>;
}
```

① 1번  
② 2번  
③ 0번  
④ 끝없이 찍힌다

### 문제 6. useEffect is not defined

*오류 고치기 · App 화면 · 6일차*

문서 제목(브라우저 탭 글자)을 바꾸려는데 화면이 하얗게 비고 `useEffect is not defined` 오류가 납니다. 고치시오.

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {
  const [count] = useState(6);
  useEffect(() => {
    document.title = `레시피 ${count}개`;
  }, [count]);
  return <h1>오늘의 레시피 {count}개</h1>;
}
```

### 문제 7. 문서 제목 바꾸기

*코드 작성 · App 화면 · 6일차*

「좋아요」 버튼을 누른 횟수를 **문서 제목**(`document.title`)에 보여 주시오.
- 버튼(`<button>`) 「좋아요」 하나
- 문서 제목은 처음 `좋아요 0`, 두 번 누르면 `좋아요 2`
- 제목은 `useEffect` 안에서 바꿉니다

**작성할 것 — App 화면**

```jsx
import { useState, useEffect } from "react";

export default function App() {

}
```

## 중급 (9문제)

### 문제 8. 의존성 배열이 「언제」

*결과 예측 · 모두 고르기 · 6일차*

화면이 뜬 뒤 버튼을 **한 번** 누릅니다. **그때**(누른 뒤에) 콘솔에 찍히는 것을 모두 고르시오.
```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  useEffect(() => { console.log("A"); }, []);
  useEffect(() => { console.log("B"); }, [a]);
  useEffect(() => { console.log("C"); });
  useEffect(() => { console.log("D"); }, [b]);
  return <button onClick={() => setB(b + 1)}>b 바꾸기</button>;
}
```

(맞는 것을 **모두** 고르시오)

① `A`  
② `B`  
③ `C`  
④ `D`

### 문제 9. 요리 타이머 — 켠 것은 끈다

*코드 작성 · App 화면 · 6일차*

1초마다 1씩 늘어나는 타이머를 만드시오.
- `Timer` 컴포넌트가 `<p>` 「N초」를 그립니다(처음 「0초」). 1초마다 `console.log("째깍")` 을 찍고 1 늘립니다
- `App` 은 「타이머 숨기기」 버튼과 `Timer` 를 그리고, 버튼을 누르면 `Timer` 를 화면에서 뺍니다
- 🔴 숨긴 뒤에는 **째깍이 더 찍히지 않아야** 합니다(개발 서버 기준 — 채점기도 `StrictMode` 로 그립니다)

**작성할 것 — App 화면**

```jsx
import { useState, useEffect } from "react";

function Timer() {
  const [sec, setSec] = useState(0);

  return <p>{sec}초</p>;
}

export default function App() {
  const [show, setShow] = useState(true);
  return (
    <div>
      <button onClick={() => setShow(false)}>타이머 숨기기</button>
      {show && <Timer />}
    </div>
  );
}
```

### 문제 10. 의존성이 없어 멈추지 않는다

*오류 고치기 · App 화면 · 6일차*

레시피 조리 시간의 합계를 보여 주려는데, 숫자가 미친 듯이 올라가고 콘솔에 `Maximum update depth exceeded` 가 찍힙니다.
「모든 레시피 합계 195분」이 **한 번만** 계산되게 고치시오.
(맨 윗줄 `window.__renders` 는 채점용입니다 — 그린 횟수를 셉니다. 지우지 마십시오)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const RECIPES = [
  { id: 1, name: "된장찌개", category: "한식", minutes: 25, likes: 120 },
  { id: 2, name: "토마토 파스타", category: "양식", minutes: 20, likes: 95 },
  { id: 3, name: "당근 케이크", category: "디저트", minutes: 60, likes: 8 },
  { id: 4, name: "비빔밥", category: "한식", minutes: 15, likes: 210 },
  { id: 5, name: "버섯 리조또", category: "양식", minutes: 35, likes: 47 },
  { id: 6, name: "단호박 푸딩", category: "디저트", minutes: 40, likes: 63 },
];
```

**작성할 것 — App 화면**

```jsx
import { useState, useEffect } from "react";

export default function App() {
  window.__renders = (window.__renders || 0) + 1;
  const [total, setTotal] = useState(0);
  useEffect(() => {
    let sum = 0;
    for (const r of RECIPES) sum += r.minutes;
    setTotal(total + sum);
  });
  return <p>모든 레시피 합계 {total}분</p>;
}
```

### 문제 11. 불러오는 중 → 목록

*코드 작성 · App 화면 · 7일차*

가짜 서버의 `/api/recipes` 에서 레시피를 받아 이름을 `<ul>` 의 `<li>` 로 그리시오.
- 받는 동안 `<p>` 「불러오는 중…」을 보여 주고, 다 받으면 **없앱니다**
- 목록(`<ul>`)은 처음부터 그려 둬도 됩니다(받기 전에는 비어 있음)
(채점기는 서버가 다른 레시피를 주게 바꿔서도 돌려 봅니다)

**가짜 서버** — `fetch` 는 인터넷 대신 이 표대로 답합니다. 그 밖의 주소는 404

| 주소 | 답 |
| --- | --- |
| `api/recipes` | 200 · JSON 배열 6건 · 300ms 뒤 |

**작성할 것 — App 화면**

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

}
```

### 문제 12. 실패해도 안 터지는 fetch

*코드 작성 · App 화면 · 7일차*

`/api/recipes` 에서 레시피를 받아 그리되, **서버가 실패해도** 화면이 깨지지 않게 하시오.
- 받는 동안 `<p>` 「불러오는 중…」 — 성공이든 실패든 끝나면 없앱니다
- 서버가 실패(500 등)하면 `<p>` 「불러오지 못했습니다」
- 성공하면 이름을 `<ul>` 의 `<li>` 로
(채점기는 서버를 500 으로 바꿔서도 돌려 봅니다)

**가짜 서버** — `fetch` 는 인터넷 대신 이 표대로 답합니다. 그 밖의 주소는 404

| 주소 | 답 |
| --- | --- |
| `api/recipes` | 200 · JSON 배열 6건 · 300ms 뒤 |

**작성할 것 — App 화면**

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

}
```

### 문제 13. useEffect(async …)

*오류 고치기 · App 화면 · 7일차*

레시피를 받아 그리는 코드인데, 콘솔에 `useEffect must not return anything besides a function` 경고가 나옵니다.
경고 없이 이름 6개가 그려지게 고치시오.

**가짜 서버** — `fetch` 는 인터넷 대신 이 표대로 답합니다. 그 밖의 주소는 404

| 주소 | 답 |
| --- | --- |
| `api/recipes` | 200 · JSON 배열 6건 · 300ms 뒤 |

**작성할 것 — App 화면**

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  useEffect(async () => {
    const res = await fetch("/api/recipes");
    setRecipes(await res.json());
  }, []);
  return (
    <ul>
      {recipes.map((r) => (
        <li key={r.id}>{r.name}</li>
      ))}
    </ul>
  );
}
```

### 문제 14. useToggle 만들기

*코드 작성 · 커스텀 훅 · 8일차*

켜짐 · 꺼짐을 다루는 커스텀 훅 `useToggle` 을 만드시오.
- `useToggle(initial)` — 처음 값(안 주면 `false`)
- `[on, toggle]` 을 돌려줍니다. `toggle()` 을 부르면 `on` 이 반대로 바뀝니다
- 🔴 한 컴포넌트에서 두 번 쓰면 **두 값은 따로** 움직여야 합니다
(채점기가 `useToggle` 을 쓰는 시험용 컴포넌트를 만들어 눌러 봅니다)

**작성할 것 — 커스텀 훅**

```jsx
import { useState } from "react";

function useToggle(initial = false) {

}
```

### 문제 15. 정렬 — 시간순 · 좋아요순 · 처음 순서

*코드 작성 · App 화면 · 9일차*

레시피 이름을 `<ul>` 의 `<li>` 로 그리고, 버튼 셋으로 순서를 바꾸시오.
- `시간순` — 조리 시간(`minutes`)이 짧은 것부터
- `좋아요순` — 좋아요(`likes`)가 많은 것부터
- `처음 순서` — 데이터에 적힌 순서 그대로(처음 화면도 이 순서)
(채점기는 `RECIPES` 를 다른 레시피들로 바꿔서도 눌러 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const RECIPES = [
  { id: 1, name: "된장찌개", category: "한식", minutes: 25, likes: 120 },
  { id: 2, name: "토마토 파스타", category: "양식", minutes: 20, likes: 95 },
  { id: 3, name: "당근 케이크", category: "디저트", minutes: 60, likes: 8 },
  { id: 4, name: "비빔밥", category: "한식", minutes: 15, likes: 210 },
  { id: 5, name: "버섯 리조또", category: "양식", minutes: 35, likes: 47 },
  { id: 6, name: "단호박 푸딩", category: "디저트", minutes: 40, likes: 63 },
];
```

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {

}
```

### 문제 16. 글자로 받은 좋아요

*결과 예측 · 답 적기 · 9일차*

서버가 좋아요 수를 **글자**로 보내 왔습니다. 다음 코드가 찍는 값은?
```js
const likes = ["90", "120", "8"];
console.log(likes.sort()[0]);
```

**답 적기** — 찍히는 값 하나: `______`

## 고급 (4문제)

### 문제 17. useFetch 만들기

*코드 작성 · 커스텀 훅 · 8일차*

주소를 받아 데이터를 가져오는 커스텀 훅 `useFetch(url)` 을 만드시오.
- `{ data, loading, error }` 를 돌려줍니다 — 처음 `loading` 은 `true`, `data` · `error` 는 `null`
- 성공하면 `data` 에 받은 JSON, 서버가 실패(`res.ok` 가 아님)하면 `error` 에 무언가(예: 오류 문구)
- 성공이든 실패든 끝나면 `loading` 은 `false`
(채점기가 `useFetch` 를 쓰는 시험용 컴포넌트로 `/api/recipes` · `/api/broken`(500) 을 불러 봅니다)

**가짜 서버** — `fetch` 는 인터넷 대신 이 표대로 답합니다. 그 밖의 주소는 404

| 주소 | 답 |
| --- | --- |
| `api/recipes` | 200 · JSON 배열 6건 · 300ms 뒤 |
| `api/broken` | 500 · JSON {"message":"서버 오류"} · 100ms 뒤 |

**작성할 것 — 커스텀 훅**

```jsx
import { useState, useEffect } from "react";

function useFetch(url) {

}
```

### 문제 18. 훅 앞의 return

*오류 고치기 · App 화면 · 8일차*

조리 순서를 접었다 펼치는 화면입니다. 펼쳐서 「한 단계 끝」을 두 번 누르고(「완료 2단계」), **접었다 다시 펼치면 「완료 0단계」로 돌아갑니다.** 오류도 경고 창도 없습니다.
접었다 펼쳐도 **「완료 2단계」가 남게**, 오류 없이 고치시오.
🔴 오류 없이 값이 조용히 사라지는 것이 오류가 나는 것보다 더 무섭습니다 — 화면만 봐서는 고장인 줄 모릅니다.

**작성할 것 — App 화면**

```jsx
import { useState, useEffect } from "react";

function Steps({ open }) {
  if (!open) return null;
  const [done, setDone] = useState(0);
  useEffect(() => {
    document.title = `완료 ${done}단계`;
  }, [done]);
  return (
    <div>
      <p>완료 {done}단계</p>
      <button onClick={() => setDone(done + 1)}>한 단계 끝</button>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)}>조리 순서 펼치기 / 접기</button>
      <Steps open={open} />
    </div>
  );
}
```

### 문제 19. 상태 셋 → 화면 하나

*코드 작성 · App 화면 · 9일차*

검색 · 분류 · 정렬을 한 목록에 함께 적용하시오.
- `<input className="q">` — 이름에 이 글자가 들어간 레시피만(빈칸이면 전부)
- `<select className="cat">` — 보기 `전체` · `한식` · `양식` · `디저트` (처음 `전체`)
- `<select className="sort">` — 보기 `처음 순서` · `시간순`(`minutes` 짧은 것부터) (처음 `처음 순서`)
- 결과 이름을 `<ul>` 의 `<li>` 로. 🔴 셋을 **어떤 순서로 바꿔도** 셋 모두 맞게 적용되어야 합니다
(채점기는 `RECIPES` 를 다른 레시피들로 바꿔서도 돌려 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const RECIPES = [
  { id: 1, name: "된장찌개", category: "한식", minutes: 25, likes: 120 },
  { id: 2, name: "토마토 파스타", category: "양식", minutes: 20, likes: 95 },
  { id: 3, name: "당근 케이크", category: "디저트", minutes: 60, likes: 8 },
  { id: 4, name: "비빔밥", category: "한식", minutes: 15, likes: 210 },
  { id: 5, name: "버섯 리조또", category: "양식", minutes: 35, likes: 47 },
  { id: 6, name: "단호박 푸딩", category: "디저트", minutes: 40, likes: 63 },
];
```

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {

}
```

### 문제 20. 레시피 찾기 화면

*종합 구현 · App 화면 · 9일차*

지금까지를 모아 레시피 찾기 화면을 만드시오.
- `/api/recipes` 에서 받습니다. 받는 동안 `<p>` 「불러오는 중…」, 실패하면 `<p>` 「불러오지 못했습니다」
- `<input className="q">` 이름 검색 · `<select className="sort">` 보기 `처음 순서` · `좋아요순`(`likes` 많은 것부터)
- 레시피마다 `<li>` 안에 `<span>` 이름과 `<button>` — 찜하지 않았으면 「찜」, 찜했으면 「찜함」(누를 때마다 바뀜)
- 「찜만 보기」 버튼 — 커스텀 훅 `useToggle` 로 켜고 끕니다. 켜지면 찜한 것만 보이고 버튼 글자는 「전체 보기」
(채점기는 서버를 500 으로 바꿔서도 돌려 봅니다)

**가짜 서버** — `fetch` 는 인터넷 대신 이 표대로 답합니다. 그 밖의 주소는 404

| 주소 | 답 |
| --- | --- |
| `api/recipes` | 200 · JSON 배열 6건 · 300ms 뒤 |

**작성할 것 — App 화면**

```jsx
import { useState, useEffect } from "react";

function useToggle(initial = false) {

}

export default function App() {

}
```
