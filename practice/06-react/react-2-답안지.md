# React 연습 답안지 ② (해설 포함)

> 총 **20문제** — 초급 7 · 중급 9 · 고급 4 · 번호가 커질수록 어려워집니다
> 유형: 결과 예측 3 · 빈칸 채우기 1 · 오류 고치기 6 · 코드 작성 9 · 종합 구현 1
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

### 문제 1. 안 쳐지는 입력칸

*오류 고치기 · App 화면 · 5일차*

**문제**

요리 이름을 치면 아래 미리보기에 따라 나와야 하는데, 입력칸에 **글자가 쳐지지 않습니다.**
- 치는 대로 `<p>` 「미리보기: …」 가 바뀌고
- 「지우기」를 누르면 **입력칸과 미리보기가 함께** 비게 고치시오

**시작 코드**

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

**정답**

```jsx
import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="요리 이름" />
      <button onClick={() => setName("")}>지우기</button>
      <p>미리보기: {name}</p>
    </div>
  );
}
```

**해설**

입력칸을 state 로 다루려면 **한 쌍**이 필요합니다 — `value={name}`(state → 화면)과 `onChange`(화면 → state).
- `value` 만 있으면 React 가 입력칸을 state 값으로 붙들어 **글자가 안 쳐집니다**(개발 서버는 `onChange` 가 없다는 경고를 냅니다).
- `onChange` 만 있으면 쳐지기는 하지만 state 를 바꿔도 **입력칸이 따라오지 않습니다**(지우기가 안 됨).

**검사 항목** (2개)

1. 「김치전」을 치면 「미리보기: 김치전」
2. 친 뒤 「지우기」 — 입력칸도 미리보기도 빈다

**흔한 오답** — 「친 뒤 「지우기」 — 입력칸도 미리보기도 빈다」에서 걸립니다

`value` 를 빼고 `onChange` 만 둔 경우입니다. 치는 것은 되지만 입력칸이 state 를 따르지 않아서, 「지우기」를 눌러도 **입력칸의 글자는 남습니다**(미리보기만 빔).

```jsx
import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  return (
    <div>
      <input onChange={(e) => setName(e.target.value)} placeholder="요리 이름" />
      <button onClick={() => setName("")}>지우기</button>
      <p>미리보기: {name}</p>
    </div>
  );
}
```

---

### 문제 2. 입력값은 글자

*오류 고치기 · App 화면 · 5일차*

**문제**

인원을 넣으면 「한 명 더 오면 N인분」을 보여 주는 화면입니다. 처음부터 `21인분` 이 나오고, 3 을 넣으면 `31인분` 이 됩니다.
**숫자로 더해** 처음 `3인분`, 3 을 넣으면 `4인분` 이 되게 고치시오.

**시작 코드**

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

**정답**

```jsx
import { useState } from "react";

export default function App() {
  const [people, setPeople] = useState(2);
  return (
    <div>
      <label>
        인원 <input type="number" value={people} onChange={(e) => setPeople(Number(e.target.value))} />
      </label>
      <p>한 명 더 오면 {people + 1}인분</p>
    </div>
  );
}
```

**해설**

`e.target.value` 는 `type="number"` 입력칸에서도 **글자**입니다. 글자 `"3"` 에 `+ 1` 을 하면 이어 붙어 `"31"` 이 됩니다.
더하기 전에 `Number(…)` 로 바꿉니다 — state 에 넣을 때 바꾸든(`setPeople(Number(e.target.value))`), 그릴 때 바꾸든(`Number(people) + 1`) 결과는 같습니다.

**검사 항목** (2개)

1. 3 을 넣으면 「한 명 더 오면 4인분」
2. 처음 「3인분」 · 10 을 넣으면 「11인분」

**흔한 오답** — 「3 을 넣으면 「한 명 더 오면 4인분」」에서 걸립니다

처음 값만 숫자 `2` 로 바꾼 경우입니다. 처음 화면은 `3인분` 으로 맞아 보이지만, 입력칸에서 오는 `e.target.value` 는 **언제나 글자**라서 치는 순간 다시 이어 붙습니다.

```jsx
import { useState } from "react";

export default function App() {
  const [people, setPeople] = useState(2);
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

---

### 문제 3. 제출하면 새로 고침되지 않게

*빈칸 채우기 · App 화면 · 5일차*

**문제**

요리 이름을 쳐서 「추가」하면 목록에 붙는 폼입니다. 실제 브라우저에서는 제출할 때마다 **페이지가 새로 고침**되어 목록이 사라집니다. 빈칸(`___`)을 채우시오.

**시작 코드**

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

**정답**

```jsx
import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [list, setList] = useState([]);
  function handleSubmit(e) {
    e.preventDefault();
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

**해설**

폼을 제출하면 브라우저는 **기본 동작**으로 페이지를 다시 불러옵니다 — React 가 들고 있던 state 가 전부 사라집니다. 그래서 제출 처리 함수의 첫 줄은 `e.preventDefault()` 입니다.
(이 연습장의 채점기는 실제로 새로 고침하지 않고, «막았는가»를 `defaultPrevented` 로 봅니다.)

**검사 항목** (2개)

1. 제출의 기본 동작(새로 고침)을 막는다
2. 「김치전」을 쳐서 제출하면 목록에 붙고 입력칸이 빈다

**흔한 오답** — 「제출의 기본 동작(새로 고침)을 막는다」에서 걸립니다

`stopPropagation` 은 «이벤트가 부모로 번지는 것»을 막을 뿐, 브라우저의 **기본 동작(제출 → 새로 고침)** 은 막지 않습니다. 둘은 다른 일입니다.

```jsx
import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [list, setList] = useState([]);
  function handleSubmit(e) {
    e.stopPropagation();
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

---

### 문제 4. 고르기 칸(select)

*코드 작성 · App 화면 · 5일차*

**문제**

분류를 고르는 `<select>` 를 만드시오.
- 보기는 `한식` · `양식` · `디저트` (처음 고른 것은 `한식`)
- 아래 `<p>` 에 「고른 분류: 한식」 처럼 지금 고른 것을 보여 줍니다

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
  const [category, setCategory] = useState("한식");
  return (
    <div>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>한식</option>
        <option>양식</option>
        <option>디저트</option>
      </select>
      <p>고른 분류: {category}</p>
    </div>
  );
}
```

**해설**

`<select>` 도 입력칸과 같은 한 쌍입니다 — `value={category}` 와 `onChange`. 고른 보기의 글자는 `e.target.value` 로 받습니다.
`<option>` 에 `value` 를 따로 안 적으면 보기의 글자가 곧 값입니다.

**검사 항목** (2개)

1. 「양식」을 고르면 「고른 분류: 양식」
2. 처음 「고른 분류: 한식」 · 「디저트」를 고르면 「고른 분류: 디저트」

**흔한 오답** — 「「양식」을 고르면 「고른 분류: 양식」」에서 걸립니다

버튼처럼 `onClick` 을 단 경우입니다. 고르기 칸은 «눌렀다»가 아니라 «값이 바뀌었다»를 알려 줘야 하므로 `onChange` 입니다 — 키보드로 고를 때는 클릭이 아예 없습니다.

```jsx
import { useState } from "react";

export default function App() {
  const [category, setCategory] = useState("한식");
  return (
    <div>
      <select value={category} onClick={(e) => setCategory(e.target.value)}>
        <option>한식</option>
        <option>양식</option>
        <option>디저트</option>
      </select>
      <p>고른 분류: {category}</p>
    </div>
  );
}
```

---

### 문제 5. 의존성 [] — 개발 서버에서는 두 번

*결과 예측 · 하나 고르기 · 6일차*

**문제**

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

**정답** — ② 2번

**실제로 돌려 보면**

```text
시작
시작
```

**해설**

`[]` 는 «처음 화면에 붙을 때 한 번»입니다. 그런데 개발 중에는 `StrictMode` 가 컴포넌트를 **붙였다 → 뗐다 → 다시 붙여** effect 가 두 번 돕니다(이 연습장도 수업 템플릿처럼 `StrictMode` 로 그립니다).
정리 함수를 빠뜨린 effect 를 일찍 찾게 하려는 장치입니다. `npm run build` 로 만든 화면에서는 한 번입니다.

**흔한 오답** — ①

의존성 배열이 `[]` 이니 «처음 한 번만»이라고 본 경우입니다. 배포한 화면에서는 맞지만, 개발 서버의 `StrictMode` 는 일부러 한 번 붙였다 떼고 다시 붙입니다.

---

### 문제 6. useEffect is not defined

*오류 고치기 · App 화면 · 6일차*

**문제**

문서 제목(브라우저 탭 글자)을 바꾸려는데 화면이 하얗게 비고 `useEffect is not defined` 오류가 납니다. 고치시오.

**시작 코드**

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

**정답**

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [count] = useState(6);
  useEffect(() => {
    document.title = `레시피 ${count}개`;
  }, [count]);
  return <h1>오늘의 레시피 {count}개</h1>;
}
```

**해설**

`useState` · `useEffect` 같은 훅은 쓰기 전에 **`react` 에서 가져와야** 합니다 — `import { useState, useEffect } from "react";`.
가져오지 않은 이름을 쓰면 그리는 순간 `useEffect is not defined` 로 멈춥니다. 다른 곳(`react-dom`)에서 가져오면 `The requested module 'react-dom' does not provide an export named 'useEffect'` 입니다.

**검사 항목** (2개)

1. 오류 없이 h1 「오늘의 레시피 6개」
2. 문서 제목이 「레시피 6개」

**흔한 오답** — 「오류 없이 h1 「오늘의 레시피 6개」」에서 걸립니다

`react-dom` 에서 가져온 경우입니다. 훅은 전부 `react` 에 있습니다 — `react-dom` 에는 그런 이름이 없어 `does not provide an export named 'useEffect'` 오류로 바뀔 뿐입니다.

```jsx
import { useState } from "react";
import { useEffect } from "react-dom";

export default function App() {
  const [count] = useState(6);
  useEffect(() => {
    document.title = `레시피 ${count}개`;
  }, [count]);
  return <h1>오늘의 레시피 {count}개</h1>;
}
```

---

### 문제 7. 문서 제목 바꾸기

*코드 작성 · App 화면 · 6일차*

**문제**

「좋아요」 버튼을 누른 횟수를 **문서 제목**(`document.title`)에 보여 주시오.
- 버튼(`<button>`) 「좋아요」 하나
- 문서 제목은 처음 `좋아요 0`, 두 번 누르면 `좋아요 2`
- 제목은 `useEffect` 안에서 바꿉니다

**시작 코드**

```jsx
import { useState, useEffect } from "react";

export default function App() {

}
```

**정답**

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [likes, setLikes] = useState(0);
  useEffect(() => {
    document.title = `좋아요 ${likes}`;
  }, [likes]);
  return <button onClick={() => setLikes(likes + 1)}>좋아요</button>;
}
```

**해설**

화면 «밖»(문서 제목 · 타이머 · 서버)을 건드리는 일은 `useEffect` 에 둡니다. 두 번째 인자 **의존성 배열**이 「언제 다시 돌까」입니다.
- `[likes]` — `likes` 가 바뀔 때마다
- `[]` — 처음 한 번만
- 배열 없음 — 그릴 때마다

**검사 항목** (2개)

1. 처음 문서 제목 「좋아요 0」
2. 두 번 누르면 문서 제목 「좋아요 2」

**흔한 오답** — 「두 번 누르면 문서 제목 「좋아요 2」」에서 걸립니다

의존성 배열을 `[]` 로 둔 경우입니다. 처음 한 번만 돌아서 제목이 `좋아요 0` 에서 멈춥니다 — effect 안에서 쓰는 값(`likes`)은 배열에 넣습니다.

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [likes, setLikes] = useState(0);
  useEffect(() => {
    document.title = `좋아요 ${likes}`;
  }, []);
  return <button onClick={() => setLikes(likes + 1)}>좋아요</button>;
}
```

---

## 중급

### 문제 8. 의존성 배열이 「언제」

*결과 예측 · 모두 고르기 · 6일차*

**문제**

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

① `A`  
② `B`  
③ `C`  
④ `D`

**정답** — ③ ④

**실제로 돌려 보면**

```text
false
false
true
true
```

**해설**

`b` 가 바뀌어 다시 그린 뒤, React 는 effect 마다 의존성 배열을 지난번과 비교합니다.
- `A` `[]` — 처음에만. 건너뜀
- `B` `[a]` — `a` 그대로. 건너뜀
- `C` 배열 없음 — **그릴 때마다** 돎
- `D` `[b]` — `b` 가 바뀜. 돎

**흔한 오답** — ② ③ ④

`B` 도 찍힌다고 본 경우입니다. 화면은 다시 그려지지만 `B` 의 의존성 `a` 는 그대로라서 `B` 는 건너뜁니다.

---

### 문제 9. 요리 타이머 — 켠 것은 끈다

*코드 작성 · App 화면 · 6일차*

**문제**

1초마다 1씩 늘어나는 타이머를 만드시오.
- `Timer` 컴포넌트가 `<p>` 「N초」를 그립니다(처음 「0초」). 1초마다 `console.log("째깍")` 을 찍고 1 늘립니다
- `App` 은 「타이머 숨기기」 버튼과 `Timer` 를 그리고, 버튼을 누르면 `Timer` 를 화면에서 뺍니다
- 🔴 숨긴 뒤에는 **째깍이 더 찍히지 않아야** 합니다(개발 서버 기준 — 채점기도 `StrictMode` 로 그립니다)

**시작 코드**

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

**정답**

```jsx
import { useState, useEffect } from "react";

function Timer() {
  const [sec, setSec] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      console.log("째깍");
      setSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);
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

**해설**

`setInterval` 처럼 **켠 것은 정리 함수에서 끕니다** — effect 가 돌려주는 함수(`return () => clearInterval(id)`)는 컴포넌트가 화면에서 빠질 때(그리고 개발 서버가 일부러 뗐다 붙일 때) 불립니다.
정리 함수가 없으면 개발 서버에서는 2.1초 뒤 `4초` 가 보입니다(타이머 둘 — 이 연습장에서 잰 값). 배포 화면에서는 숨긴 뒤에도 보이지 않는 곳에서 계속 돕니다.

**검사 항목** (2개)

1. 2.1초 뒤 「2초」
2. 숨긴 뒤에는 째깍이 더 찍히지 않는다

**흔한 오답** — 「2.1초 뒤 「2초」」에서 걸립니다

정리 함수를 빠뜨린 경우입니다. 개발 서버에서는 effect 가 두 번 돌아 **타이머가 둘** 켜지고(2초 뒤 `4초`), 숨긴 뒤에도 째깍이 계속 찍힙니다.

```jsx
import { useState, useEffect } from "react";

function Timer() {
  const [sec, setSec] = useState(0);
  useEffect(() => {
    setInterval(() => {
      console.log("째깍");
      setSec((s) => s + 1);
    }, 1000);
  }, []);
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

---

### 문제 10. 의존성이 없어 멈추지 않는다

*오류 고치기 · App 화면 · 6일차*

**문제**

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

**시작 코드**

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

**정답**

```jsx
import { useState, useEffect } from "react";

export default function App() {
  window.__renders = (window.__renders || 0) + 1;
  const [total, setTotal] = useState(0);
  useEffect(() => {
    let sum = 0;
    for (const r of RECIPES) sum += r.minutes;
    setTotal(total + sum);
  }, []);
  return <p>모든 레시피 합계 {total}분</p>;
}
```

**해설**

의존성 배열이 **없으면** effect 는 그릴 때마다 돕니다. 그 안에서 state 를 바꾸면 다시 그리고, 다시 돌고… 끝나지 않습니다. 이 연습장에서 재 보니 1초에 200번 넘게 다시 그렸습니다(콘솔 경고 `Maximum update depth exceeded`).
- `[]` 를 주면 처음 한 번만 돕니다.
- 더 좋은 답은 **effect 를 아예 안 쓰는 것**입니다 — 이미 가진 데이터로 계산할 수 있는 값은 그릴 때 바로 계산합니다(「이렇게 써도 정답」).

**검사 항목** (2개)

1. 「모든 레시피 합계 195분」
2. 그린 횟수가 10번 미만(멈춘다)

**흔한 오답** — 「그린 횟수가 10번 미만(멈춘다)」에서 걸립니다

effect 안에서 쓰는 `total` 을 의존성에 넣은 경우입니다. 그런데 이 effect 는 `total` 을 **바꾸므로** — 바꿈 → 다시 돎 → 또 바꿈… 고리가 그대로입니다.

```jsx
import { useState, useEffect } from "react";

export default function App() {
  window.__renders = (window.__renders || 0) + 1;
  const [total, setTotal] = useState(0);
  useEffect(() => {
    let sum = 0;
    for (const r of RECIPES) sum += r.minutes;
    setTotal(total + sum);
  }, [total]);
  return <p>모든 레시피 합계 {total}분</p>;
}
```

---

### 문제 11. 불러오는 중 → 목록

*코드 작성 · App 화면 · 7일차*

**문제**

가짜 서버의 `/api/recipes` 에서 레시피를 받아 이름을 `<ul>` 의 `<li>` 로 그리시오.
- 받는 동안 `<p>` 「불러오는 중…」을 보여 주고, 다 받으면 **없앱니다**
- 목록(`<ul>`)은 처음부터 그려 둬도 됩니다(받기 전에는 비어 있음)
(채점기는 서버가 다른 레시피를 주게 바꿔서도 돌려 봅니다)

**가짜 서버** — `fetch` 는 인터넷 대신 이 표대로 답합니다. 그 밖의 주소는 404

| 주소 | 답 |
| --- | --- |
| `api/recipes` | 200 · JSON 배열 6건 · 300ms 뒤 |

**시작 코드**

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

}
```

**정답**

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("/api/recipes")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data);
        setLoading(false);
      });
  }, []);
  return (
    <div>
      {loading && <p>불러오는 중…</p>}
      <ul>
        {recipes.map((r) => (
          <li key={r.id}>{r.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

**해설**

서버에서 받는 일은 `useEffect(…, [])` 안에서 «처음 한 번» 합니다. 받는 데 시간이 걸리므로 화면은 **불러오는 중 → 목록** 두 상태를 거칩니다 — `loading` state 로 나눕니다.
받은 뒤에는 데이터를 넣는 것과 **로딩을 끄는 것**을 함께 합니다. 하나만 하면 화면이 어긋납니다.

**검사 항목** (3개)

1. 처음에는 「불러오는 중…」
2. 서버가 다른 레시피 3개를 주면(숨은 데이터) 그 이름들이 그려진다
3. 다 받으면 li 6개 · 「불러오는 중…」이 사라진다

**흔한 오답** — 「다 받으면 li 6개 · 「불러오는 중…」이 사라진다」에서 걸립니다

목록은 받아 넣었지만 `setLoading(false)` 를 잊은 경우입니다. 목록 위에 「불러오는 중…」이 **영원히** 남습니다.

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("/api/recipes")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data);
      });
  }, []);
  return (
    <div>
      {loading && <p>불러오는 중…</p>}
      <ul>
        {recipes.map((r) => (
          <li key={r.id}>{r.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

### 문제 12. 실패해도 안 터지는 fetch

*코드 작성 · App 화면 · 7일차*

**문제**

`/api/recipes` 에서 레시피를 받아 그리되, **서버가 실패해도** 화면이 깨지지 않게 하시오.
- 받는 동안 `<p>` 「불러오는 중…」 — 성공이든 실패든 끝나면 없앱니다
- 서버가 실패(500 등)하면 `<p>` 「불러오지 못했습니다」
- 성공하면 이름을 `<ul>` 의 `<li>` 로
(채점기는 서버를 500 으로 바꿔서도 돌려 봅니다)

**가짜 서버** — `fetch` 는 인터넷 대신 이 표대로 답합니다. 그 밖의 주소는 404

| 주소 | 답 |
| --- | --- |
| `api/recipes` | 200 · JSON 배열 6건 · 300ms 뒤 |

**시작 코드**

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

}
```

**정답**

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/recipes");
        if (!res.ok) throw new Error("HTTP " + res.status);
        setRecipes(await res.json());
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);
  return (
    <div>
      {loading && <p>불러오는 중…</p>}
      {error && <p>불러오지 못했습니다</p>}
      <ul>
        {recipes.map((r) => (
          <li key={r.id}>{r.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

**해설**

`fetch` 는 **네트워크가 끊겼을 때만** 실패합니다. 서버가 404 · 500 을 답해도 «답이 왔다»로 성공합니다 — 그래서 `res.ok`(200번대인가)를 직접 보고, 아니면 `throw` 로 `catch` 에 보냅니다.
로딩 끄기는 성공 · 실패 어느 쪽이든 해야 하므로 `finally` 에 둡니다.

**검사 항목** (2개)

1. 서버가 500 이면 「불러오지 못했습니다」 · 로딩 글자 없음
2. 성공하면 li 6개 · 실패 문구 없음

**흔한 오답** — 「서버가 500 이면 「불러오지 못했습니다」 · 로딩 글자 없음」에서 걸립니다

`try/catch` 가 있으니 실패도 잡힌다고 본 경우입니다. 그런데 `fetch` 는 서버가 500 을 줘도 **실패하지 않습니다** — 오류 내용(`{ message: "서버 오류" }`)이 그대로 목록 자리에 들어가 `recipes.map is not a function` 으로 화면 전체가 깨집니다.

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/recipes");
        setRecipes(await res.json());
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);
  return (
    <div>
      {loading && <p>불러오는 중…</p>}
      {error && <p>불러오지 못했습니다</p>}
      <ul>
        {recipes.map((r) => (
          <li key={r.id}>{r.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

### 문제 13. useEffect(async …)

*오류 고치기 · App 화면 · 7일차*

**문제**

레시피를 받아 그리는 코드인데, 콘솔에 `useEffect must not return anything besides a function` 경고가 나옵니다.
경고 없이 이름 6개가 그려지게 고치시오.

**가짜 서버** — `fetch` 는 인터넷 대신 이 표대로 답합니다. 그 밖의 주소는 404

| 주소 | 답 |
| --- | --- |
| `api/recipes` | 200 · JSON 배열 6건 · 300ms 뒤 |

**시작 코드**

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

**정답**

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  useEffect(() => {
    async function load() {
      const res = await fetch("/api/recipes");
      setRecipes(await res.json());
    }
    load();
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

**해설**

`async` 함수는 언제나 **Promise 를 돌려줍니다.** 그런데 `useEffect` 에 넣은 함수가 돌려주는 것은 «정리 함수» 자리라서, React 가 Promise 를 받고 경고를 냅니다(이 연습장에서는 이어서 `destroy is not a function` 오류까지 났습니다).
effect 안에서 `async` 함수를 **만들어 부르거나**, `.then` 으로 이어 씁니다.

**검사 항목** (2개)

1. useEffect(async) 경고 · 오류가 없다
2. 이름 6개가 그려진다

**흔한 오답** — 「이름 6개가 그려진다」에서 걸립니다

안쪽 함수로 옮기기까지는 했는데 **부르지 않은** 경우입니다(`load();` 빠짐). 경고는 사라지지만 아무것도 받지 않습니다.

```jsx
import { useState, useEffect } from "react";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  useEffect(() => {
    async function load() {
      const res = await fetch("/api/recipes");
      setRecipes(await res.json());
    }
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

---

### 문제 14. useToggle 만들기

*코드 작성 · 커스텀 훅 · 8일차*

**문제**

켜짐 · 꺼짐을 다루는 커스텀 훅 `useToggle` 을 만드시오.
- `useToggle(initial)` — 처음 값(안 주면 `false`)
- `[on, toggle]` 을 돌려줍니다. `toggle()` 을 부르면 `on` 이 반대로 바뀝니다
- 🔴 한 컴포넌트에서 두 번 쓰면 **두 값은 따로** 움직여야 합니다
(채점기가 `useToggle` 을 쓰는 시험용 컴포넌트를 만들어 눌러 봅니다)

**시작 코드**

```jsx
import { useState } from "react";

function useToggle(initial = false) {

}
```

**정답**

```jsx
import { useState } from "react";

function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  function toggle() {
    setOn(!on);
  }
  return [on, toggle];
}
```

**해설**

커스텀 훅은 **`use` 로 시작하는 그냥 함수**입니다. 안에서 다른 훅(`useState`)을 쓸 수 있고, 무엇을 돌려줄지는 마음대로 정합니다 — 여기서는 `useState` 처럼 `[값, 바꾸는 함수]`.
같은 훅을 두 번 부르면 **`useState` 도 두 번** 불리므로 상태는 각자 따로입니다. 「로직을 나눠 쓴다」이지 「상태를 나눠 쓴다」가 아닙니다.

**검사 항목** (2개)

1. 두 번 쓰면 따로 — 첫째만 누르면 「켜짐 · 꺼짐」
2. useToggle(true) 는 켜짐에서 시작하고, 두 번 부르면 다시 켜짐

**흔한 오답** — 「두 번 쓰면 따로 — 첫째만 누르면 「켜짐 · 꺼짐」」에서 걸립니다

켜짐 값을 훅 **밖의 변수**에 둔 경우입니다. 그 변수는 하나뿐이라 훅을 어디서 몇 번 쓰든 같은 값을 나눠 씁니다 — 하나를 켜면 다 켜집니다.

```jsx
import { useState } from "react";

let on = false;

function useToggle(initial = false) {
  const [, setTick] = useState(0);
  function toggle() {
    on = !on;
    setTick((n) => n + 1);
  }
  return [on, toggle];
}
```

---

### 문제 15. 정렬 — 시간순 · 좋아요순 · 처음 순서

*코드 작성 · App 화면 · 9일차*

**문제**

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
  const [order, setOrder] = useState("처음");
  let list = RECIPES;
  if (order === "시간") list = [...RECIPES].sort((a, b) => a.minutes - b.minutes);
  if (order === "좋아요") list = [...RECIPES].sort((a, b) => b.likes - a.likes);
  return (
    <div>
      <button onClick={() => setOrder("시간")}>시간순</button>
      <button onClick={() => setOrder("좋아요")}>좋아요순</button>
      <button onClick={() => setOrder("처음")}>처음 순서</button>
      <ul>
        {list.map((r) => (
          <li key={r.id}>{r.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

**해설**

`sort` 는 **원래 배열을 바꿉니다.** 데이터(또는 state)를 직접 정렬하면 원래 순서를 잃고, state 라면 React 가 바뀐 줄 모르기도 합니다. 그래서 `[...RECIPES]` 로 **사본**을 만들어 정렬합니다.
숫자 정렬은 비교 함수로 — 작은 것부터 `(a, b) => a.minutes - b.minutes`, 큰 것부터 `(a, b) => b.likes - a.likes`.
무엇으로 정렬할지는 state(`order`) 하나로 두고, 목록은 그릴 때마다 계산합니다.

**검사 항목** (4개)

1. 「시간순」 — 비빔밥 · 토마토 파스타 · 된장찌개 · 버섯 리조또 · 단호박 푸딩 · 당근 케이크
2. 「좋아요순」 — 비빔밥 · 된장찌개 · 토마토 파스타 · 단호박 푸딩 · 버섯 리조또 · 당근 케이크
3. 「시간순」 뒤 「처음 순서」 — 데이터에 적힌 순서로 돌아온다
4. 다른 레시피들(숨은 데이터)에서 「좋아요순」 — 딸기 젤리 · 김치전 · 감자 수프

**흔한 오답** — 「「시간순」 뒤 「처음 순서」 — 데이터에 적힌 순서로 돌아온다」에서 걸립니다

원래 배열에 바로 `sort` 를 부른 경우입니다. `sort` 는 **원래 배열의 순서를 바꿔 버리므로**, 한 번 정렬한 뒤에는 「처음 순서」가 사라집니다.

```jsx
import { useState } from "react";

export default function App() {
  const [order, setOrder] = useState("처음");
  let list = RECIPES;
  if (order === "시간") list = RECIPES.sort((a, b) => a.minutes - b.minutes);
  if (order === "좋아요") list = RECIPES.sort((a, b) => b.likes - a.likes);
  return (
    <div>
      <button onClick={() => setOrder("시간")}>시간순</button>
      <button onClick={() => setOrder("좋아요")}>좋아요순</button>
      <button onClick={() => setOrder("처음")}>처음 순서</button>
      <ul>
        {list.map((r) => (
          <li key={r.id}>{r.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

### 문제 16. 글자로 받은 좋아요

*결과 예측 · 답 적기 · 9일차*

**문제**

서버가 좋아요 수를 **글자**로 보내 왔습니다. 다음 코드가 찍는 값은?
```js
const likes = ["90", "120", "8"];
console.log(likes.sort()[0]);
```

**정답** — `120`

**실제로 돌려 보면**

```text
120
```

**해설**

비교 함수 없이 `sort()` 를 부르면 값을 **글자로 보고 사전 순서**로 세웁니다. 첫 글자끼리 비교해 `"1"` < `"8"` < `"9"` — 그래서 `["120", "8", "90"]` 이고 첫 값은 `120` 입니다.
숫자 크기로 세우려면 `sort((a, b) => a - b)`(빼기가 글자를 숫자로 바꿉니다) 또는 받을 때 `Number` 로 바꿔 둡니다.

**흔한 오답** — `8`

숫자로 보고 가장 작은 8 이 맨 앞에 온다고 본 경우입니다. 비교 함수 없는 `sort()` 는 **글자 순서**로 줄을 세웁니다.

---

## 고급

### 문제 17. useFetch 만들기

*코드 작성 · 커스텀 훅 · 8일차*

**문제**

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

**시작 코드**

```jsx
import { useState, useEffect } from "react";

function useFetch(url) {

}
```

**정답**

```jsx
import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("HTTP " + res.status);
        setData(await res.json());
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [url]);
  return { data, loading, error };
}
```

**해설**

7일차의 «로딩 · 성공 · 실패» 세 상태를 **훅 하나로** 묶은 것입니다. 쓰는 쪽은 `const { data, loading, error } = useFetch("/api/recipes");` 한 줄이면 됩니다.
- 의존성은 `[url]` — 주소가 바뀌면 다시 받습니다
- `loading` 끄기는 `finally` 에 — 성공 · 실패 모두
훅을 두 곳에서 쓰면 `useState` 도 따로라서 각자 자기 결과를 가집니다.

**검사 항목** (3개)

1. /api/recipes — 처음 로딩 · 다 받으면 6건
2. /api/broken(500) — 로딩이 끝나고 오류
3. 두 곳에서 다른 주소로 쓰면 각자 — 「6건」 · 「오류」

**흔한 오답** — 「/api/broken(500) — 로딩이 끝나고 오류」에서 걸립니다

로딩 끄기를 성공 쪽에만 둔 경우입니다. 실패하면 `error` 는 들어가지만 `loading` 이 `true` 로 남아 화면은 영원히 «불러오는 중»입니다.

```jsx
import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("HTTP " + res.status);
        setData(await res.json());
        setLoading(false);
      } catch (e) {
        setError(e.message);
      }
    }
    load();
  }, [url]);
  return { data, loading, error };
}
```

---

### 문제 18. 훅 앞의 return

*오류 고치기 · App 화면 · 8일차*

**문제**

조리 순서를 접었다 펼치는 화면입니다. 펼쳐서 「한 단계 끝」을 두 번 누르고(「완료 2단계」), **접었다 다시 펼치면 「완료 0단계」로 돌아갑니다.** 오류도 경고 창도 없습니다.
접었다 펼쳐도 **「완료 2단계」가 남게**, 오류 없이 고치시오.
🔴 오류 없이 값이 조용히 사라지는 것이 오류가 나는 것보다 더 무섭습니다 — 화면만 봐서는 고장인 줄 모릅니다.

**시작 코드**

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

**정답**

```jsx
import { useState, useEffect } from "react";

function Steps({ open }) {
  const [done, setDone] = useState(0);
  useEffect(() => {
    document.title = `완료 ${done}단계`;
  }, [done]);
  if (!open) return null;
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

**해설**

훅 규칙 — **훅은 컴포넌트 맨 위에서, 언제나 같은 순서로** 부릅니다. React 는 훅을 «몇 번째로 불렸나»로만 구분하기 때문입니다.
- 모든 훅 **앞에서** `return` 하면: 접혀 있는 동안 훅이 0개라 React 가 상태를 버리고, 다시 펼칠 때 처음부터 만듭니다 — **오류 없이** `0` 으로 돌아갑니다(이 연습장에서 잰 결과. 콘솔에 `Expected static flag was missing` 경고만 한 줄 나왔습니다).
- 일부 훅 **뒤에서** `return` 하면: 훅 개수가 달라져 `Rendered more hooks than during the previous render.` 오류가 납니다.
`return` 은 **모든 훅 아래**로 내립니다.

**검사 항목** (2개)

1. 펼치면 「완료 0단계」 · 두 번 누르면 「완료 2단계」 · 오류 없음
2. 두 번 누름 → 접기 → 펼치기 — 여전히 「완료 2단계」 · 오류 없음

**흔한 오답** — 「두 번 누름 → 접기 → 펼치기 — 여전히 「완료 2단계」 · 오류 없음」에서 걸립니다

`return` 을 `useState` 뒤로만 옮긴 경우입니다. 아직 `useEffect` 앞이라, 접혔을 때는 훅 1개 · 펼쳤을 때는 2개 — 펼치는 순간 `Rendered more hooks than during the previous render.` 오류로 화면이 사라집니다.

```jsx
import { useState, useEffect } from "react";

function Steps({ open }) {
  const [done, setDone] = useState(0);
  if (!open) return null;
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

---

### 문제 19. 상태 셋 → 화면 하나

*코드 작성 · App 화면 · 9일차*

**문제**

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
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("전체");
  const [sort, setSort] = useState("처음 순서");
  let list = RECIPES.filter((r) => r.name.includes(q));
  if (cat !== "전체") list = list.filter((r) => r.category === cat);
  if (sort === "시간순") list = [...list].sort((a, b) => a.minutes - b.minutes);
  return (
    <div>
      <input className="q" value={q} onChange={(e) => setQ(e.target.value)} />
      <select className="cat" value={cat} onChange={(e) => setCat(e.target.value)}>
        <option>전체</option>
        <option>한식</option>
        <option>양식</option>
        <option>디저트</option>
      </select>
      <select className="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
        <option>처음 순서</option>
        <option>시간순</option>
      </select>
      <ul>
        {list.map((r) => (
          <li key={r.id}>{r.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

**해설**

state 에는 **사람이 고른 것**(검색어 · 분류 · 정렬 방법) 셋만 둡니다. 보여 줄 목록은 그 셋으로 **그릴 때마다 계산**합니다 — 거르고, 거르고, 정렬.
계산한 결과(정렬된 목록 등)를 state 에 넣으면 «그 순간의 사진»이 굳어, 다른 값이 바뀌었을 때 어긋납니다. 이것이 5일차의 「상태 셋 → 화면 하나」입니다.

**검사 항목** (5개)

1. 처음 — 6개, 데이터 순서
2. 검색 「파」 — 「토마토 파스타」 하나
3. 분류 「디저트」 + 「시간순」 — 단호박 푸딩 · 당근 케이크
4. 검색 「버섯」 → 「시간순」 → 검색 지움 — 6개 모두 시간순
5. 다른 레시피들(숨은 데이터) — 「한식」은 김치전 · 「전체」+「시간순」은 딸기 젤리 · 김치전 · 감자 수프

**흔한 오답** — 「검색 「버섯」 → 「시간순」 → 검색 지움 — 6개 모두 시간순」에서 걸립니다

정렬한 **결과**를 state 에 저장한 경우입니다. 정렬하던 순간의 목록(이미 검색으로 걸러진 것)이 굳어 버려서, 나중에 검색어를 지워도 빠졌던 레시피가 돌아오지 않습니다.

```jsx
import { useState } from "react";

export default function App() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("전체");
  const [sort, setSort] = useState("처음 순서");
  const [sorted, setSorted] = useState(null);
  let list = (sorted || RECIPES).filter((r) => r.name.includes(q));
  if (cat !== "전체") list = list.filter((r) => r.category === cat);
  function changeSort(value) {
    setSort(value);
    setSorted(value === "시간순" ? [...list].sort((a, b) => a.minutes - b.minutes) : null);
  }
  return (
    <div>
      <input className="q" value={q} onChange={(e) => setQ(e.target.value)} />
      <select className="cat" value={cat} onChange={(e) => setCat(e.target.value)}>
        <option>전체</option>
        <option>한식</option>
        <option>양식</option>
        <option>디저트</option>
      </select>
      <select className="sort" value={sort} onChange={(e) => changeSort(e.target.value)}>
        <option>처음 순서</option>
        <option>시간순</option>
      </select>
      <ul>
        {list.map((r) => (
          <li key={r.id}>{r.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

### 문제 20. 레시피 찾기 화면

*종합 구현 · App 화면 · 9일차*

**문제**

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

**시작 코드**

```jsx
import { useState, useEffect } from "react";

function useToggle(initial = false) {

}

export default function App() {

}
```

**정답**

```jsx
import { useState, useEffect } from "react";

function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  return [on, () => setOn(!on)];
}

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("처음 순서");
  const [saved, setSaved] = useState([]);
  const [onlySaved, toggleOnlySaved] = useToggle(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/recipes");
        if (!res.ok) throw new Error("HTTP " + res.status);
        setRecipes(await res.json());
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function toggleSave(id) {
    setSaved(saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id]);
  }

  if (loading) return <p>불러오는 중…</p>;
  if (error) return <p>불러오지 못했습니다</p>;

  let list = recipes.filter((r) => r.name.includes(q));
  if (onlySaved) list = list.filter((r) => saved.includes(r.id));
  if (sort === "좋아요순") list = [...list].sort((a, b) => b.likes - a.likes);

  return (
    <div>
      <input className="q" value={q} onChange={(e) => setQ(e.target.value)} />
      <select className="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
        <option>처음 순서</option>
        <option>좋아요순</option>
      </select>
      <button onClick={toggleOnlySaved}>{onlySaved ? "전체 보기" : "찜만 보기"}</button>
      <ul>
        {list.map((r) => (
          <li key={r.id}>
            <span>{r.name}</span>
            <button onClick={() => toggleSave(r.id)}>{saved.includes(r.id) ? "찜함" : "찜"}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

**해설**

5~9일차를 한 화면에 모은 문제입니다.
- **API** — 로딩 · 성공 · 실패 세 상태, `res.ok` 확인, `finally` 에서 로딩 끄기
- **폼** — 입력칸 · 고르기 칸은 `value` + `onChange` 한 쌍
- **커스텀 훅** — `useToggle` 로 「찜만 보기」
- **정렬** — `[...list].sort(…)` 사본으로
- **상태 셋 → 화면 하나** — 목록은 state(검색어 · 정렬 · 찜 목록 · 찜만 보기)에서 그릴 때마다 계산
🔴 훅(`useState` · `useToggle` · `useEffect`)은 모두 **`return` 보다 위**에 둡니다(18번).

**검사 항목** (5개)

1. 처음 「불러오는 중…」 → 다 받으면 6개
2. 서버가 500 이면 「불러오지 못했습니다」
3. 검색 「버섯」 — 「버섯 리조또」 하나
4. 「좋아요순」 — 비빔밥 · 된장찌개 · 토마토 파스타 …
5. 둘째를 찜 → 「찜함」 · 「찜만 보기」를 누르면 그것만 · 버튼은 「전체 보기」

**흔한 오답** — 「서버가 500 이면 「불러오지 못했습니다」」에서 걸립니다

실패를 잡아 콘솔에만 찍은 경우입니다. 화면이 깨지지는 않지만 **빈 목록**만 남아, 쓰는 사람은 레시피가 없는 건지 서버가 고장 난 건지 알 수 없습니다.

```jsx
import { useState, useEffect } from "react";

function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  return [on, () => setOn(!on)];
}

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("처음 순서");
  const [saved, setSaved] = useState([]);
  const [onlySaved, toggleOnlySaved] = useToggle(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/recipes");
        if (!res.ok) throw new Error("HTTP " + res.status);
        setRecipes(await res.json());
      } catch (e) {
        console.log(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function toggleSave(id) {
    setSaved(saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id]);
  }

  if (loading) return <p>불러오는 중…</p>;

  let list = recipes.filter((r) => r.name.includes(q));
  if (onlySaved) list = list.filter((r) => saved.includes(r.id));
  if (sort === "좋아요순") list = [...list].sort((a, b) => b.likes - a.likes);

  return (
    <div>
      <input className="q" value={q} onChange={(e) => setQ(e.target.value)} />
      <select className="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
        <option>처음 순서</option>
        <option>좋아요순</option>
      </select>
      <button onClick={toggleOnlySaved}>{onlySaved ? "전체 보기" : "찜만 보기"}</button>
      <ul>
        {list.map((r) => (
          <li key={r.id}>
            <span>{r.name}</span>
            <button onClick={() => toggleSave(r.id)}>{saved.includes(r.id) ? "찜함" : "찜"}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---
