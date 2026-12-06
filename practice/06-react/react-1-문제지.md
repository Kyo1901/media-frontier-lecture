# React 연습 문제지 ① — JSX · props · state · 리스트

> 총 **20문제** — 초급 7 · 중급 9 · 고급 4 · 번호가 커질수록 어려워집니다
> 유형: 결과 예측 3 · 빈칸 채우기 2 · 오류 고치기 6 · 코드 작성 8 · 종합 구현 1
> 공개 범위: React **1~4일차**에 배운 것만 씁니다(각 문제에 「N일차」).
> 소재는 **동네 서점의 도서 목록**(`BOOKS`)입니다 — 수업의 뉴스 기사와 다른 소재로, 같은 개념을 새로 짜서 묻습니다.
> 풀이 페이지(**React 연습장 ①**)에서 바로 돌려 보고 채점할 수 있습니다. 정답과 해설은 `react-1-답안지.md` 에 있습니다.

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

- **초급** (1~7번, 7문제): JSX 규칙(하나로 감싸기 · className · 닫는 태그) · 중괄호 · 컴포넌트 이름 · props · onClick
- **중급** (8~16번, 9문제): state · 자식이 부모에게 알리기 · 켜고 끄기 · map 과 key · && 와 0 · 비었을 때 · filter
- **고급** (17~20번, 4문제): 고른 단추 표시 · 배열 state 에 담기 · 바꾼 직후 읽으면 옛 값 · 종합

## 초급 (7문제)

### 문제 1. 둘을 하나로 감싸기

*오류 고치기 · App 화면 · 1일차*

오늘의 책을 소개하는 화면입니다. 그런데 실행하면 화면 대신 오류가 납니다.
제목 `<h1>` 과 소개 `<p>` 가 **둘 다** 보이게 고치시오.

**작성할 것 — App 화면**

```jsx
export default function App() {
  return (
    <h1>오늘의 책</h1>
    <p>바다가 보이는 서점 — 윤하진</p>
  );
}
```

### 문제 2. className 과 닫는 태그

*오류 고치기 · App 화면 · 1일차*

책 표지 상자입니다. HTML 에서 옮겨 온 코드라 JSX 규칙 두 가지를 어겼습니다.
화면이 그려지고, **개발 서버가 경고도 내지 않게** 고치시오(채점기는 개발 경고도 봅니다).

**작성할 것 — App 화면**

```jsx
export default function App() {
  return (
    <div class="cover">
      <img src="cover.png" alt="표지">
      <p>별을 세는 과학</p>
    </div>
  );
}
```

### 문제 3. 중괄호로 값 넣기

*빈칸 채우기 · App 화면 · 1일차*

주어진 `book` 의 제목과 가격을 그리시오. 가격은 쉼표를 넣어 `18,000원` 처럼 보이게 합니다. 빈칸(`___`)을 채우시오.
(채점기는 `book` 을 다른 책으로 바꿔서도 그려 봅니다 — 글자를 그대로 적으면 걸립니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const book = { title: "별을 세는 과학", author: "김도현", price: 18000 };
```

**작성할 것 — App 화면**

```jsx
export default function App() {
  return (
    <div>
      <h2>{book.___}</h2>
      <p>{book.price.___()}원</p>
    </div>
  );
}
```

### 문제 4. 소문자 컴포넌트는 조용히 사라진다

*오류 고치기 · App 화면 · 1일차*

책 제목을 그리는 컴포넌트를 만들어 `App` 에서 썼는데, 제목 `<h2>` 가 화면에 나오지 않습니다. 오류도 나지 않습니다.
제목 「겨울 기차」가 보이게 고치시오.

**작성할 것 — App 화면**

```jsx
function bookTitle() {
  return <h2>겨울 기차</h2>;
}

export default function App() {
  return (
    <div>
      <bookTitle />
      <p>이채린 지음</p>
    </div>
  );
}
```

### 문제 5. props 받기 — 구조 분해

*코드 작성 · 컴포넌트 · 2일차*

책 한 권을 그리는 컴포넌트 `BookCard` 를 만드시오.
- props 로 `title`(제목)과 `author`(지은이)를 받습니다 — **구조 분해**로 받으십시오
- `<li>` 안에 `<h3>` 제목과 `<p>` 지은이를 그립니다
```jsx
<BookCard title="겨울 기차" author="이채린" />
```
가 아래처럼 그려져야 합니다.
```html
<li><h3>겨울 기차</h3><p>이채린</p></li>
```
(채점기가 `BookCard` 를 여러 props 로 직접 불러 봅니다 — `App` 은 만들지 않아도 됩니다)

**작성할 것 — 컴포넌트**

```jsx
function BookCard() {

}
```

### 문제 6. 따옴표는 글자 · 중괄호는 값

*결과 예측 · 하나 고르기 · 2일차*

다음 화면의 두 줄은 각각 무엇으로 보입니까?
```jsx
function Price({ value }) {
  return <p>{value.toLocaleString()}원</p>;
}

export default function App() {
  return (
    <div>
      <Price value="18000" />
      <Price value={18000} />
    </div>
  );
}
```

① `18,000원` · `18,000원`  
② `18000원` · `18,000원`  
③ `18,000원` · `18000원`  
④ 둘 다 오류가 난다

### 문제 7. onClick 에는 함수를

*오류 고치기 · App 화면 · 3일차*

단추를 누를 때마다 「N권」이 하나씩 늘어야 합니다. 그런데 실행하면 화면이 하얗게 비고 오류가 납니다. 고치시오.

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  function addOne() {
    setCount(count + 1);
  }
  return (
    <div>
      <p>{count}권</p>
      <button onClick={addOne()}>한 권 더</button>
    </div>
  );
}
```

## 중급 (9문제)

### 문제 8. 수량 고르기 — 0 아래 · 재고 위로 못 감

*코드 작성 · App 화면 · 3일차*

주어진 `book` 을 몇 권 살지 고르는 화면을 만드시오.
- 차례로 `<h2>` 제목, `-` 단추, `+` 단추, `<p>` 「N권」 (처음 「0권」)
- `-` 는 0 아래로, `+` 는 `book.stock`(재고) 위로 가지 않습니다
(채점기는 재고가 다른 책으로 바꿔서도 눌러 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const book = { title: "별을 세는 과학", stock: 2 };
```

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {

}
```

### 문제 9. 두 번 불러도 한 번

*결과 예측 · 하나 고르기 · 3일차*

「두 권 담기」 단추를 **한 번** 누르면 `<p>` 에 보이는 숫자는?
```jsx
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  function addTwo() {
    setCount(count + 1);
    setCount(count + 1);
  }
  return (
    <div>
      <p>{count}</p>
      <button onClick={addTwo}>두 권 담기</button>
    </div>
  );
}
```

① `0`  
② `1`  
③ `2`  
④ 오류가 난다

### 문제 10. 자식이 부모에게 알리기

*코드 작성 · App 화면 · 3일차*

좋아요 단추 컴포넌트 `LikeButton` 을 두 번 쓰고, 두 단추를 누른 횟수의 **합계**를 `App` 이 보여 주게 하시오.
- `LikeButton` 은 props `label`(단추 글자)과 `onLike`(누르면 부를 함수)를 받아 `<button>` 하나를 그립니다
- `App` 은 「표지가 좋아요」 · 「내용이 좋아요」 두 단추와 `<p>` 「좋아요 N」 을 그립니다(처음 「좋아요 0」)

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

function LikeButton({ label, onLike }) {

}

export default function App() {

}
```

### 문제 11. 「찜」 켜고 끄기

*코드 작성 · App 화면 · 3일차*

누를 때마다 켜졌다 꺼졌다 하는 찜 단추를 만드시오.
- 꺼져 있을 때 `☆ 찜` · 켜져 있을 때 `★ 찜함` (처음은 꺼짐)
- 단추(`<button>`) 하나만 그립니다

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {

}
```

### 문제 12. 목록 그리기 — map 과 key

*코드 작성 · App 화면 · 4일차*

주어진 `BOOKS` 의 책마다 `<li>` 하나를 `<ul>` 안에 그리시오. 글자는 `제목 · 지은이` 입니다.
```text
바다가 보이는 서점 · 윤하진
오늘도 걷습니다 · 박서윤
…
```
- 개발 서버가 경고를 내지 않게 그리십시오(채점기는 개발 경고도 봅니다)
- (채점기는 `BOOKS` 를 다른 책들로 바꿔서도 그려 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const BOOKS = [
  { id: 1, title: "바다가 보이는 서점", author: "윤하진", genre: "소설", price: 15000, stock: 4 },
  { id: 2, title: "오늘도 걷습니다", author: "박서윤", genre: "에세이", price: 13500, stock: 0 },
  { id: 3, title: "별을 세는 과학", author: "김도현", genre: "과학", price: 18000, stock: 2 },
  { id: 4, title: "겨울 기차", author: "이채린", genre: "소설", price: 16500, stock: 7 },
  { id: 5, title: "작은 부엌 일기", author: "정민호", genre: "에세이", price: 12000, stock: 3 },
];
```

**작성할 것 — App 화면**

```jsx
export default function App() {
  return <ul></ul>;
}
```

### 문제 13. 중괄호를 쓰면 return 이 필요하다

*오류 고치기 · App 화면 · 4일차*

책 제목 목록을 그리려 했는데 `<ul>` 이 텅 비어 나옵니다. 오류도 없습니다.
제목 5개가 보이고, **개발 경고도 나지 않게** 고치시오.

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const BOOKS = [
  { id: 1, title: "바다가 보이는 서점", author: "윤하진", genre: "소설", price: 15000, stock: 4 },
  { id: 2, title: "오늘도 걷습니다", author: "박서윤", genre: "에세이", price: 13500, stock: 0 },
  { id: 3, title: "별을 세는 과학", author: "김도현", genre: "과학", price: 18000, stock: 2 },
  { id: 4, title: "겨울 기차", author: "이채린", genre: "소설", price: 16500, stock: 7 },
  { id: 5, title: "작은 부엌 일기", author: "정민호", genre: "에세이", price: 12000, stock: 3 },
];
```

**작성할 것 — App 화면**

```jsx
export default function App() {
  return (
    <ul>
      {BOOKS.map((book) => {
        <li key={book.id}>{book.title}</li>;
      })}
    </ul>
  );
}
```

### 문제 14. && 가 0 을 찍는다

*오류 고치기 · App 화면 · 4일차*

장바구니가 비어 있으면 「담기」 단추만 보여야 하는데, 단추 옆에 **`0`** 이 찍혀 나옵니다.
- 비어 있을 때: 단추만
- 담으면: `<p>` 「N권 담음」
이 되게 고치시오.

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);
  return (
    <div>
      <button onClick={() => setCart([...cart, "겨울 기차"])}>담기</button>
      {cart.length && <p>{cart.length}권 담음</p>}
    </div>
  );
}
```

### 문제 15. 비었을 때 그리기

*코드 작성 · App 화면 · 4일차*

장르를 골라 그 장르의 책만 보여 주는 화면을 만드시오.
- 장르 단추 셋 `소설` · `에세이` · `과학` (처음 고른 장르는 `소설`)
- 고른 장르의 책 제목을 `<ul>` 의 `<li>` 로 그립니다
- 그 장르의 책이 없으면 목록 대신 `<p>` 「이 장르의 책이 없습니다」
(채점기는 `BOOKS` 를 다른 책들로 바꿔서도 눌러 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const BOOKS = [
  { id: 1, title: "바다가 보이는 서점", author: "윤하진", genre: "소설", price: 15000, stock: 4 },
  { id: 2, title: "오늘도 걷습니다", author: "박서윤", genre: "에세이", price: 13500, stock: 0 },
  { id: 3, title: "별을 세는 과학", author: "김도현", genre: "과학", price: 18000, stock: 2 },
  { id: 4, title: "겨울 기차", author: "이채린", genre: "소설", price: 16500, stock: 7 },
  { id: 5, title: "작은 부엌 일기", author: "정민호", genre: "에세이", price: 12000, stock: 3 },
];
```

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {

}
```

### 문제 16. 재고 있는 책만

*빈칸 채우기 · App 화면 · 4일차*

재고(`stock`)가 **1권 이상**인 책만 `제목 · N권` 으로 그리시오. 빈칸(`___`)을 채우시오.
(채점기는 `BOOKS` 를 다른 책들로 바꿔서도 그려 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const BOOKS = [
  { id: 1, title: "바다가 보이는 서점", author: "윤하진", genre: "소설", price: 15000, stock: 4 },
  { id: 2, title: "오늘도 걷습니다", author: "박서윤", genre: "에세이", price: 13500, stock: 0 },
  { id: 3, title: "별을 세는 과학", author: "김도현", genre: "과학", price: 18000, stock: 2 },
  { id: 4, title: "겨울 기차", author: "이채린", genre: "소설", price: 16500, stock: 7 },
  { id: 5, title: "작은 부엌 일기", author: "정민호", genre: "에세이", price: 12000, stock: 3 },
];
```

**작성할 것 — App 화면**

```jsx
export default function App() {
  const visible = BOOKS.filter((book) => book.stock ___ 0);
  return (
    <ul>
      {visible.___((book) => (
        <li key={book.id}>{book.title} · {book.stock}권</li>
      ))}
    </ul>
  );
}
```

## 고급 (4문제)

### 문제 17. 고른 단추 표시

*코드 작성 · App 화면 · 4일차*

장르 단추로 책을 거르고, **지금 고른 단추**에만 `className="on"` 을 붙이시오.
- 단추 넷: `전체` · `소설` · `에세이` · `과학` (처음은 `전체`)
- `전체` 면 모든 책, 아니면 그 장르의 책 제목을 `<ul>` 의 `<li>` 로
(채점기는 `BOOKS` 를 다른 책들로 바꿔서도 눌러 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const BOOKS = [
  { id: 1, title: "바다가 보이는 서점", author: "윤하진", genre: "소설", price: 15000, stock: 4 },
  { id: 2, title: "오늘도 걷습니다", author: "박서윤", genre: "에세이", price: 13500, stock: 0 },
  { id: 3, title: "별을 세는 과학", author: "김도현", genre: "과학", price: 18000, stock: 2 },
  { id: 4, title: "겨울 기차", author: "이채린", genre: "소설", price: 16500, stock: 7 },
  { id: 5, title: "작은 부엌 일기", author: "정민호", genre: "에세이", price: 12000, stock: 3 },
];
```

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

const GENRES = ["전체", "소설", "에세이", "과학"];

export default function App() {

}
```

### 문제 18. 장바구니에 담기 · 합계

*코드 작성 · App 화면 · 4일차*

책마다 「담기」 단추를 두고, 담은 책 가격의 **합계**를 보여 주시오.
- `<ul>` 의 `<li>` 마다 제목과 `<button>` 「담기」
- 아래에 `<p>` 「합계 N원」 — 쉼표를 넣어 `33,000원` 처럼(처음 「합계 0원」)
- 같은 책을 두 번 담으면 두 번 셉니다
(채점기는 `BOOKS` 를 다른 책들로 바꿔서도 눌러 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const BOOKS = [
  { id: 1, title: "바다가 보이는 서점", author: "윤하진", genre: "소설", price: 15000, stock: 4 },
  { id: 2, title: "오늘도 걷습니다", author: "박서윤", genre: "에세이", price: 13500, stock: 0 },
  { id: 3, title: "별을 세는 과학", author: "김도현", genre: "과학", price: 18000, stock: 2 },
  { id: 4, title: "겨울 기차", author: "이채린", genre: "소설", price: 16500, stock: 7 },
  { id: 5, title: "작은 부엌 일기", author: "정민호", genre: "에세이", price: 12000, stock: 3 },
];
```

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);

}
```

### 문제 19. 바꾼 직후 읽으면 옛 값

*결과 예측 · 하나 고르기 · 3일차*

단추를 **처음 한 번** 누르면 콘솔에 찍히는 값은?
```jsx
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  function add() {
    setCount(count + 1);
    console.log(count);
  }
  return <button onClick={add}>담기</button>;
}
```

① `0`  
② `1`  
③ `undefined`  
④ 아무것도 안 찍힌다

### 문제 20. 작은 서점 첫 화면

*종합 구현 · App 화면 · 4일차*

작은 서점의 첫 화면을 만드시오.
- `Header` 컴포넌트가 props `shop` 을 받아 `<h1>` 로 그립니다 — `App` 에서 `shop="책방 오늘"`
- `<ul>` 에 책마다 `<li>`: `제목 · 가격원` 과 `<button>` 「담기」 — 책 한 줄은 컴포넌트로 나누고, 담기는 **부모에게 알려** 처리합니다
- **재고 0 인 책의 「담기」 단추는 눌리지 않게**(`disabled`)
- 아래 `<p>`: 아직 안 담았으면 「아직 담은 책이 없습니다」, 담았으면 「장바구니 N권」
(채점기는 `BOOKS` 를 다른 책들로 바꿔서도 눌러 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const BOOKS = [
  { id: 1, title: "바다가 보이는 서점", author: "윤하진", genre: "소설", price: 15000, stock: 4 },
  { id: 2, title: "오늘도 걷습니다", author: "박서윤", genre: "에세이", price: 13500, stock: 0 },
  { id: 3, title: "별을 세는 과학", author: "김도현", genre: "과학", price: 18000, stock: 2 },
  { id: 4, title: "겨울 기차", author: "이채린", genre: "소설", price: 16500, stock: 7 },
  { id: 5, title: "작은 부엌 일기", author: "정민호", genre: "에세이", price: 12000, stock: 3 },
];
```

**작성할 것 — App 화면**

```jsx
import { useState } from "react";

function Header({ shop }) {

}

export default function App() {

}
```
