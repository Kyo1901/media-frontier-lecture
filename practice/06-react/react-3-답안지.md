# React 연습 답안지 ③ (해설 포함)

> 총 **20문제** — 초급 7 · 중급 9 · 고급 4 · 번호가 커질수록 어려워집니다
> 유형: 결과 예측 2 · 빈칸 채우기 3 · 오류 고치기 4 · 코드 작성 10 · 종합 구현 1
>
> 같은 결과를 내는 다른 코드도 정답입니다. 채점은 쓴 방법이 아니라 **돌려 본 화면 · 결과**를 봅니다.
> 아래 정답은 모두 실제 Chrome 에서 검사를 전부 통과하고, 「흔한 오답」은 적힌 검사에서 실제로 걸리는 것을 확인한 것입니다. 고르기 문제의 코드도 실제로 돌려 본 결과입니다.
> 오류 문구는 이 연습장(Babel · React 19 개발 빌드)에서 뽑은 글자입니다 — 수업의 Vite 화면은 조금 다를 수 있습니다.

## 빠른 찾기

- **초급**: 1~7번
- **중급**: 8~16번
- **고급**: 17~20번

---

## 초급

### 문제 1. 주소마다 다른 화면

*빈칸 채우기 · App 화면 · 10일차*

**문제**

주소가 `/` 이면 `Home`, `/about` 이면 `About` 을 그리시오. 빈칸(`___`)을 채우시오.

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**시작 코드**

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

**정답**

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
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
```

**해설**

`<Routes>` 가 지금 주소에 맞는 `<Route>` 하나를 골라 그 `element` 를 그립니다. `element` 에는 컴포넌트 **이름이 아니라 그릴 요소** `<About />` 를 넣습니다.
(참고 — React Router 는 주소의 대소문자를 가리지 않습니다. `path="/About"` 도 `/about` 에 맞습니다.)

**검사 항목** (2개)

1. / → h1 「작은 상점」
2. /about → h1 「가게 소개」

**흔한 오답** — 「/about → h1 「가게 소개」」에서 걸립니다

`element={About}` 처럼 **함수 자체**를 넘긴 경우입니다. `element` 는 «그릴 것(JSX)»을 받으므로 `<About />` 이어야 합니다 — 함수를 넘기면 `/about` 화면이 비고 `Functions are not valid as a React child` 경고만 나옵니다.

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
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={About} />
      </Routes>
    </BrowserRouter>
  );
}
```

---

### 문제 2. Link 로 이동

*코드 작성 · App 화면 · 10일차*

**문제**

`<nav>` 에 메뉴 두 개를 만드시오 — `상품`(`/`) · `장바구니`(`/cart`).
- 누르면 **페이지를 새로 불러오지 않고** 화면만 바뀌어야 합니다
- (채점기는 맨 `<a href>` 로 «페이지째» 이동하려 하면 막고 알려 줍니다)

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**시작 코드**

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

**정답**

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
        <Link to="/">상품</Link> <Link to="/cart">장바구니</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}
```

**해설**

`<Link to="/cart">` 는 화면에는 `<a>` 로 그려지지만, 누르면 **브라우저의 이동을 막고** 주소만 바꿔 React Router 가 화면을 갈아 끼웁니다. 페이지를 새로 불러오지 않으므로 state 가 남고 빠릅니다.
맨 `<a href>` 는 서버에 새 페이지를 달라고 하는 «진짜 이동»입니다.

**검사 항목** (3개)

1. 처음 h1 「상품 목록」 · 메뉴 링크 둘
2. 「장바구니」를 누르면 h1 「장바구니」 · 주소 /cart
3. 페이지째 이동하지 않는다(맨 `<a href>` 가 아님)

**흔한 오답** — 「페이지째 이동하지 않는다(맨 `<a href>` 가 아님)」에서 걸립니다

HTML 처럼 `<a href>` 를 쓴 경우입니다. 실제 브라우저에서는 화면이 바뀌긴 하지만 **페이지 전체를 새로 불러옵니다** — state 가 전부 사라지고 깜빡입니다.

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
        <a href="/">상품</a> <a href="/cart">장바구니</a>
      </nav>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}
```

---

### 문제 3. 없는 주소

*코드 작성 · App 화면 · 10일차*

**문제**

정해 두지 않은 주소(예: `/nope`)로 들어오면 `NotFound` 를 그리시오. `/` 에서는 상품 목록만 보여야 합니다.

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**시작 코드**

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

**정답**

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
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
```

**해설**

`path="*"` 는 «앞의 어느 것에도 맞지 않는 모든 주소»입니다. `<Routes>` **안**에 두어야 다른 Route 와 함께 하나만 골라집니다.

**검사 항목** (2개)

1. /nope → 「페이지를 찾을 수 없습니다」
2. / → h1 「상품 목록」만(찾을 수 없다는 글 없음)

**흔한 오답** — 「/ → h1 「상품 목록」만(찾을 수 없다는 글 없음)」에서 걸립니다

`<NotFound />` 를 `<Routes>` **밖**에 둔 경우입니다. `<Routes>` 밖의 것은 주소와 상관없이 늘 그려지므로, 멀쩡한 `/` 에서도 「페이지를 찾을 수 없습니다」가 함께 보입니다.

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
      <NotFound />
    </BrowserRouter>
  );
}
```

---

### 문제 4. useParams 는 글자

*오류 고치기 · App 화면 · 10일차*

**문제**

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

**시작 코드**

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

**정답**

```jsx
import { BrowserRouter, Routes, Route, useParams } from "react-router";

function Detail() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === Number(id));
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

**해설**

주소는 글자라서 `useParams()` 가 주는 `id` 도 언제나 **글자** `"3"` 입니다. 데이터의 `id` 는 숫자 `3` 이므로 `===` 로 비교하면 늘 거짓입니다.
`Number(id)` 로 바꿔 비교합니다(`p.id === Number(id)`).

**검사 항목** (2개)

1. /products/3 → h2 「초코 쿠키」
2. /products/99 → 「없는 상품」

**흔한 오답** — 「/products/3 → h2 「초코 쿠키」」에서 걸립니다

숫자로 바꾼 값(`num`)을 만들어 놓고 정작 `find` 에서는 그대로 `id` 를 쓴 경우입니다. 바꾼 값을 **쓰는 곳**까지 바꿔야 합니다.

```jsx
import { BrowserRouter, Routes, Route, useParams } from "react-router";

function Detail() {
  const { id } = useParams();
  const num = Number(id);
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

---

### 문제 5. Routes 없는 Route

*오류 고치기 · App 화면 · 10일차*

**문제**

실행하면 화면이 비고 오류가 납니다. `/` 에서 「상품 목록」이 보이게 고치시오.

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**시작 코드**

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

**정답**

```jsx
import { BrowserRouter, Routes, Route } from "react-router";

function Products() {
  return <h1>상품 목록</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Products />} />
      </Routes>
    </BrowserRouter>
  );
}
```

**해설**

`<Route>` 는 혼자서는 아무것도 그리지 않는 «규칙 한 줄»입니다. 이 연습장에서 `<Route>` 를 `<Routes>` 없이 쓰면 `A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.` 가 납니다.
`<Route>` 들은 언제나 `<Routes>` 로 감쌉니다.

**검사 항목** (2개)

1. 오류가 없다
2. / → h1 「상품 목록」

**흔한 오답** — 「오류가 없다」에서 걸립니다

「감싸라」는 말에 `<div>` 로 감싼 경우입니다. `<Route>` 를 골라 주는 것은 `<Routes>` 뿐이라 같은 오류가 그대로 납니다.

```jsx
import { BrowserRouter, Routes, Route } from "react-router";

function Products() {
  return <h1>상품 목록</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <div>
        <Route path="/" element={<Products />} />
      </div>
    </BrowserRouter>
  );
}
```

---

### 문제 6. Context 만들고 쓰기

*빈칸 채우기 · App 화면 · 11일차*

**문제**

`App` 이 정한 테마(`밤`)를 깊은 곳의 `Label` 이 props 없이 읽게 하시오. 빈칸(`___`)을 채우시오.

**시작 코드**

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

**정답**

```jsx
import { createContext, useContext } from "react";

const ThemeContext = createContext("낮");

function Label() {
  const theme = useContext(ThemeContext);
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
    <ThemeContext.Provider value="밤">
      <Panel />
    </ThemeContext.Provider>
  );
}
```

**해설**

Context 는 세 단계입니다.
- `createContext(기본값)` — 통로를 만든다
- `<ThemeContext.Provider value={…}>` — 그 아래 전체에 값을 내려 준다
- `useContext(ThemeContext)` — 아무리 깊어도 props 없이 꺼내 쓴다
제공자에 `value` 를 빠뜨리면 개발 서버가 `The value prop is required for the <Context.Provider>` 경고를 냅니다.

**검사 항목** (2개)

1. p 「테마: 밤」
2. 깊은 곳(.panel 안)의 Label 이 읽는다 · 제공자 경고 없음

**흔한 오답** — 「p 「테마: 밤」」에서 걸립니다

제공자는 만들었는데 `value` 를 빠뜨린 경우입니다. 제공자 안에서는 기본값(`낮`)이 아니라 **제공자가 준 값**을 읽으므로, 값이 없으면 `undefined` — 「테마: 」 뒤가 빕니다.

```jsx
import { createContext, useContext } from "react";

const ThemeContext = createContext("낮");

function Label() {
  const theme = useContext(ThemeContext);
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
    <ThemeContext.Provider>
      <Panel />
    </ThemeContext.Provider>
  );
}
```

---

### 문제 7. 제공자 밖에서 읽으면

*결과 예측 · 하나 고르기 · 11일차*

**문제**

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

**정답** — ① `테마: 낮` · `테마: 밤`

**실제로 돌려 보면**

```text
테마: 낮
테마: 밤
```

**해설**

`useContext` 는 자기 **위쪽에서 가장 가까운 제공자**의 값을 읽습니다. 위에 제공자가 없으면 `createContext("낮")` 에 적은 **기본값**을 읽습니다 — 오류가 아니라서 «제공자를 깜빡한 실수»가 조용히 숨습니다.
그래서 수업에서는 제공자 밖에서 쓰면 일부러 오류를 던지는 훅을 만들어 썼습니다.

**흔한 오답** — ②

같은 `App` 안이니 둘 다 `밤` 이라고 본 경우입니다. 값은 **제공자 아래에서만** 내려갑니다 — 첫 `Label` 은 제공자 바깥입니다.

---

## 중급

### 문제 8. 주문하고 이동 — useNavigate

*코드 작성 · App 화면 · 10일차*

**문제**

「주문」 폼을 제출하면 `/done` 화면(`<h1>` 「주문 완료」)으로 이동하게 하시오.
- `Order` 의 `<form>` 을 제출하면 `/done` 으로 갑니다
- 제출의 기본 동작(새로 고침)은 막습니다

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**시작 코드**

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

**정답**

```jsx
import { BrowserRouter, Routes, Route, useNavigate } from "react-router";

function Order() {
  const navigate = useNavigate();
  function handleSubmit(e) {
    e.preventDefault();
    navigate("/done");
  }
  return (
    <form onSubmit={handleSubmit}>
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

**해설**

코드에서 주소를 바꿀 때는 `useNavigate()` 가 준 함수를 부릅니다 — `navigate("/done")`. «무언가를 한 뒤에 이동»(주문 · 로그인)할 때 씁니다. 누르면 바로 가는 메뉴라면 `<Link>` 입니다.
폼 제출이므로 5일차처럼 `e.preventDefault()` 가 먼저입니다.

**검사 항목** (3개)

1. 제출하면 주소가 /done
2. 제출하면 h1 「주문 완료」
3. 제출의 기본 동작(새로 고침)을 막는다

**흔한 오답** — 「제출의 기본 동작(새로 고침)을 막는다」에서 걸립니다

이동만 하고 `preventDefault` 를 빠뜨린 경우입니다. 채점기에서는 이동이 되어 보이지만, 실제 브라우저에서는 제출의 기본 동작으로 **페이지가 새로 고침**됩니다.

```jsx
import { BrowserRouter, Routes, Route, useNavigate } from "react-router";

function Order() {
  const navigate = useNavigate();
  function handleSubmit() {
    navigate("/done");
  }
  return (
    <form onSubmit={handleSubmit}>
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

---

### 문제 9. 목록 → 상세

*코드 작성 · App 화면 · 10일차*

**문제**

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

**시작 코드**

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

**정답**

```jsx
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router";

function List() {
  return (
    <ul>
      {PRODUCTS.map((p) => (
        <li key={p.id}>
          <Link to={`/products/${p.id}`}>{p.name}</Link>
        </li>
      ))}
    </ul>
  );
}

function Detail() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === Number(id));
  if (!product) return <p>없는 상품</p>;
  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.price.toLocaleString()}원</p>
    </div>
  );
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

**해설**

목록 → 상세는 «주소에 번호를 싣고, 상세가 그 번호로 데이터를 찾는» 짝입니다.
- 목록: `<Link to={`/products/${p.id}`}>` — 템플릿 리터럴로 주소를 만든다
- 경로: `<Route path="/products/:id">` — `:id` 자리가 변수
- 상세: `useParams()` 의 `id` 는 글자 → `Number(id)` 로 비교

**검사 항목** (3개)

1. 목록에서 셋째 「초코 쿠키」를 누르면 주소 /products/3 · h2 「초코 쿠키」
2. /products/5 로 바로 들어가면 h2 「수세미 세트」 · p 「4,500원」
3. 다른 상품들(숨은 데이터) — 링크 3개 · 둘째를 누르면 「유리 물병」 · 「6,500원」

**흔한 오답** — 「/products/5 로 바로 들어가면 h2 「수세미 세트」 · p 「4,500원」」에서 걸립니다

상세에서 `Number` 를 빠뜨린 경우입니다. 링크와 주소는 맞게 바뀌는데 상세 화면만 늘 「없는 상품」입니다(4번과 같은 함정).

```jsx
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router";

function List() {
  return (
    <ul>
      {PRODUCTS.map((p) => (
        <li key={p.id}>
          <Link to={`/products/${p.id}`}>{p.name}</Link>
        </li>
      ))}
    </ul>
  );
}

function Detail() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return <p>없는 상품</p>;
  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.price.toLocaleString()}원</p>
    </div>
  );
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

---

### 문제 10. 헤더에 장바구니 개수

*코드 작성 · App 화면 · 11일차*

**문제**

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

**시작 코드**

```jsx
import { createContext, useContext, useState } from "react";

const CartContext = createContext({ count: 0, add: () => {} });

export default function App() {

}
```

**정답**

```jsx
import { createContext, useContext, useState } from "react";

const CartContext = createContext({ count: 0, add: () => {} });

function Header() {
  const { count } = useContext(CartContext);
  return <header>장바구니 {count}</header>;
}

function ProductItem({ product }) {
  const { add } = useContext(CartContext);
  return (
    <li>
      {product.name} <button onClick={add}>담기</button>
    </li>
  );
}

function ProductList() {
  return (
    <ul>
      {PRODUCTS.map((p) => (
        <ProductItem key={p.id} product={p} />
      ))}
    </ul>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <CartContext.Provider value={{ count, add: () => setCount(count + 1) }}>
      <Header />
      <main>
        <ProductList />
      </main>
    </CartContext.Provider>
  );
}
```

**해설**

여러 곳(헤더 · 상품 줄)이 함께 쓰는 값은 **그 모두를 감싸는 곳**에 제공자를 둡니다. 제공자 바깥의 컴포넌트는 값이 아니라 `createContext` 의 **기본값**을 읽습니다.
값에는 숫자(`count`)와 바꾸는 함수(`add`)를 함께 넣어 내려 줍니다 — 깊은 곳에서도 «알리기»가 됩니다.

**검사 항목** (3개)

1. 처음 헤더 「장바구니 0」 · li 6개
2. 「담기」를 두 번 누르면 헤더 「장바구니 2」
3. 다른 상품들(숨은 데이터) — li 3개 · 셋째를 담으면 「장바구니 1」

**흔한 오답** — 「「담기」를 두 번 누르면 헤더 「장바구니 2」」에서 걸립니다

제공자로 **목록만** 감싼 경우입니다. 헤더는 제공자 바깥이라 기본값(`count: 0`)을 읽어, 아무리 담아도 「장바구니 0」입니다 — 오류도 나지 않습니다.

```jsx
import { createContext, useContext, useState } from "react";

const CartContext = createContext({ count: 0, add: () => {} });

function Header() {
  const { count } = useContext(CartContext);
  return <header>장바구니 {count}</header>;
}

function ProductItem({ product }) {
  const { add } = useContext(CartContext);
  return (
    <li>
      {product.name} <button onClick={add}>담기</button>
    </li>
  );
}

function ProductList() {
  return (
    <ul>
      {PRODUCTS.map((p) => (
        <ProductItem key={p.id} product={p} />
      ))}
    </ul>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <Header />
      <main>
        <CartContext.Provider value={{ count, add: () => setCount(count + 1) }}>
          <ProductList />
        </CartContext.Provider>
      </main>
    </div>
  );
}
```

---

### 문제 11. children 받는 상자

*코드 작성 · 컴포넌트 · 11일차*

**문제**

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

**시작 코드**

```jsx
function Panel({ title, children }) {

}
```

**정답**

```jsx
function Panel({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

**해설**

여는 태그와 닫는 태그 **사이에 넣은 것**은 `children` 이라는 이름의 props 로 들어옵니다. `{children}` 을 그리고 싶은 자리에 두면 됩니다.
`Panel` 은 «무엇을 넣을지 모르는 틀» — 카드 · 상자 · 모달처럼 겉모양만 같고 내용이 바뀌는 곳에 씁니다. 수업의 제공자 컴포넌트(`{children}` 을 제공자로 감쌈)도 같은 모양입니다.

**검사 항목** (2개)

1. `<Panel title="오늘의 특가"><p>머그컵 20% 할인</p></Panel>` → section 안에 h2 · p
2. 내용으로 목록(li 둘)을 넣으면 section 안에 li 2개

**흔한 오답** — 「내용으로 목록(li 둘)을 넣으면 section 안에 li 2개」에서 걸립니다

내용 자리에 `title` 을 한 번 더 그린 경우입니다. 태그 사이에 넣은 것은 `children` 이라는 props 로 들어오는데, 그것을 안 그려서 넣은 내용이 사라집니다.

```jsx
function Panel({ title }) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{title}</p>
    </section>
  );
}
```

---

### 문제 12. 불러오기 상태를 useReducer 로

*코드 작성 · App 화면 · 12일차*

**문제**

`/api/products` 에서 상품을 받는 «로딩 · 성공 · 실패»를 `useReducer` 로 다루시오.
- state 는 `{ loading, error, items }` 하나, action 은 `시작` · `성공` · `실패` 셋
- 받는 동안 `<p>` 「불러오는 중…」, 실패하면 `<p>` 「불러오지 못했습니다」(로딩 글자는 없앰), 성공하면 이름을 `<ul>` 의 `<li>` 로
(채점기는 서버를 500 으로 바꿔서도 돌려 봅니다)

**가짜 서버** — `fetch` 는 인터넷 대신 이 표대로 답합니다. 그 밖의 주소는 404

| 주소 | 답 |
| --- | --- |
| `api/products` | 200 · JSON 배열 6건 · 300ms 뒤 |

**시작 코드**

```jsx
import { useReducer, useEffect } from "react";

const initial = { loading: true, error: null, items: [] };

function reducer(state, action) {

}

export default function App() {

}
```

**정답**

```jsx
import { useReducer, useEffect } from "react";

const initial = { loading: true, error: null, items: [] };

function reducer(state, action) {
  switch (action.type) {
    case "시작":
      return { loading: true, error: null, items: state.items };
    case "성공":
      return { loading: false, error: null, items: action.items };
    case "실패":
      return { loading: false, error: action.error, items: [] };
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initial);
  useEffect(() => {
    async function load() {
      dispatch({ type: "시작" });
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("HTTP " + res.status);
        dispatch({ type: "성공", items: await res.json() });
      } catch (e) {
        dispatch({ type: "실패", error: e.message });
      }
    }
    load();
  }, []);
  return (
    <div>
      {state.loading && <p>불러오는 중…</p>}
      {state.error && <p>불러오지 못했습니다</p>}
      <ul>
        {state.items.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

**해설**

`useReducer` 는 «어떤 일이 일어났나(action)»마다 **state 전체의 모습**을 한 곳(`reducer`)에 적습니다. 로딩 · 성공 · 실패가 각각 어떤 조합인지 한눈에 보입니다.
습관처럼 `...state` 로 펼치면 앞 상태의 값이 몰래 따라와 `loading: true` 와 `error` 가 함께 있는 **어긋난 조합**이 생깁니다. 경우마다 세 값을 다 적는 편이 안전합니다.

**검사 항목** (3개)

1. 처음 「불러오는 중…」
2. 성공하면 li 6개 · p 없음
3. 서버가 500 이면 「불러오지 못했습니다」 하나만(로딩 글자 없음)

**흔한 오답** — 「서버가 500 이면 「불러오지 못했습니다」 하나만(로딩 글자 없음)」에서 걸립니다

「실패」에서 습관처럼 `...state` 로 펼치고 `error` 만 바꾼 경우입니다. 앞의 `loading: true` 가 그대로 따라와 「불러오는 중…」과 「불러오지 못했습니다」가 **함께** 보입니다 — 어긋난 조합입니다.

```jsx
import { useReducer, useEffect } from "react";

const initial = { loading: true, error: null, items: [] };

function reducer(state, action) {
  switch (action.type) {
    case "시작":
      return { loading: true, error: null, items: state.items };
    case "성공":
      return { loading: false, error: null, items: action.items };
    case "실패":
      return { ...state, error: action.error };
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initial);
  useEffect(() => {
    async function load() {
      dispatch({ type: "시작" });
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("HTTP " + res.status);
        dispatch({ type: "성공", items: await res.json() });
      } catch (e) {
        dispatch({ type: "실패", error: e.message });
      }
    }
    load();
  }, []);
  return (
    <div>
      {state.loading && <p>불러오는 중…</p>}
      {state.error && <p>불러오지 못했습니다</p>}
      <ul>
        {state.items.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

### 문제 13. reducer 가 state 를 고쳤다

*오류 고치기 · App 화면 · 12일차*

**문제**

「하나 더」를 눌러도 숫자가 늘지 않습니다. 오류도 없습니다. 누를 때마다 1씩 늘게 고치시오.

**시작 코드**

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

**정답**

```jsx
import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "더하기":
      return { count: state.count + 1 };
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

**해설**

reducer 는 **원래 state 를 고치지 않고 새 값을 돌려주는** 함수여야 합니다. 원래 객체를 고쳐 그대로 돌려주면 React 는 «같은 객체 = 바뀐 것 없음»으로 보고 다시 그리지 않습니다.
고친 뒤 `{ ...state }` 로 새 객체를 만들어도 안 됩니다 — 개발 중에는 reducer 가 두 번 불려(이 연습장에서 잰 결과 0 → 2 → 4) «고치는 reducer» 가 드러납니다. `return { count: state.count + 1 }` 처럼 계산만 해서 돌려줍니다.

**검사 항목** (2개)

1. 두 번 누르면 「2개」
2. 처음 「0개」 · 한 번 누르면 「1개」

**흔한 오답** — 「두 번 누르면 「2개」」에서 걸립니다

새 객체로 돌려주기는 했지만 그 전에 **원래 state 를 고친**(`state.count++`) 경우입니다. 개발 서버의 `StrictMode` 는 reducer 를 일부러 두 번 불러 보는데, 두 번 다 같은 원래 객체를 고치므로 한 번에 2씩 늘어납니다 — 0 → 2 → 4.

```jsx
import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "더하기":
      state.count++;
      return { ...state };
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

---

### 문제 14. default 가 없으면

*결과 예측 · 하나 고르기 · 12일차*

**문제**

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

**정답** — ② 화면이 사라지고 오류 `Cannot read properties of undefined (reading 'count')`

**실제로 돌려 보면**

```text
Cannot read properties of undefined (reading 'count')
빈 화면
```

**해설**

reducer 가 `undefined` 를 돌려주면 그것이 새 state 가 되고, 다시 그릴 때 `state.count` 에서 오류가 나 화면 전체가 사라집니다(이 연습장에서 실제로 찍은 문구).
그래서 `switch` 에는 `default: return state;` 를 꼭 둡니다 — 모르는 action 이면 지금 그대로.

**흔한 오답** — ①

모르는 action 은 그냥 무시될 거라고 본 경우입니다. `switch` 의 어느 `case` 에도 안 맞으면 함수가 끝까지 가서 **`undefined` 를 돌려주고**, 그것이 새 state 가 됩니다.

---

### 문제 15. 주소로 거르기 — useSearchParams

*코드 작성 · App 화면 · 14일차*

**문제**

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

**시작 코드**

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

**정답**

```jsx
import { BrowserRouter, Routes, Route, useSearchParams } from "react-router";

const CATS = ["전체", "문구", "생활", "간식"];

function List() {
  const [searchParams, setSearchParams] = useSearchParams();
  const cat = searchParams.get("cat") ?? "전체";
  const list = cat === "전체" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);
  return (
    <div>
      {CATS.map((c) => (
        <button key={c} onClick={() => setSearchParams(c === "전체" ? {} : { cat: c })}>
          {c}
        </button>
      ))}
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

**해설**

`useSearchParams()` 는 주소의 `?` 뒤를 state 처럼 다룹니다 — `searchParams.get("cat")` 으로 읽고, `setSearchParams({ cat: "문구" })` 로 바꿉니다. 바꾸면 주소가 바뀌고 화면이 다시 그려집니다.
`get` 은 없으면 `null` 이므로 `?? "전체"` 로 기본값을 줍니다. 고른 것을 주소에 두면 **공유 · 새로 고침 · 뒤로 가기**에도 그대로 남습니다.

**검사 항목** (3개)

1. /?cat=간식 으로 열면 「초코 쿠키」 · 「보리 과자」
2. / 에서 6개 → 「문구」를 누르면 주소 /?cat=문구 · 「젤리 펜」 · 「스프링 노트」
3. 다른 상품들(숨은 데이터)에서 /?cat=생활 → 「유리 물병」

**흔한 오답** — 「/ 에서 6개 → 「문구」를 누르면 주소 /?cat=문구 · 「젤리 펜」 · 「스프링 노트」」에서 걸립니다

익숙한 `useState` 로 거른 경우입니다. 화면은 잘 걸러지지만 **주소가 바뀌지 않아서**, 주소를 보내도 새로 고침해도 언제나 「전체」로 열립니다.

```jsx
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

const CATS = ["전체", "문구", "생활", "간식"];

function List() {
  const [cat, setCat] = useState("전체");
  const list = cat === "전체" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);
  return (
    <div>
      {CATS.map((c) => (
        <button key={c} onClick={() => setCat(c)}>
          {c}
        </button>
      ))}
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

---

### 문제 16. 없으면 기본값 — ??

*빈칸 채우기 · App 화면 · 14일차*

**문제**

주소에 `?sort=` 가 없으면 `낮은가격` 을 쓰시오. 빈칸(`___`)을 채우시오.

**라우터** — `BrowserRouter` 는 수업처럼 그대로 쓰십시오. 채점기가 주소를 대신 정합니다

**시작 코드**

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

**정답**

```jsx
import { BrowserRouter, Routes, Route, useSearchParams } from "react-router";

function List() {
  const [searchParams] = useSearchParams();
  const sort = searchParams.get("sort") ?? "낮은가격";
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

**해설**

`A ?? B` 는 «A 가 **없으면**(`null` · `undefined`) B». `searchParams.get` 은 값이 없으면 `null` 이라 기본값을 주기에 딱 맞습니다.
`||` 도 여기서는 같은 결과입니다(「이렇게 써도 정답」). 다만 `||` 는 `0` · 빈 글자도 «없다»로 보므로, 0 이 뜻이 있는 값이면 `??` 를 씁니다.

**검사 항목** (2개)

1. / → 「정렬: 낮은가격」
2. /?sort=높은가격 → 「정렬: 높은가격」

**흔한 오답** — 「/ → 「정렬: 낮은가격」」에서 걸립니다

`&&` 를 쓴 경우입니다. `&&` 는 «앞이 있으면 뒤»라서 반대로 동작합니다 — 없으면 `null`(「정렬: 」 뒤가 빔), 있으면 늘 `낮은가격`.

```jsx
import { BrowserRouter, Routes, Route, useSearchParams } from "react-router";

function List() {
  const [searchParams] = useSearchParams();
  const sort = searchParams.get("sort") && "낮은가격";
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

---

## 고급

### 문제 17. 장바구니 reducer — 담기 · 빼기 · 수량

*코드 작성 · App 화면 · 12일차*

**문제**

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

**시작 코드**

```jsx
import { useReducer } from "react";

function cartReducer(cart, action) {

}

export default function App() {

}
```

**정답**

```jsx
import { useReducer } from "react";

function cartReducer(cart, action) {
  switch (action.type) {
    case "담기": {
      const found = cart.find((x) => x.id === action.product.id);
      if (found) return cart.map((x) => (x.id === action.product.id ? { ...x, qty: x.qty + 1 } : x));
      return [...cart, { id: action.product.id, name: action.product.name, qty: 1 }];
    }
    case "빼기":
      return cart
        .map((x) => (x.id === action.id ? { ...x, qty: x.qty - 1 } : x))
        .filter((x) => x.qty > 0);
    default:
      return cart;
  }
}

export default function App() {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return (
    <div>
      <ul className="shop">
        {PRODUCTS.map((p) => (
          <li key={p.id}>
            {p.name} <button onClick={() => dispatch({ type: "담기", product: p })}>담기</button>
          </li>
        ))}
      </ul>
      <ul className="cart">
        {cart.map((x) => (
          <li key={x.id}>
            <span>{x.name} × {x.qty}</span> <button onClick={() => dispatch({ type: "빼기", id: x.id })}>빼기</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

**해설**

장바구니의 규칙(담기 · 빼기 · 수량)을 `cartReducer` 한 곳에 모았습니다. 화면은 `dispatch({ type: "담기", product })` 로 action 만 알립니다.
- 담기: 이미 있으면 `map` 으로 그 줄의 수량만 +1, 없으면 새 줄
- 빼기: 수량 −1 뒤 `filter` 로 0 인 줄을 없앰
- 원래 배열 · 객체를 고치지 않고 늘 **새 배열 · 새 객체**를 돌려줍니다(13번)

**검사 항목** (5개)

1. 처음 장바구니는 비었고 상품 6개
2. 첫 상품을 두 번 담으면 한 줄 「젤리 펜 × 2」
3. 첫째 · 셋째를 담으면 두 줄 「젤리 펜 × 1」 · 「초코 쿠키 × 1」
4. 두 번 담고 빼기 → 「젤리 펜 × 1」 · 한 번 더 빼기 → 줄이 없어짐
5. 다른 상품들(숨은 데이터) — 셋째를 담으면 「감귤 젤리 × 1」

**흔한 오답** — 「첫 상품을 두 번 담으면 한 줄 「젤리 펜 × 2」」에서 걸립니다

담을 때마다 **새 줄을 붙이기만** 한 경우입니다. 같은 상품을 두 번 담으면 「젤리 펜 × 1」이 두 줄 생깁니다 — 「이미 있으면 수량만 늘린다」가 빠졌습니다.

```jsx
import { useReducer } from "react";

function cartReducer(cart, action) {
  switch (action.type) {
    case "담기":
      return [...cart, { id: action.product.id, name: action.product.name, qty: 1 }];
    case "빼기":
      return cart.filter((x) => x.id !== action.id);
    default:
      return cart;
  }
}

export default function App() {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return (
    <div>
      <ul className="shop">
        {PRODUCTS.map((p) => (
          <li key={p.id}>
            {p.name} <button onClick={() => dispatch({ type: "담기", product: p })}>담기</button>
          </li>
        ))}
      </ul>
      <ul className="cart">
        {cart.map((x, i) => (
          <li key={i}>
            <span>{x.name} × {x.qty}</span> <button onClick={() => dispatch({ type: "빼기", id: x.id })}>빼기</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

### 문제 18. 하나만 바꾸면 나머지가 지워진다

*오류 고치기 · App 화면 · 14일차*

**문제**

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

**시작 코드**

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

**정답**

```jsx
import { BrowserRouter, Routes, Route, useSearchParams } from "react-router";

function List() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const sort = searchParams.get("sort") ?? "낮은가격";
  const list = PRODUCTS.filter((p) => p.name.includes(q)).sort((a, b) => (sort === "낮은가격" ? a.price - b.price : b.price - a.price));
  function changeSort(value) {
    const next = {};
    if (q) next.q = q;
    next.sort = value;
    setSearchParams(next);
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

**해설**

`setSearchParams(객체)` 는 주소의 `?` 뒤를 **통째로 바꿉니다** — 하나만 고치는 게 아닙니다. 그래서 남길 값을 함께 넣어 줍니다(수업의 방식처럼 «있는 것만» 담은 객체를 만들어 넘김).
값이 없는 것을 그대로 넣으면(`{ q: null }`) 주소에 `q=null` 이라는 글자가 붙습니다 — `if (q)` 로 있을 때만 넣습니다. 지금 주소를 복사해(`new URLSearchParams(searchParams)`) 하나만 `set` 해도 됩니다(「이렇게 써도 정답」).

**검사 항목** (3개)

1. /?q=펜 에서 「높은가격」 → 주소에 q=펜 · sort=높은가격 둘 다 · 「검색어: 펜」
2. / 에서 「높은가격」 → 주소가 정확히 /?sort=높은가격(q 없음)
3. /?q=펜&sort=높은가격 에서 「낮은가격」 → q=펜 · sort=낮은가격

**흔한 오답** — 「/?q=펜 에서 「높은가격」 → 주소에 q=펜 · sort=높은가격 둘 다 · 「검색어: 펜」」에서 걸립니다

`q` 를 넣는 데 신경 쓰다 정작 바꾸려던 `sort` 를 빠뜨린 경우입니다. `setSearchParams` 에 준 객체가 **주소 전체**가 되므로, 객체에 없는 값은 사라집니다.

```jsx
import { BrowserRouter, Routes, Route, useSearchParams } from "react-router";

function List() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const sort = searchParams.get("sort") ?? "낮은가격";
  const list = PRODUCTS.filter((p) => p.name.includes(q)).sort((a, b) => (sort === "낮은가격" ? a.price - b.price : b.price - a.price));
  function changeSort(value) {
    setSearchParams({ q });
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

---

### 문제 19. memo — 안 바뀐 줄은 다시 안 그린다

*코드 작성 · App 화면 · 15일차*

**문제**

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

**시작 코드**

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

**정답**

```jsx
import { useState, memo } from "react";

const ProductRow = memo(function ProductRow({ product, onPick }) {
  window.__rows = (window.__rows || 0) + 1;
  return (
    <li>
      {product.name} <button onClick={() => onPick(product.name)}>고르기</button>
    </li>
  );
});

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
          <ProductRow key={p.id} product={p} onPick={setPicked} />
        ))}
      </ul>
    </div>
  );
}
```

**해설**

`memo(컴포넌트)` 는 «props 가 지난번과 같으면 다시 그리지 않는다»입니다. 같은지는 props 하나하나를 `===` 로 봅니다.
- `product` — 같은 객체라 같음
- `onPick` — `setPicked`(state 를 바꾸는 함수)는 **늘 같은 함수**라 같음. 그런데 `(name) => setPicked(name)` 은 그릴 때마다 새로 만든 함수라 `===` 가 거짓 → 매번 다시 그림
(수업에서 이름만 본 `useCallback` 이 «함수를 같은 값으로 붙들어 두는» 도구입니다.) 순서는 15일차대로 — **재고 → 고치고 → 다시 재기**.

**검사 항목** (3개)

1. li 6개 · 둘째 「고르기」 → 「고른 상품: 머그컵」
2. 검색칸에 「젤」 · 「젤리」 · 「젤리 」 — 남은 줄은 다시 그리지 않는다(그린 횟수 늘지 않음)
3. 다른 상품들(숨은 데이터) — li 3개

**흔한 오답** — 「검색칸에 「젤」 · 「젤리」 · 「젤리 」 — 남은 줄은 다시 그리지 않는다(그린 횟수 늘지 않음)」에서 걸립니다

`memo` 는 씌웠는데 `onPick={(name) => setPicked(name)}` 을 그대로 둔 경우입니다. 화살표 함수는 **그릴 때마다 새로 만들어지는 다른 값**이라, `memo` 가 «props 가 바뀌었다»고 보고 매번 다시 그립니다.

```jsx
import { useState, memo } from "react";

const ProductRow = memo(function ProductRow({ product, onPick }) {
  window.__rows = (window.__rows || 0) + 1;
  return (
    <li>
      {product.name} <button onClick={() => onPick(product.name)}>고르기</button>
    </li>
  );
});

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

---

### 문제 20. 작은 상점

*종합 구현 · App 화면 · 14일차*

**문제**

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

**시작 코드**

```jsx
import { createContext, useContext, useReducer } from "react";
import { BrowserRouter, Routes, Route, Link, useParams, useSearchParams } from "react-router";

const CartContext = createContext({ cart: [], dispatch: () => {} });

export default function App() {

}
```

**정답**

```jsx
import { createContext, useContext, useReducer } from "react";
import { BrowserRouter, Routes, Route, Link, useParams, useSearchParams } from "react-router";

const CartContext = createContext({ cart: [], dispatch: () => {} });
const CATS = ["전체", "문구", "생활", "간식"];

function cartReducer(cart, action) {
  switch (action.type) {
    case "담기": {
      const found = cart.find((x) => x.id === action.product.id);
      if (found) return cart.map((x) => (x.id === action.product.id ? { ...x, qty: x.qty + 1 } : x));
      return [...cart, { id: action.product.id, name: action.product.name, qty: 1 }];
    }
    default:
      return cart;
  }
}

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return <CartContext.Provider value={{ cart, dispatch }}>{children}</CartContext.Provider>;
}

function Header() {
  const { cart } = useContext(CartContext);
  let n = 0;
  for (const x of cart) n += x.qty;
  return (
    <header>
      <Link to="/">상점</Link> <Link to="/cart">장바구니 {n}</Link>
    </header>
  );
}

function Home() {
  const { dispatch } = useContext(CartContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const cat = searchParams.get("cat") ?? "전체";
  const list = cat === "전체" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);
  return (
    <div>
      {CATS.map((c) => (
        <button key={c} onClick={() => setSearchParams(c === "전체" ? {} : { cat: c })}>
          {c}
        </button>
      ))}
      <ul className="shop">
        {list.map((p) => (
          <li key={p.id}>
            <Link to={`/products/${p.id}`}>{p.name}</Link>{" "}
            <button onClick={() => dispatch({ type: "담기", product: p })}>담기</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Detail() {
  const { dispatch } = useContext(CartContext);
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === Number(id));
  if (!product) return <p>없는 상품</p>;
  return (
    <div>
      <h2>{product.name}</h2>
      <button onClick={() => dispatch({ type: "담기", product })}>담기</button>
    </div>
  );
}

function CartPage() {
  const { cart } = useContext(CartContext);
  return (
    <div>
      <h1>장바구니</h1>
      <ul className="cart">
        {cart.map((x) => (
          <li key={x.id}>
            {x.name} × {x.qty}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<Detail />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}
```

**해설**

10~14일차를 한 화면에 모았습니다.
- **라우팅** — 화면 셋을 `<Routes>` 로, 이동은 `<Link>`, 상세는 `useParams` + `Number`
- **주소 상태** — 분류는 `useSearchParams` 로 주소에(`?? "전체"`)
- **Context + useReducer** — 장바구니 규칙은 reducer 에, 값은 제공자로 내려 보냄
🔴 제공자는 **헤더와 `<Routes>` 를 함께 감싸는 자리**에 둡니다. 한 화면 안에만 두면 다른 화면 · 헤더가 기본값을 읽고, 화면을 옮기는 순간 담은 것도 사라집니다.

**검사 항목** (6개)

1. / — 상품 6개 · 헤더 「장바구니 0」
2. /?cat=간식 — 「초코 쿠키」 · 「보리 과자」
3. / 에서 첫째 · 셋째를 담으면 헤더 「장바구니 2」
4. 담은 뒤 헤더의 「장바구니」로 가면 주소 /cart · 「젤리 펜 × 1」 · 「초코 쿠키 × 1」
5. /products/3 에서 담기 두 번 → h2 「초코 쿠키」 · 헤더 「장바구니 2」
6. 다른 상품들(숨은 데이터) — 상품 3개 · 둘째를 담고 /cart 로 가면 「유리 물병 × 1」

**흔한 오답** — 「/ 에서 첫째 · 셋째를 담으면 헤더 「장바구니 2」」에서 걸립니다

제공자를 **목록 화면(`/`) 하나에만** 둔 경우입니다. 그 화면에서 담기는 되지만, 헤더와 다른 화면은 제공자 바깥이라 기본값(빈 장바구니)을 읽어 개수가 늘 0 입니다 — 오류는 나지 않습니다.

```jsx
import { createContext, useContext, useReducer } from "react";
import { BrowserRouter, Routes, Route, Link, useParams, useSearchParams } from "react-router";

const CartContext = createContext({ cart: [], dispatch: () => {} });
const CATS = ["전체", "문구", "생활", "간식"];

function cartReducer(cart, action) {
  switch (action.type) {
    case "담기": {
      const found = cart.find((x) => x.id === action.product.id);
      if (found) return cart.map((x) => (x.id === action.product.id ? { ...x, qty: x.qty + 1 } : x));
      return [...cart, { id: action.product.id, name: action.product.name, qty: 1 }];
    }
    default:
      return cart;
  }
}

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return <CartContext.Provider value={{ cart, dispatch }}>{children}</CartContext.Provider>;
}

function Header() {
  const { cart } = useContext(CartContext);
  let n = 0;
  for (const x of cart) n += x.qty;
  return (
    <header>
      <Link to="/">상점</Link> <Link to="/cart">장바구니 {n}</Link>
    </header>
  );
}

function Home() {
  const { dispatch } = useContext(CartContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const cat = searchParams.get("cat") ?? "전체";
  const list = cat === "전체" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);
  return (
    <div>
      {CATS.map((c) => (
        <button key={c} onClick={() => setSearchParams(c === "전체" ? {} : { cat: c })}>
          {c}
        </button>
      ))}
      <ul className="shop">
        {list.map((p) => (
          <li key={p.id}>
            <Link to={`/products/${p.id}`}>{p.name}</Link>{" "}
            <button onClick={() => dispatch({ type: "담기", product: p })}>담기</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Detail() {
  const { dispatch } = useContext(CartContext);
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === Number(id));
  if (!product) return <p>없는 상품</p>;
  return (
    <div>
      <h2>{product.name}</h2>
      <button onClick={() => dispatch({ type: "담기", product })}>담기</button>
    </div>
  );
}

function CartPage() {
  const { cart } = useContext(CartContext);
  return (
    <div>
      <h1>장바구니</h1>
      <ul className="cart">
        {cart.map((x) => (
          <li key={x.id}>
            {x.name} × {x.qty}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<CartProvider><Home /></CartProvider>} />
        <Route path="/products/:id" element={<Detail />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </BrowserRouter>
  );
}
```

---
