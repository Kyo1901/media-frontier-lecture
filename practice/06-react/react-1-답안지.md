# React 연습 답안지 ① (해설 포함)

> 총 **20문제** — 초급 7 · 중급 9 · 고급 4 · 번호가 커질수록 어려워집니다
> 유형: 결과 예측 3 · 빈칸 채우기 2 · 오류 고치기 6 · 코드 작성 8 · 종합 구현 1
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

### 문제 1. 둘을 하나로 감싸기

*오류 고치기 · App 화면 · 1일차*

**문제**

오늘의 책을 소개하는 화면입니다. 그런데 실행하면 화면 대신 오류가 납니다.
제목 `<h1>` 과 소개 `<p>` 가 **둘 다** 보이게 고치시오.

**시작 코드**

```jsx
export default function App() {
  return (
    <h1>오늘의 책</h1>
    <p>바다가 보이는 서점 — 윤하진</p>
  );
}
```

**정답**

```jsx
export default function App() {
  return (
    <div>
      <h1>오늘의 책</h1>
      <p>바다가 보이는 서점 — 윤하진</p>
    </div>
  );
}
```

**해설**

컴포넌트는 **요소 하나**를 돌려줘야 합니다. 형제 둘을 나란히 돌려주면 이 연습장에서는 `Adjacent JSX elements must be wrapped in an enclosing tag` 오류가 납니다.
바깥을 `<div>` 로 감싸거나, 화면에 상자를 하나 더 만들기 싫으면 빈 태그 `<>…</>` 로 감쌉니다 — 둘 다 정답입니다.

**검사 항목** (2개)

1. 제목 h1 「오늘의 책」이 보인다
2. 소개 p 「바다가 보이는 서점 — 윤하진」도 보인다

**흔한 오답** — 「소개 p 「바다가 보이는 서점 — 윤하진」도 보인다」에서 걸립니다

오류만 없애려고 `<p>` 를 지운 경우입니다. 오류는 사라지지만 소개 글도 함께 사라집니다 — 「하나로 감싸라」는 말이지 「하나만 남겨라」가 아닙니다.

```jsx
export default function App() {
  return (
    <h1>오늘의 책</h1>
  );
}
```

---

### 문제 2. className 과 닫는 태그

*오류 고치기 · App 화면 · 1일차*

**문제**

책 표지 상자입니다. HTML 에서 옮겨 온 코드라 JSX 규칙 두 가지를 어겼습니다.
화면이 그려지고, **개발 서버가 경고도 내지 않게** 고치시오(채점기는 개발 경고도 봅니다).

**시작 코드**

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

**정답**

```jsx
export default function App() {
  return (
    <div className="cover">
      <img src="cover.png" alt="표지" />
      <p>별을 세는 과학</p>
    </div>
  );
}
```

**해설**

JSX 는 HTML 처럼 보이지만 JavaScript 입니다. 그래서 두 가지가 다릅니다.
- `class` 는 JavaScript 의 예약어라 **`className`** 으로 씁니다. `class` 로 쓰면 화면은 그려지지만 개발 서버가 `Invalid DOM property` 경고(Did you mean className?)를 냅니다.
- `<img>` · `<br>` · `<input>` 처럼 내용이 없는 태그도 **`<img />` 처럼 닫아야** 합니다. 안 닫으면 이 연습장에서는 `Unterminated JSX contents` 오류로 화면이 아예 안 그려집니다.

**검사 항목** (2개)

1. cover 상자 안에 표지 그림과 제목 「별을 세는 과학」이 보인다
2. class 경고(Invalid DOM property)가 없다

**흔한 오답** — 「class 경고(Invalid DOM property)가 없다」에서 걸립니다

`<img />` 만 닫아 오류를 없앤 경우입니다. 화면은 그려지고 상자에 `class` 도 붙어 보여서 다 된 것 같지만, 개발 서버는 `Invalid DOM property` 경고를 냅니다.

```jsx
export default function App() {
  return (
    <div class="cover">
      <img src="cover.png" alt="표지" />
      <p>별을 세는 과학</p>
    </div>
  );
}
```

---

### 문제 3. 중괄호로 값 넣기

*빈칸 채우기 · App 화면 · 1일차*

**문제**

주어진 `book` 의 제목과 가격을 그리시오. 가격은 쉼표를 넣어 `18,000원` 처럼 보이게 합니다. 빈칸(`___`)을 채우시오.
(채점기는 `book` 을 다른 책으로 바꿔서도 그려 봅니다 — 글자를 그대로 적으면 걸립니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const book = { title: "별을 세는 과학", author: "김도현", price: 18000 };
```

**시작 코드**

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

**정답**

```jsx
export default function App() {
  return (
    <div>
      <h2>{book.title}</h2>
      <p>{book.price.toLocaleString()}원</p>
    </div>
  );
}
```

**해설**

JSX 안의 **중괄호 `{ }`** 자리에는 JavaScript 값이 들어갑니다. `{book.title}` 은 객체의 `title` 값, `{book.price.toLocaleString()}` 은 숫자에 쉼표를 넣은 글자입니다.
`toLocaleString` 은 함수라서 **괄호 `()` 를 붙여 불러야** 합니다 — 빈칸 뒤에 괄호가 이미 있습니다.

**검사 항목** (2개)

1. h2 「별을 세는 과학」 · p 「18,000원」
2. 다른 책(달빛 우체국 · 14000)으로 바꾸면 h2 「달빛 우체국」 · p 「14,000원」

**흔한 오답** — 「다른 책(달빛 우체국 · 14000)으로 바꾸면 h2 「달빛 우체국」 · p 「14,000원」」에서 걸립니다

화면에 보일 글자를 그대로 적은 경우입니다. 지금 화면은 맞지만, 책이 바뀌면 따라가지 못합니다 — 중괄호는 «값이 바뀌어도 따라가게» 쓰는 것입니다.

```jsx
export default function App() {
  return (
    <div>
      <h2>별을 세는 과학</h2>
      <p>18,000원</p>
    </div>
  );
}
```

---

### 문제 4. 소문자 컴포넌트는 조용히 사라진다

*오류 고치기 · App 화면 · 1일차*

**문제**

책 제목을 그리는 컴포넌트를 만들어 `App` 에서 썼는데, 제목 `<h2>` 가 화면에 나오지 않습니다. 오류도 나지 않습니다.
제목 「겨울 기차」가 보이게 고치시오.

**시작 코드**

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

**정답**

```jsx
function BookTitle() {
  return <h2>겨울 기차</h2>;
}

export default function App() {
  return (
    <div>
      <BookTitle />
      <p>이채린 지음</p>
    </div>
  );
}
```

**해설**

JSX 는 태그 이름의 **첫 글자**로 둘을 가릅니다 — 소문자(`<div>` · `<bookTitle>`)는 HTML 태그, 대문자(`<BookTitle>`)는 컴포넌트.
`<bookTitle />` 은 브라우저가 모르는 HTML 태그 `<booktitle>` 로 그려져 **빈 상자**가 됩니다. 오류가 아니라 경고만 나서 화면에서는 조용히 사라진 것처럼 보입니다. 컴포넌트 이름은 대문자로 시작하고, 쓰는 곳도 같은 이름으로 씁니다.

**검사 항목** (2개)

1. 제목 h2 「겨울 기차」가 보인다
2. p 「이채린 지음」도 그대로 보인다

**흔한 오답** — 「제목 h2 「겨울 기차」가 보인다」에서 걸립니다

함수 이름만 대문자로 바꾸고 **쓰는 곳** `<bookTitle />` 은 그대로 둔 경우입니다. JSX 는 쓰는 곳의 첫 글자를 보고 판단하므로 여전히 HTML 태그로 그립니다.

```jsx
function BookTitle() {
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

---

### 문제 5. props 받기 — 구조 분해

*코드 작성 · 컴포넌트 · 2일차*

**문제**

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

**시작 코드**

```jsx
function BookCard() {

}
```

**정답**

```jsx
function BookCard({ title, author }) {
  return (
    <li>
      <h3>{title}</h3>
      <p>{author}</p>
    </li>
  );
}
```

**해설**

React 는 `<BookCard title="…" author="…" />` 의 속성들을 **객체 하나**(`{ title, author }`)로 묶어 첫 번째 매개변수로 넘깁니다.
그래서 `function BookCard(props)` 로 받아 `props.title` 로 쓰거나, 처음부터 `function BookCard({ title, author })` 로 **구조 분해**해 받습니다. 둘 다 같은 결과입니다.

**검사 항목** (2개)

1. `<BookCard title="겨울 기차" author="이채린" />` → h3 「겨울 기차」 · p 「이채린」
2. 다른 props(달빛 우체국 · 한서진)로 부르면 그 글자가 나온다

**흔한 오답** — 「`<BookCard title="겨울 기차" author="이채린" />` → h3 「겨울 기차」 · p 「이채린」」에서 걸립니다

보통 함수처럼 매개변수 둘로 받은 경우입니다. React 는 props 를 **객체 하나**로 넘기므로 `title` 에는 객체 전체가, `author` 에는 아무것도 들어오지 않습니다 — 객체를 그리려다 오류가 납니다.

```jsx
function BookCard(title, author) {
  return (
    <li>
      <h3>{title}</h3>
      <p>{author}</p>
    </li>
  );
}
```

---

### 문제 6. 따옴표는 글자 · 중괄호는 값

*결과 예측 · 하나 고르기 · 2일차*

**문제**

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

**정답** — ② `18000원` · `18,000원`

**실제로 돌려 보면**

```text
18000원
18,000원
```

**해설**

JSX 속성에 **따옴표**로 적은 값은 언제나 글자(문자열)이고, **중괄호** 안에 적은 값은 JavaScript 값 그대로입니다.
숫자 `18000` 의 `toLocaleString()` 은 `"18,000"` 이지만, 글자 `"18000"` 의 `toLocaleString()` 은 글자를 그대로 돌려줍니다 — 오류도 나지 않아 눈치채기 어렵습니다. 숫자를 넘길 때는 `value={18000}` 처럼 중괄호로.

**흔한 오답** — ①

둘 다 같은 숫자를 넘겼다고 본 경우입니다. 따옴표로 넘긴 `"18000"` 은 **글자**라서 `toLocaleString()` 이 쉼표를 넣지 않습니다.

---

### 문제 7. onClick 에는 함수를

*오류 고치기 · App 화면 · 3일차*

**문제**

버튼을 누를 때마다 「N권」이 하나씩 늘어야 합니다. 그런데 실행하면 화면이 하얗게 비고 오류가 납니다. 고치시오.

**시작 코드**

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

**정답**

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
      <button onClick={addOne}>한 권 더</button>
    </div>
  );
}
```

**해설**

`onClick={addOne()}` 은 «누르면 부를 함수»가 아니라 **지금 당장 부른 결과**를 넘깁니다. 그리는 도중에 `setCount` 가 불려 다시 그리고, 또 부르고… 를 반복하다 React 가 `Too many re-renders. React limits the number of renders to prevent an infinite loop.` 로 멈춥니다.
`onClick={addOne}` (함수 자체) 또는 `onClick={() => addOne()}` (누르면 부를 화살표 함수) 로 넘깁니다.

**검사 항목** (2개)

1. 오류 없이 「0권」과 버튼이 보인다
2. 버튼을 두 번 누르면 「2권」

**흔한 오답** — 「버튼을 두 번 누르면 「2권」」에서 걸립니다

화살표 함수로 감쌌지만 안에서 `addOne` 을 **부르지 않은** 경우입니다(`addOne()` 이 아니라 `addOne`). 오류는 사라지지만 눌러도 아무 일도 일어나지 않습니다.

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
      <button onClick={() => addOne}>한 권 더</button>
    </div>
  );
}
```

---

## 중급

### 문제 8. 수량 고르기 — 0 아래 · 재고 위로 못 감

*코드 작성 · App 화면 · 3일차*

**문제**

주어진 `book` 을 몇 권 살지 고르는 화면을 만드시오.
- 차례로 `<h2>` 제목, `-` 버튼, `+` 버튼, `<p>` 「N권」 (처음 「0권」)
- `-` 는 0 아래로, `+` 는 `book.stock`(재고) 위로 가지 않습니다
(채점기는 재고가 다른 책으로 바꿔서도 눌러 봅니다)

**주어진 코드** — 이미 들어 있습니다(다시 선언하지 마십시오 · import 없이 그대로 씁니다)

```jsx
const book = { title: "별을 세는 과학", stock: 2 };
```

**시작 코드**

```jsx
import { useState } from "react";

export default function App() {

}
```

**정답**

```jsx
import { useState } from "react";

export default function App() {
  const [qty, setQty] = useState(0);
  return (
    <div>
      <h2>{book.title}</h2>
      <button onClick={() => setQty(qty > 0 ? qty - 1 : 0)}>-</button>
      <button onClick={() => setQty(qty < book.stock ? qty + 1 : qty)}>+</button>
      <p>{qty}권</p>
    </div>
  );
}
```

**해설**

state 를 바꿀 때 **조건을 붙여** 범위를 지킵니다. `qty > 0 ? qty - 1 : 0` 은 «0보다 클 때만 하나 빼기», `qty < book.stock ? qty + 1 : qty` 는 «재고보다 작을 때만 하나 더하기» 입니다.
화면은 언제나 state(`qty`)를 따라 그려지므로, 범위를 지키는 곳은 **바꾸는 쪽 한 곳**이면 됩니다.

**검사 항목** (3개)

1. 처음 「0권」 · + 를 한 번 누르면 「1권」
2. 0권에서 - 를 눌러도 「0권」 그대로
3. 재고가 3권인 책(숨은 데이터)에서 + 를 다섯 번 눌러도 「3권」에서 멈춘다

**흔한 오답** — 「재고가 3권인 책(숨은 데이터)에서 + 를 다섯 번 눌러도 「3권」에서 멈춘다」에서 걸립니다

아래쪽(0)만 막고 위쪽(재고)을 잊은 경우입니다. 재고가 2권인데 5권을 고를 수 있게 됩니다.

```jsx
import { useState } from "react";

export default function App() {
  const [qty, setQty] = useState(0);
  return (
    <div>
      <h2>{book.title}</h2>
      <button onClick={() => setQty(qty > 0 ? qty - 1 : 0)}>-</button>
      <button onClick={() => setQty(qty + 1)}>+</button>
      <p>{qty}권</p>
    </div>
  );
}
```

---

### 문제 9. 두 번 불러도 한 번

*결과 예측 · 하나 고르기 · 3일차*

**문제**

「두 권 담기」 버튼을 **한 번** 누르면 `<p>` 에 보이는 숫자는?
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

**정답** — ② `1`

**실제로 돌려 보면**

```text
1
```

**해설**

`count` 는 이번에 그릴 때 찍어 둔 **사진** 같은 값입니다. `addTwo` 안에서 `count` 는 끝까지 0 이라, 두 줄 다 `setCount(0 + 1)` — 「1로 바꿔라」를 두 번 말한 것과 같습니다.
앞의 결과에 이어서 더하려면 **함수**를 넘깁니다 — `setCount((c) => c + 1)` 를 두 번 부르면 2 가 됩니다.

**흔한 오답** — ③

`setCount` 를 두 번 불렀으니 2 라고 본 경우입니다. 두 줄 모두 **같은 `count`(0)** 를 보고 `0 + 1` 을 넣습니다.

---

### 문제 10. 자식이 부모에게 알리기

*코드 작성 · App 화면 · 3일차*

**문제**

좋아요 버튼 컴포넌트 `LikeButton` 을 두 번 쓰고, 두 버튼을 누른 횟수의 **합계**를 `App` 이 보여 주게 하시오.
- `LikeButton` 은 props `label`(버튼 글자)과 `onLike`(누르면 부를 함수)를 받아 `<button>` 하나를 그립니다
- `App` 은 「표지가 좋아요」 · 「내용이 좋아요」 두 버튼과 `<p>` 「좋아요 N」 을 그립니다(처음 「좋아요 0」)

**시작 코드**

```jsx
import { useState } from "react";

function LikeButton({ label, onLike }) {

}

export default function App() {

}
```

**정답**

```jsx
import { useState } from "react";

function LikeButton({ label, onLike }) {
  return <button onClick={onLike}>{label}</button>;
}

export default function App() {
  const [total, setTotal] = useState(0);
  return (
    <div>
      <LikeButton label="표지가 좋아요" onLike={() => setTotal(total + 1)} />
      <LikeButton label="내용이 좋아요" onLike={() => setTotal(total + 1)} />
      <p>좋아요 {total}</p>
    </div>
  );
}
```

**해설**

여러 컴포넌트가 함께 보는 값은 **그 컴포넌트들의 부모**에 state 로 둡니다(필요한 가장 위).
자식은 그 값을 바꿀 수 없으니, 부모가 **바꾸는 함수를 props 로 내려 주고** 자식은 «눌렸다»는 사실만 알립니다(`onLike`). 데이터는 위에서 아래로, 알림은 아래에서 위로 — 한 방향입니다.

**검사 항목** (2개)

1. 버튼 둘(「표지가 좋아요」 · 「내용이 좋아요」)과 「좋아요 0」
2. 두 버튼을 하나씩 누르면 「좋아요 2」

**흔한 오답** — 「두 버튼을 하나씩 누르면 「좋아요 2」」에서 걸립니다

숫자(state)를 **자식 안에** 둔 경우입니다. 버튼마다 제 숫자는 늘지만 부모 `App` 은 그 숫자를 볼 수 없어 합계가 늘 0 입니다.

```jsx
import { useState } from "react";

function LikeButton({ label }) {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{label} {count}</button>;
}

export default function App() {
  const total = 0;
  return (
    <div>
      <LikeButton label="표지가 좋아요" />
      <LikeButton label="내용이 좋아요" />
      <p>좋아요 {total}</p>
    </div>
  );
}
```

---

### 문제 11. 「찜」 켜고 끄기

*코드 작성 · App 화면 · 3일차*

**문제**

누를 때마다 켜졌다 꺼졌다 하는 찜 버튼을 만드시오.
- 꺼져 있을 때 `☆ 찜` · 켜져 있을 때 `★ 찜함` (처음은 꺼짐)
- 버튼(`<button>`) 하나만 그립니다

**시작 코드**

```jsx
import { useState } from "react";

export default function App() {

}
```

**정답**

```jsx
import { useState } from "react";

export default function App() {
  const [saved, setSaved] = useState(false);
  return (
    <button onClick={() => setSaved(!saved)}>
      {saved ? "★ 찜함" : "☆ 찜"}
    </button>
  );
}
```

**해설**

켜고 끄는 값은 **불리언 state** 하나로 충분합니다. 누를 때마다 `!saved`(지금의 반대)로 바꾸고, 화면 글자는 삼항 연산자로 그 값에 따라 고릅니다.
`setSaved((s) => !s)` 로 써도 같습니다.

**검사 항목** (3개)

1. 처음 「☆ 찜」 · 한 번 누르면 「★ 찜함」
2. 두 번 누르면 다시 「☆ 찜」
3. 세 번 누르면 「★ 찜함」

**흔한 오답** — 「두 번 누르면 다시 「☆ 찜」」에서 걸립니다

누르면 `true` 로만 바꾸는 경우입니다. 처음 한 번은 켜지지만 다시 눌러도 꺼지지 않습니다.

```jsx
import { useState } from "react";

export default function App() {
  const [saved, setSaved] = useState(false);
  return (
    <button onClick={() => setSaved(true)}>
      {saved ? "★ 찜함" : "☆ 찜"}
    </button>
  );
}
```

---

### 문제 12. 목록 그리기 — map 과 key

*코드 작성 · App 화면 · 4일차*

**문제**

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

**시작 코드**

```jsx
export default function App() {
  return <ul></ul>;
}
```

**정답**

```jsx
export default function App() {
  return (
    <ul>
      {BOOKS.map((book) => (
        <li key={book.id}>{book.title} · {book.author}</li>
      ))}
    </ul>
  );
}
```

**해설**

배열을 화면에 그릴 때는 `map` 으로 **요소의 배열**을 만들어 중괄호 안에 넣습니다.
`map` 으로 만든 요소에는 `key` 를 붙입니다 — React 가 다음 번에 그릴 때 «어느 줄이 어느 줄인지» 알아보는 이름표입니다. 데이터의 `id` 처럼 **바뀌지 않는 고유한 값**을 씁니다(배열 번호 `index` 는 순서가 바뀌면 이름표가 어긋납니다).

**검사 항목** (3개)

1. 책 5권이 li 5개로 · 첫 줄 「바다가 보이는 서점 · 윤하진」
2. 다른 책 3권(숨은 데이터)으로 바꿔도 그 책들이 그려진다
3. key 경고가 없다

**흔한 오답** — 「key 경고가 없다」에서 걸립니다

`key` 를 빠뜨린 경우입니다. 화면은 똑같이 그려지지만 개발 서버가 콘솔에 `Each child in a list should have a unique "key" prop.` 를 띄웁니다 — 화면만 보고 넘어가기 쉽습니다.

```jsx
export default function App() {
  return (
    <ul>
      {BOOKS.map((book) => (
        <li>{book.title} · {book.author}</li>
      ))}
    </ul>
  );
}
```

---

### 문제 13. 중괄호를 쓰면 return 이 필요하다

*오류 고치기 · App 화면 · 4일차*

**문제**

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

**시작 코드**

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

**정답**

```jsx
export default function App() {
  return (
    <ul>
      {BOOKS.map((book) => {
        return <li key={book.id}>{book.title}</li>;
      })}
    </ul>
  );
}
```

**해설**

화살표 함수의 몸통을 **중괄호 `{ }`** 로 쓰면 `return` 을 적어야 값을 돌려줍니다. 안 적으면 `undefined` 를 돌려줘 아무것도 그려지지 않습니다 — 오류가 아니라서 더 헷갈립니다.
**소괄호 `( )`** 로 감싸면 그 안의 값이 바로 돌려집니다(`(book) => (<li …>…</li>)`). 두 모양 다 정답이고, `key` 는 어느 쪽이든 `map` 이 만든 바깥 요소에 붙입니다.

**검사 항목** (2개)

1. li 5개 · 첫 줄 「바다가 보이는 서점」
2. key 경고가 없다

**흔한 오답** — 「key 경고가 없다」에서 걸립니다

`return` 을 넣어 목록은 살렸지만 고치는 김에 `key` 를 지운 경우입니다. 화면은 맞는데 개발 서버가 key 경고를 냅니다.

```jsx
export default function App() {
  return (
    <ul>
      {BOOKS.map((book) => {
        return <li>{book.title}</li>;
      })}
    </ul>
  );
}
```

---

### 문제 14. && 가 0 을 찍는다

*오류 고치기 · App 화면 · 4일차*

**문제**

장바구니가 비어 있으면 「담기」 버튼만 보여야 하는데, 버튼 옆에 **`0`** 이 찍혀 나옵니다.
- 비어 있을 때: 버튼만
- 담으면: `<p>` 「N권 담음」
이 되게 고치시오.

**시작 코드**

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

**정답**

```jsx
import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);
  return (
    <div>
      <button onClick={() => setCart([...cart, "겨울 기차"])}>담기</button>
      {cart.length > 0 && <p>{cart.length}권 담음</p>}
    </div>
  );
}
```

**해설**

`A && B` 는 A 가 «거짓 같은 값»이면 **A 를 그대로** 돌려줍니다. `cart.length` 가 0 이면 결과는 `false` 가 아니라 숫자 `0` 이고, React 는 `false` · `null` · `undefined` 는 안 그리지만 **숫자 0 은 그립니다.**
그래서 왼쪽을 진짜 불리언으로 만듭니다 — `cart.length > 0 && …`. 삼항으로 쓸 때는 «아닐 때» 자리에 `null` 을 둡니다.

**검사 항목** (2개)

1. 빈 장바구니에는 버튼 글자 「담기」만 보인다(「0」 없음)
2. 두 번 담으면 「2권 담음」

**흔한 오답** — 「빈 장바구니에는 버튼 글자 「담기」만 보인다(「0」 없음)」에서 걸립니다

삼항으로 바꾸면서 «아닐 때» 자리에 `0` 을 그대로 둔 경우입니다. 0 도 숫자라서 React 는 화면에 그립니다 — 아무것도 안 그리려면 `null` 입니다.

```jsx
import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);
  return (
    <div>
      <button onClick={() => setCart([...cart, "겨울 기차"])}>담기</button>
      {cart.length > 0 ? <p>{cart.length}권 담음</p> : 0}
    </div>
  );
}
```

---

### 문제 15. 비었을 때 그리기

*코드 작성 · App 화면 · 4일차*

**문제**

장르를 골라 그 장르의 책만 보여 주는 화면을 만드시오.
- 장르 버튼 셋 `소설` · `에세이` · `과학` (처음 고른 장르는 `소설`)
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

**시작 코드**

```jsx
import { useState } from "react";

export default function App() {

}
```

**정답**

```jsx
import { useState } from "react";

const GENRES = ["소설", "에세이", "과학"];

export default function App() {
  const [genre, setGenre] = useState("소설");
  const list = BOOKS.filter((book) => book.genre === genre);
  return (
    <div>
      {GENRES.map((g) => (
        <button key={g} onClick={() => setGenre(g)}>{g}</button>
      ))}
      {list.length === 0 ? (
        <p>이 장르의 책이 없습니다</p>
      ) : (
        <ul>
          {list.map((book) => (
            <li key={book.id}>{book.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

**해설**

거른 결과(`list`)를 먼저 만들어 두고, **길이로 갈라** 그립니다 — 0 이면 안내 문구, 아니면 목록. 삼항 연산자 하나로 «두 화면 중 하나»를 고릅니다.
데이터가 바뀌면 «없는 경우»가 언제든 생깁니다. 빈 화면 대신 무엇을 보여 줄지 정해 두는 것이 화면 설계의 한 부분입니다.

**검사 항목** (3개)

1. 처음(소설) — 「바다가 보이는 서점」 · 「겨울 기차」
2. 「에세이」 버튼을 누르면 「오늘도 걷습니다」 · 「작은 부엌 일기」
3. 다른 책들(숨은 데이터) — 처음(소설) 「달빛 우체국」 · 「에세이」는 「느리게 사는 법」 · 「고양이와 사는 집」 · 과학 책이 없으니 「과학」은 목록 대신 「이 장르의 책이 없습니다」

**흔한 오답** — 「다른 책들(숨은 데이터) — 처음(소설) 「달빛 우체국」 · 「에세이」는 「느리게 사는 법」 · 「고양이와 사는 집」 · 과학 책이 없으니 「과학」은 목록 대신 「이 장르의 책이 없습니다」」에서 걸립니다

지금 데이터에는 장르마다 책이 있어서 빈 목록을 볼 일이 없습니다. 그래서 «없을 때»를 잊기 쉽습니다 — 화면에 빈 칸만 남습니다.

```jsx
import { useState } from "react";

const GENRES = ["소설", "에세이", "과학"];

export default function App() {
  const [genre, setGenre] = useState("소설");
  const list = BOOKS.filter((book) => book.genre === genre);
  return (
    <div>
      {GENRES.map((g) => (
        <button key={g} onClick={() => setGenre(g)}>{g}</button>
      ))}
      <ul>
        {list.map((book) => (
          <li key={book.id}>{book.title}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

### 문제 16. 재고 있는 책만

*빈칸 채우기 · App 화면 · 4일차*

**문제**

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

**시작 코드**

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

**정답**

```jsx
export default function App() {
  const visible = BOOKS.filter((book) => book.stock > 0);
  return (
    <ul>
      {visible.map((book) => (
        <li key={book.id}>{book.title} · {book.stock}권</li>
      ))}
    </ul>
  );
}
```

**해설**

**거르고(`filter`) → 그린다(`map`)** 는 두 단계로 나누면 읽기 쉽습니다. `filter` 는 조건이 참인 것만 남긴 **새 배열**을 돌려주고, 그 배열을 `map` 으로 그립니다.
「1권 이상」은 빈칸에 `>` 를 넣어 `> 0` 입니다(오른쪽이 `0` 으로 정해져 있어 `>= 1` 은 들어갈 수 없습니다). `>= 0` 은 모든 책이 통과합니다(재고가 음수일 수는 없으니까요).

**검사 항목** (2개)

1. 재고 0 인 「오늘도 걷습니다」는 빠지고 4권이 보인다
2. 다른 책들(숨은 데이터)로 바꾸면 「달빛 우체국 · 1권」 · 「느리게 사는 법 · 5권」

**흔한 오답** — 「재고 0 인 「오늘도 걷습니다」는 빠지고 4권이 보인다」에서 걸립니다

`>=` 를 쓰면 재고 0 인 책도 «0 이상»이라 통과합니다. 「오늘도 걷습니다 · 0권」이 그대로 남습니다.

```jsx
export default function App() {
  const visible = BOOKS.filter((book) => book.stock >= 0);
  return (
    <ul>
      {visible.map((book) => (
        <li key={book.id}>{book.title} · {book.stock}권</li>
      ))}
    </ul>
  );
}
```

---

## 고급

### 문제 17. 고른 버튼 표시

*코드 작성 · App 화면 · 4일차*

**문제**

장르 버튼으로 책을 거르고, **지금 고른 버튼**에만 `className="on"` 을 붙이시오.
- 버튼 넷: `전체` · `소설` · `에세이` · `과학` (처음은 `전체`)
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

**시작 코드**

```jsx
import { useState } from "react";

const GENRES = ["전체", "소설", "에세이", "과학"];

export default function App() {

}
```

**정답**

```jsx
import { useState } from "react";

const GENRES = ["전체", "소설", "에세이", "과학"];

export default function App() {
  const [genre, setGenre] = useState("전체");
  const list = genre === "전체" ? BOOKS : BOOKS.filter((book) => book.genre === genre);
  return (
    <div>
      {GENRES.map((g) => (
        <button key={g} className={g === genre ? "on" : ""} onClick={() => setGenre(g)}>
          {g}
        </button>
      ))}
      <ul>
        {list.map((book) => (
          <li key={book.id}>{book.title}</li>
        ))}
      </ul>
    </div>
  );
}
```

**해설**

「무엇을 골랐나」는 state 하나(`genre`)입니다. 거른 목록도, 버튼의 표시도 **그 하나에서 계산**합니다 — 버튼마다 `g === genre ? "on" : ""`.
표시를 위한 state 를 따로 두면(예: 버튼마다 켜짐 여부) 목록과 표시가 어긋나기 쉽습니다.

**검사 항목** (3개)

1. 처음 — on 은 「전체」 하나 · li 5개
2. 「과학」을 누르면 on 은 「과학」 하나 · li 「별을 세는 과학」
3. 다른 책들(숨은 데이터)에서 「에세이」 → 「느리게 사는 법」 · 「고양이와 사는 집」

**흔한 오답** — 「「과학」을 누르면 on 은 「과학」 하나 · li 「별을 세는 과학」」에서 걸립니다

버튼마다 `className="on"` 을 그대로 붙인 경우입니다. 목록은 잘 걸러지지만 **모든 버튼**이 고른 것처럼 보입니다 — 표시도 state 를 따라가야 합니다.

```jsx
import { useState } from "react";

const GENRES = ["전체", "소설", "에세이", "과학"];

export default function App() {
  const [genre, setGenre] = useState("전체");
  const list = genre === "전체" ? BOOKS : BOOKS.filter((book) => book.genre === genre);
  return (
    <div>
      {GENRES.map((g) => (
        <button key={g} className="on" onClick={() => setGenre(g)}>
          {g}
        </button>
      ))}
      <ul>
        {list.map((book) => (
          <li key={book.id}>{book.title}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

### 문제 18. 장바구니에 담기 · 합계

*코드 작성 · App 화면 · 4일차*

**문제**

책마다 「담기」 버튼을 두고, 담은 책 가격의 **합계**를 보여 주시오.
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

**시작 코드**

```jsx
import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);

}
```

**정답**

```jsx
import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);
  let total = 0;
  for (const book of cart) total += book.price;
  return (
    <div>
      <ul>
        {BOOKS.map((book) => (
          <li key={book.id}>
            {book.title} <button onClick={() => setCart([...cart, book])}>담기</button>
          </li>
        ))}
      </ul>
      <p>합계 {total.toLocaleString()}원</p>
    </div>
  );
}
```

**해설**

배열 state 는 **새 배열**로 바꿔야 React 가 알아챕니다 — `[...cart, book]` 은 지금 `cart` 를 펼친 뒤 책 하나를 더한 새 배열입니다. `push` 는 원래 배열을 고칠 뿐 «새 값»이 아니라서, 같은 배열을 넣으면 화면이 그대로입니다.
합계는 state 로 따로 두지 않고 **그릴 때마다 `cart` 에서 계산**합니다 — 담은 목록과 합계가 어긋날 일이 없습니다.

**검사 항목** (4개)

1. 처음 「합계 0원」
2. 첫째 · 셋째 책을 담으면 「합계 33,000원」
3. 첫째 책을 두 번 담으면 「합계 30,000원」
4. 다른 책들(숨은 데이터)에서 첫째 · 둘째 → 「합계 25,000원」

**흔한 오답** — 「첫째 · 셋째 책을 담으면 「합계 33,000원」」에서 걸립니다

원래 배열에 `push` 하고 **같은 배열**을 다시 넣은 경우입니다. React 는 «같은 배열이니 바뀐 게 없다»고 보고 다시 그리지 않습니다 — 합계가 0원에서 움직이지 않습니다.

```jsx
import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);
  let total = 0;
  for (const book of cart) total += book.price;
  return (
    <div>
      <ul>
        {BOOKS.map((book) => (
          <li key={book.id}>
            {book.title}{" "}
            <button
              onClick={() => {
                cart.push(book);
                setCart(cart);
              }}
            >
              담기
            </button>
          </li>
        ))}
      </ul>
      <p>합계 {total.toLocaleString()}원</p>
    </div>
  );
}
```

---

### 문제 19. 바꾼 직후 읽으면 옛 값

*결과 예측 · 하나 고르기 · 3일차*

**문제**

버튼을 **처음 한 번** 누르면 콘솔에 찍히는 값은?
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

**정답** — ① `0`

**실제로 돌려 보면**

```text
0
```

**해설**

`setCount(count + 1)` 은 «다음에 그릴 때 1 로 그려라»는 **예약**입니다. 이번 함수 안의 `count` 는 이번 그림의 사진이라 끝까지 0 입니다.
**9번과 같은 개념입니다** — 9번은 두 줄이 **같은 `count`(0)** 를 봐서 두 번 불러도 한 번만 반영됐고, 여기서는 `setCount` 바로 다음 줄에서 읽어도 **옛 값**입니다. 둘 다 `count` 는 «이번 그림의 사진»이기 때문입니다.
바뀐 값을 쓰고 싶으면 계산한 값을 변수에 담아 둡니다 — `const next = count + 1; setCount(next); console.log(next);`

**흔한 오답** — ②

`setCount` 바로 다음 줄이니 바뀐 값(1)이 찍힌다고 본 경우입니다. `setCount` 는 «다음 그림»을 예약할 뿐, 지금 손에 든 `count` 를 바꾸지 않습니다.

---

### 문제 20. 작은 서점 첫 화면

*종합 구현 · App 화면 · 4일차*

**문제**

작은 서점의 첫 화면을 만드시오.
- `Header` 컴포넌트가 props `shop` 을 받아 `<h1>` 로 그립니다 — `App` 에서 `shop="책방 오늘"`
- `<ul>` 에 책마다 `<li>`: `제목 · 가격원`(가격은 쉼표를 넣어 `15,000원` 처럼) 다음에 **한 칸을 띄우고** `<button>` 「담기」 — 예: `바다가 보이는 서점 · 15,000원 담기`. 책 한 줄은 컴포넌트로 나누고, 담기는 **부모에게 알려** 처리합니다
- **재고 0 인 책의 「담기」 버튼은 눌리지 않게**(`disabled`)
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

**시작 코드**

```jsx
import { useState } from "react";

function Header({ shop }) {

}

export default function App() {

}
```

**정답**

```jsx
import { useState } from "react";

function Header({ shop }) {
  return <h1>{shop}</h1>;
}

function BookItem({ book, onAdd }) {
  return (
    <li>
      {book.title} · {book.price.toLocaleString()}원{" "}
      <button disabled={book.stock === 0} onClick={() => onAdd(book)}>
        담기
      </button>
    </li>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  return (
    <div>
      <Header shop="책방 오늘" />
      <ul>
        {BOOKS.map((book) => (
          <BookItem key={book.id} book={book} onAdd={(b) => setCart([...cart, b])} />
        ))}
      </ul>
      {cart.length === 0 ? <p>아직 담은 책이 없습니다</p> : <p>장바구니 {cart.length}권</p>}
    </div>
  );
}
```

**해설**

지금까지를 한 화면에 모은 문제입니다.
- **props** — `Header` 는 받은 `shop` 을 그리기만 합니다
- **리스트 · key** — `BOOKS.map` 으로 `BookItem` 을 그리고 `key` 는 `book.id`
- **자식 → 부모** — `BookItem` 은 `onAdd(book)` 으로 «담겼다»만 알리고, 장바구니 state 는 `App` 이 가집니다
- **조건부** — 재고 0 이면 `disabled={book.stock === 0}`, 장바구니 길이로 두 문구 중 하나
`disabled` 는 HTML 속성 그대로입니다. 막힌 버튼은 눌러도 `onClick` 이 불리지 않습니다.

**검사 항목** (5개)

1. h1 「책방 오늘」 · li 5개 · 첫 줄 「바다가 보이는 서점 · 15,000원 담기」
2. 처음 「아직 담은 책이 없습니다」
3. 첫째 책을 두 번 담으면 「장바구니 2권」
4. 재고 0 인 둘째 책(오늘도 걷습니다)의 버튼은 눌리지 않는다
5. 다른 책들(숨은 데이터) — li 3개 · 셋째(재고 0) 버튼은 막힘 · 둘째를 담으면 「장바구니 1권」

**흔한 오답** — 「재고 0 인 둘째 책(오늘도 걷습니다)의 버튼은 눌리지 않는다」에서 걸립니다

재고를 잊은 경우입니다. 나머지는 다 맞는데, 품절된 「오늘도 걷습니다」를 장바구니에 담을 수 있습니다.

```jsx
import { useState } from "react";

function Header({ shop }) {
  return <h1>{shop}</h1>;
}

function BookItem({ book, onAdd }) {
  return (
    <li>
      {book.title} · {book.price.toLocaleString()}원{" "}
      <button onClick={() => onAdd(book)}>담기</button>
    </li>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  return (
    <div>
      <Header shop="책방 오늘" />
      <ul>
        {BOOKS.map((book) => (
          <BookItem key={book.id} book={book} onAdd={(b) => setCart([...cart, b])} />
        ))}
      </ul>
      {cart.length === 0 ? <p>아직 담은 책이 없습니다</p> : <p>장바구니 {cart.length}권</p>}
    </div>
  );
}
```

---
