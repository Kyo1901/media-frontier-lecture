# React 연습 문제지 ③ — 라우팅 · Context · useReducer · memo

> 총 **20문제** — 초급 7 · 중급 9 · 고급 4 · 번호가 커질수록 어려워집니다
> 유형: 결과 예측 2 · 빈칸 채우기 3 · 오류 고치기 4 · 코드 작성 10 · 종합 구현 1
> 공개 범위: React **10~15일차**에 배운 것만 씁니다(각 문제에 「N일차」).
> 소재는 **작은 상점의 상품**(`PRODUCTS`)입니다 — 수업의 뉴스 기사와 다른 소재로, 같은 개념을 새로 짜서 묻습니다. 스타일링(13일차)은 다루지 않습니다.
> 풀이 페이지(**React 연습장 ③**)에서 바로 돌려 보고 채점할 수 있습니다. 정답과 해설은 `react-3-답안지.md` 에 있습니다.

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

- **초급** (1~7번, 7문제): Routes · Route · Link · 없는 주소 · useParams 는 글자 · Context
- **중급** (8~16번, 9문제): useNavigate · 목록 → 상세 · 장바구니 Context · children · useReducer · useSearchParams · ??
- **고급** (17~20번, 4문제): 장바구니 reducer · 하나만 바꾸면 지워지는 주소 · memo · 종합

## 초급 (7문제)

### 문제 1. 주소마다 다른 화면

*빈칸 채우기 · App 화면 · 10일차*

주소가 `/` 이면 `Home`, `/about` 이면 `About` 을 그리시오. 빈칸(`___`)을 채우시오.

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**작성할 것 — App 화면**

```jsx
import { BrowserRouter, Routes, Route } from "react-router";

function Home() {
  return <h1>작은 상점</h1>;
}

function About() {
  return <h1>가게 소개</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <___>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={___} />
      </___>
    </BrowserRouter>
  );
}
```

### 문제 2. Link 로 이동

*코드 작성 · App 화면 · 10일차*

`<nav>` 에 메뉴 두 개를 만드시오 — `상품`(`/`) · `장바구니`(`/cart`).
- 누르면 **페이지를 새로 불러오지 않고** 화면만 바뀌어야 합니다
- (채점기는 맨 `<a href>` 로 «페이지째» 이동하려 하면 막고 알려 줍니다)

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**작성할 것 — App 화면**

```jsx
import { BrowserRouter, Routes, Route, Link } from "react-router";

function Products() {
  return <h1>상품 목록</h1>;
}

function Cart() {
  return <h1>장바구니</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>

      </nav>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### 문제 3. 없는 주소

*코드 작성 · App 화면 · 10일차*

정해 두지 않은 주소(예: `/nope`)로 들어오면 `NotFound` 를 그리시오. `/` 에서는 상품 목록만 보여야 합니다.

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**작성할 것 — App 화면**

```jsx
import { BrowserRouter, Routes, Route } from "react-router";

function Home() {
  return <h1>상품 목록</h1>;
}

function NotFound() {
  return <p>페이지를 찾을 수 없습니다</p>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### 문제 4. useParams 는 글자

*오류 고치기 · App 화면 · 10일차*

`/products/3` 으로 들어오면 3번 상품의 이름이 보여야 하는데, 언제나 「없는 상품」이 나옵니다. 고치시오.

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const PRODUCTS = [
  { id: 1, name: "젤리 펜", category: "문구", price: 1500, stock: 30 },
  { id: 2, name: "머그컵", category: "생활", price: 8000, stock: 5 },
  { id: 3, name: "초코 쿠키", category: "간식", price: 2500, stock: 12 },
  { id: 4, name: "스프링 노트", category: "문구", price: 3000, stock: 0 },
  { id: 5, name: "수세미 세트", category: "생활", price: 4500, stock: 8 },
  { id: 6, name: "보리 과자", category: "간식", price: 1800, stock: 20 },
];
```

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**작성할 것 — App 화면**

```jsx
import { BrowserRouter, Routes, Route, useParams } from "react-router";

function Detail() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return <p>없는 상품</p>;
  return <h2>{product.name}</h2>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/products/:id" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### 문제 5. Routes 없는 Route

*오류 고치기 · App 화면 · 10일차*

실행하면 화면이 비고 오류가 납니다. `/` 에서 「상품 목록」이 보이게 고치시오.

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**작성할 것 — App 화면**

```jsx
import { BrowserRouter, Routes, Route } from "react-router";

function Products() {
  return <h1>상품 목록</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Route path="/" element={<Products />} />
    </BrowserRouter>
  );
}
```

### 문제 6. Context 만들고 쓰기

*빈칸 채우기 · App 화면 · 11일차*

`App` 이 정한 테마(`밤`)를 깊은 곳의 `Label` 이 props 없이 읽게 하시오. 빈칸(`___`)을 채우시오.

**작성할 것 — App 화면**

```jsx
import { createContext, useContext } from "react";

const ThemeContext = ___("낮");

function Label() {
  const theme = ___(ThemeContext);
  return <p>테마: {theme}</p>;
}

function Panel() {
  return (
    <div className="panel">
      <Label />
    </div>
  );
}

export default function App() {
  return (
    <ThemeContext.___ value="밤">
      <Panel />
    </ThemeContext.___>
  );
}
```

### 문제 7. 제공자 밖에서 읽으면

*결과 예측 · 하나 고르기 · 11일차*

다음 화면의 두 줄은 무엇으로 보입니까?
```jsx
import { createContext, useContext } from "react";

const ThemeContext = createContext("낮");

function Label() {
  const theme = useContext(ThemeContext);
  return <p>테마: {theme}</p>;
}

export default function App() {
  return (
    <div>
      <Label />
      <ThemeContext.Provider value="밤">
        <Label />
      </ThemeContext.Provider>
    </div>
  );
}
```

① `테마: 낮` · `테마: 밤`  
② `테마: 밤` · `테마: 밤`  
③ `테마: ` · `테마: 밤` (첫 줄은 빈 값)  
④ 첫 줄에서 오류가 난다

## 중급 (9문제)

### 문제 8. 주문하고 이동 — useNavigate

*코드 작성 · App 화면 · 10일차*

「주문」 폼을 제출하면 `/done` 화면(`<h1>` 「주문 완료」)으로 이동하게 하시오.
- `Order` 의 `<form>` 을 제출하면 `/done` 으로 갑니다
- 제출의 기본 동작(새로 고침)은 막습니다

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**작성할 것 — App 화면**

```jsx
import { BrowserRouter, Routes, Route, useNavigate } from "react-router";

function Order() {
  return (
    <form>
      <h1>주문하기</h1>
      <button>주문</button>
    </form>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Order />} />
        <Route path="/done" element={<h1>주문 완료</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
```

### 문제 9. 목록 → 상세

*코드 작성 · App 화면 · 10일차*

상품 목록과 상세 화면을 만드시오.
- `/` — `<ul>` 의 `<li>` 마다 상품 이름을 `<Link>` 로, 누르면 `/products/번호`
- `/products/:id` — `<h2>` 상품 이름 · `<p>` 가격(`4,500원` 처럼)
(채점기는 `PRODUCTS` 를 다른 상품들로 바꿔서도 눌러 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const PRODUCTS = [
  { id: 1, name: "젤리 펜", category: "문구", price: 1500, stock: 30 },
  { id: 2, name: "머그컵", category: "생활", price: 8000, stock: 5 },
  { id: 3, name: "초코 쿠키", category: "간식", price: 2500, stock: 12 },
  { id: 4, name: "스프링 노트", category: "문구", price: 3000, stock: 0 },
  { id: 5, name: "수세미 세트", category: "생활", price: 4500, stock: 8 },
  { id: 6, name: "보리 과자", category: "간식", price: 1800, stock: 20 },
];
```

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**작성할 것 — App 화면**

```jsx
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router";

function List() {

}

function Detail() {

}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<List />} />
        <Route path="/products/:id" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### 문제 10. 헤더에 장바구니 개수

*코드 작성 · App 화면 · 11일차*

깊은 곳의 「담기」 버튼을 누르면 **헤더**의 개수가 늘게 하시오. props 를 여러 층 내려보내지 말고 Context 로.
- `<header>` 에 「장바구니 N」 (처음 「장바구니 0」)
- `<main>` 안의 `<ul>` 에 상품마다 `<li>` — 이름과 `<button>` 「담기」
(채점기는 `PRODUCTS` 를 다른 상품들로 바꿔서도 눌러 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const PRODUCTS = [
  { id: 1, name: "젤리 펜", category: "문구", price: 1500, stock: 30 },
  { id: 2, name: "머그컵", category: "생활", price: 8000, stock: 5 },
  { id: 3, name: "초코 쿠키", category: "간식", price: 2500, stock: 12 },
  { id: 4, name: "스프링 노트", category: "문구", price: 3000, stock: 0 },
  { id: 5, name: "수세미 세트", category: "생활", price: 4500, stock: 8 },
  { id: 6, name: "보리 과자", category: "간식", price: 1800, stock: 20 },
];
```

**작성할 것 — App 화면**

```jsx
import { createContext, useContext, useState } from "react";

const CartContext = createContext({ count: 0, add: () => {} });

export default function App() {

}
```

### 문제 11. children 받는 상자

*코드 작성 · 컴포넌트 · 11일차*

제목과 **안에 넣은 내용**을 함께 그리는 상자 컴포넌트 `Panel` 을 만드시오.
```jsx
<Panel title="오늘의 특가">
  <p>머그컵 20% 할인</p>
</Panel>
```
가 아래처럼 그려져야 합니다.
```html
<section><h2>오늘의 특가</h2><p>머그컵 20% 할인</p></section>
```
(채점기가 `Panel` 을 여러 내용으로 직접 불러 봅니다)

**작성할 것 — 컴포넌트**

```jsx
function Panel({ title, children }) {

}
```

### 문제 12. 불러오기 상태를 useReducer 로

*코드 작성 · App 화면 · 12일차*

`/api/products` 에서 상품을 받는 «로딩 · 성공 · 실패»를 `useReducer` 로 다루시오.
- state 는 `{ loading, error, items }` 하나, action 은 `시작` · `성공` · `실패` 셋
- 받는 동안 `<p>` 「불러오는 중…」, 실패하면 `<p>` 「불러오지 못했습니다」(로딩 글자는 없앰), 성공하면 이름을 `<ul>` 의 `<li>` 로
(채점기는 서버를 500 으로 바꿔서도 돌려 봅니다)

**가짜 서버** — `fetch` 는 인터넷 대신 이 표대로 답합니다. 그 밖의 주소는 404

| 주소 | 답 |
| --- | --- |
| `api/products` | 200 · JSON 배열 6건 · 300ms 뒤 |

**작성할 것 — App 화면**

```jsx
import { useReducer, useEffect } from "react";

const initial = { loading: true, error: null, items: [] };

function reducer(state, action) {

}

export default function App() {

}
```

### 문제 13. reducer 가 state 를 고쳤다

*오류 고치기 · App 화면 · 12일차*

「하나 더」를 눌러도 숫자가 늘지 않습니다. 오류도 없습니다. 누를 때마다 1씩 늘게 고치시오.

**작성할 것 — App 화면**

```jsx
import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "더하기":
      state.count++;
      return state;
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div>
      <p>{state.count}개</p>
      <button onClick={() => dispatch({ type: "더하기" })}>하나 더</button>
    </div>
  );
}
```

### 문제 14. default 가 없으면

*결과 예측 · 하나 고르기 · 12일차*

「빼기」 버튼을 누르면 어떻게 됩니까? (reducer 에는 `"빼기"` 도 `default` 도 없습니다)
```jsx
import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "더하기":
      return { count: state.count + 1 };
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div>
      <p>{state.count}개</p>
      <button onClick={() => dispatch({ type: "빼기" })}>빼기</button>
    </div>
  );
}
```

① `0개` 그대로 — 모르는 action 은 무시된다  
② 화면이 사라지고 오류 `Cannot read properties of undefined (reading 'count')`  
③ `-1개` 가 된다  
④ 경고만 나오고 화면은 그대로

### 문제 15. 주소로 거르기 — useSearchParams

*코드 작성 · App 화면 · 14일차*

분류 버튼으로 상품을 거르되, 고른 분류를 **주소**(`?cat=간식`)에 담으시오. 주소를 복사해 보내면 같은 화면이 열려야 합니다.
- 버튼 `전체` · `문구` · `생활` · `간식` — `전체` 는 `?cat` 없이(`/`), 나머지는 `/?cat=문구` 처럼
- 주소의 `cat` 에 맞는 상품 이름을 `<ul>` 의 `<li>` 로(없으면 전체)
(채점기는 주소를 `/?cat=간식` 처럼 정해서 열어 보고, `PRODUCTS` 를 다른 상품들로 바꿔서도 돌려 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const PRODUCTS = [
  { id: 1, name: "젤리 펜", category: "문구", price: 1500, stock: 30 },
  { id: 2, name: "머그컵", category: "생활", price: 8000, stock: 5 },
  { id: 3, name: "초코 쿠키", category: "간식", price: 2500, stock: 12 },
  { id: 4, name: "스프링 노트", category: "문구", price: 3000, stock: 0 },
  { id: 5, name: "수세미 세트", category: "생활", price: 4500, stock: 8 },
  { id: 6, name: "보리 과자", category: "간식", price: 1800, stock: 20 },
];
```

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**작성할 것 — App 화면**

```jsx
import { BrowserRouter, Routes, Route, useSearchParams } from "react-router";

const CATS = ["전체", "문구", "생활", "간식"];

function List() {

}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<List />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### 문제 16. 없으면 기본값 — ??

*빈칸 채우기 · App 화면 · 14일차*

주소에 `?sort=` 가 없으면 `낮은가격` 을 쓰시오. 빈칸(`___`)을 채우시오.

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**작성할 것 — App 화면**

```jsx
import { BrowserRouter, Routes, Route, useSearchParams } from "react-router";

function List() {
  const [searchParams] = useSearchParams();
  const sort = searchParams.get("sort") ___ "낮은가격";
  return <p>정렬: {sort}</p>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<List />} />
      </Routes>
    </BrowserRouter>
  );
}
```

## 고급 (4문제)

### 문제 17. 장바구니 reducer — 담기 · 빼기 · 수량

*코드 작성 · App 화면 · 12일차*

장바구니를 `useReducer` 로 만드시오.
- `<ul className="shop">` — 상품마다 `<li>`: 이름과 `<button>` 「담기」
- `<ul className="cart">` — 담은 것마다 `<li>`: `<span>` 「이름 × 수량」과 `<button>` 「빼기」
- 🔴 **같은 상품을 다시 담으면 줄이 늘지 않고 수량이 1 늘어납니다.** 「빼기」는 수량을 1 줄이고, 0 이 되면 줄을 없앱니다
- action 은 `담기` · `빼기`, `switch` 에 `default` 도
(채점기는 `PRODUCTS` 를 다른 상품들로 바꿔서도 눌러 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const PRODUCTS = [
  { id: 1, name: "젤리 펜", category: "문구", price: 1500, stock: 30 },
  { id: 2, name: "머그컵", category: "생활", price: 8000, stock: 5 },
  { id: 3, name: "초코 쿠키", category: "간식", price: 2500, stock: 12 },
  { id: 4, name: "스프링 노트", category: "문구", price: 3000, stock: 0 },
  { id: 5, name: "수세미 세트", category: "생활", price: 4500, stock: 8 },
  { id: 6, name: "보리 과자", category: "간식", price: 1800, stock: 20 },
];
```

**작성할 것 — App 화면**

```jsx
import { useReducer } from "react";

function cartReducer(cart, action) {

}

export default function App() {

}
```

### 문제 18. 하나만 바꾸면 나머지가 지워진다

*오류 고치기 · App 화면 · 14일차*

`/?q=펜` 으로 검색한 화면에서 정렬을 바꾸면 **검색어가 사라집니다**(주소가 `/?sort=높은가격` 이 됨).
정렬을 바꿔도 다른 값(`q`)은 남게 고치시오. 검색어가 없을 때 주소에 `q=` 나 `q=null` 이 붙으면 안 됩니다.

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const PRODUCTS = [
  { id: 1, name: "젤리 펜", category: "문구", price: 1500, stock: 30 },
  { id: 2, name: "머그컵", category: "생활", price: 8000, stock: 5 },
  { id: 3, name: "초코 쿠키", category: "간식", price: 2500, stock: 12 },
  { id: 4, name: "스프링 노트", category: "문구", price: 3000, stock: 0 },
  { id: 5, name: "수세미 세트", category: "생활", price: 4500, stock: 8 },
  { id: 6, name: "보리 과자", category: "간식", price: 1800, stock: 20 },
];
```

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**작성할 것 — App 화면**

```jsx
import { BrowserRouter, Routes, Route, useSearchParams } from "react-router";

function List() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const sort = searchParams.get("sort") ?? "낮은가격";
  const list = PRODUCTS.filter((p) => p.name.includes(q)).sort((a, b) => (sort === "낮은가격" ? a.price - b.price : b.price - a.price));
  function changeSort(value) {
    setSearchParams({ sort: value });
  }
  return (
    <div>
      <p>검색어: {q}</p>
      <select value={sort} onChange={(e) => changeSort(e.target.value)}>
        <option>낮은가격</option>
        <option>높은가격</option>
      </select>
      <ul>
        {list.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<List />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### 문제 19. memo — 안 바뀐 줄은 다시 안 그린다

*코드 작성 · App 화면 · 15일차*

검색칸에 한 글자 칠 때마다 상품 줄(`ProductRow`)이 **전부** 다시 그려집니다. `memo` 로, 그대로인 줄은 다시 그리지 않게 하시오.
- 검색칸(`<input>`) — 이름에 그 글자가 든 상품만
- `<p>` 「고른 상품: 이름」 — 줄의 「고르기」를 누르면 바뀜
- `ProductRow` 맨 윗줄 `window.__rows` 는 채점용입니다(그린 횟수를 셉니다 — 지우지 마십시오)
- 🔴 `useMemo` · `useCallback` 은 쓰지 않습니다(수업에서 이름만 봄)
(채점기는 `PRODUCTS` 를 다른 상품들로 바꿔서도 그려 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const PRODUCTS = [
  { id: 1, name: "젤리 펜", category: "문구", price: 1500, stock: 30 },
  { id: 2, name: "머그컵", category: "생활", price: 8000, stock: 5 },
  { id: 3, name: "초코 쿠키", category: "간식", price: 2500, stock: 12 },
  { id: 4, name: "스프링 노트", category: "문구", price: 3000, stock: 0 },
  { id: 5, name: "수세미 세트", category: "생활", price: 4500, stock: 8 },
  { id: 6, name: "보리 과자", category: "간식", price: 1800, stock: 20 },
];
```

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

function ProductRow({ product, onPick }) {
  window.__rows = (window.__rows || 0) + 1;
  return (
    <li>
      {product.name} <button onClick={() => onPick(product.name)}>고르기</button>
    </li>
  );
}

export default function App() {
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState("");
  const list = PRODUCTS.filter((p) => p.name.includes(q));
  return (
    <div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="검색" />
      <p>고른 상품: {picked}</p>
      <ul>
        {list.map((p) => (
          <ProductRow key={p.id} product={p} onPick={(name) => setPicked(name)} />
        ))}
      </ul>
    </div>
  );
}
```

### 문제 20. 작은 상점

*종합 구현 · App 화면 · 14일차*

10~14일차를 모아 작은 상점을 만드시오.
- **장바구니는 Context + useReducer** — 같은 상품을 다시 담으면 수량 +1
- `<header>` — `<Link>` 「상점」(`/`)과 `<Link>` 「장바구니 N」(`/cart`, N 은 담은 수량의 합) — **어느 화면에서나** 보입니다
- `/` — 분류 버튼 `전체` · `문구` · `생활` · `간식`(고른 것은 주소 `?cat=` 에) · `<ul className="shop">` 의 `<li>` 마다 이름 `<Link>`(→ `/products/번호`)와 `<button>` 「담기」
- `/products/:id` — `<h2>` 이름과 `<button>` 「담기」
- `/cart` — `<h1>` 「장바구니」와 `<ul className="cart">` 의 `<li>` 「이름 × 수량」
(채점기는 `PRODUCTS` 를 다른 상품들로 바꿔서도 돌려 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const PRODUCTS = [
  { id: 1, name: "젤리 펜", category: "문구", price: 1500, stock: 30 },
  { id: 2, name: "머그컵", category: "생활", price: 8000, stock: 5 },
  { id: 3, name: "초코 쿠키", category: "간식", price: 2500, stock: 12 },
  { id: 4, name: "스프링 노트", category: "문구", price: 3000, stock: 0 },
  { id: 5, name: "수세미 세트", category: "생활", price: 4500, stock: 8 },
  { id: 6, name: "보리 과자", category: "간식", price: 1800, stock: 20 },
];
```

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**작성할 것 — App 화면**

```jsx
import { createContext, useContext, useReducer } from "react";
import { BrowserRouter, Routes, Route, Link, useParams, useSearchParams } from "react-router";

const CartContext = createContext({ cart: [], dispatch: () => {} });

export default function App() {

}
```
