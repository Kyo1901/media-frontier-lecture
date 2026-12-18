
# Tailwind 정리

> **★ 표시 = 우리 수업에서 직접 다룬 것**입니다 — React 13일차(9 · 10번 카드 · 4차시 실습 ③ 직접 설치).
> ★ 이 없는 것은 **프로젝트에서 필요할 때 찾아보는 용도**입니다.
> 수업 슬라이드와 이 문서가 다르게 말하는 것 같으면 **슬라이드가 우선**입니다.
>
> 🔴 **Tailwind 는 「모양」만 바꿉니다.** 상태 · 주소 · 서버에서 가져오기는 지금까지 배운 그대로 여러분 코드가 합니다.

## 목차

1. [Tailwind 가 무엇인가 ★](#1-tailwind-가-무엇인가-)
2. [설치 — 세 곳 ★](#2-설치--세-곳-)
3. [읽는 법 ★](#3-읽는-법-)
4. [자주 쓰는 클래스](#4-자주-쓰는-클래스)
5. [예제 — 뉴스 앱 꼴](#5-예제--뉴스-앱-꼴)
6. [news-app 에 넣을 때](#6-news-app-에-넣을-때)
7. [자주 하는 실수 ★](#7-자주-하는-실수-)
8. [공식 문서 찾는 법](#8-공식-문서-찾는-법)

---

## 1. Tailwind 가 무엇인가 ★

**Tailwind CSS** : `p-4` 같은 utility class 를 조합해 스타일을 입히는 CSS 프레임워크입니다.
2과목에서 CSS 파일에 `.card { padding: 16px; }` 처럼 쓰던 것을, `className="p-4"` 처럼 **태그 그 자리에** 씁니다.

| 2과목 `style.css` | Tailwind | 실제 값 |
| --- | --- | --- |
| `.card { padding: var(--gap) }` | `p-4` | 16px |
| `border: 1px solid var(--line)` | `border border-gray-200` | 1px |
| `border-radius: var(--radius)` | `rounded` | 4px |
| `.card a { font-size: 18px; font-weight: 600 }` | `text-lg font-semibold` | 18px · 600 |
| `.badge { margin-right: 6px }` | `mr-1.5` | 6px |

> 크기 · 굵기 · 여백이 똑같이 나옵니다. 다른 것은 **어디에 적느냐**(CSS 파일 · `className`)입니다.
> Tailwind 도 CSS 를 만듭니다 — **소스에 쓴 클래스만** 골라 규칙을 만들어 줍니다.

| | MUI (가이드 「React · MUI 정리」) | Tailwind |
| --- | --- | --- |
| 무엇 | 만들어 둔 **컴포넌트**(버튼 · 카드)를 가져다 씀 | **클래스**를 붙여 내 태그에 스타일을 입힘 |
| 모양을 정하는 법 | props (`variant` · `color`) | `className` |
| 태그 | MUI 컴포넌트 (`<Button>`) | 내 태그 그대로 (`<button>`) |

---

## 2. 설치 — 세 곳 ★

**새 프로젝트**(13일차의 `style-lab` 처럼)에서 합니다. `news-app` 에 넣을 때는 6절을 먼저 읽으십시오.

**① 설치** — 개발 서버를 `Ctrl + C` 로 끄고, `package.json` 이 있는 폴더에서

```
npm install tailwindcss @tailwindcss/vite
```

`package.json` 의 `dependencies` 에 `tailwindcss` · `@tailwindcss/vite` 둘이 적히면 됩니다.

**② `vite.config.js`** — `import` 한 줄과 `tailwindcss()` 하나를 더합니다

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

**③ `src/index.css`** — 안을 비우고 이 한 줄만

```css
@import "tailwindcss";
```

**확인** — `npm run dev` 를 켜고 `App.jsx` 에 아래를 쓰고 저장합니다. 글자가 **크고 · 굵게** 나오면 성공입니다.

```jsx
<h1 className="text-3xl font-bold">뉴스 목록</h1>
```

- 🔴 ② 와 ③ 은 **둘 다** 있어야 합니다. ② 가 빠지면 **오류 없이** 클래스만 안 먹습니다(7절)
- `npm run dev` 가 켜진 채로 `vite.config.js` 를 저장하면 Vite 가 **스스로 다시 뜹니다**(`server restarted.`)
- 🔴 Tailwind 를 넣으면 제목(`h1` · `h2`)이 **작고 얇아집니다** — Preflight 입니다(7절). 맞게 된 것입니다

---

## 3. 읽는 법 ★

| 규칙 | 예 | 뜻 |
| --- | --- | --- |
| **숫자 1 = 4px** (여백 · 크기) | `p-4` · `mt-2` · `mr-1.5` | 16px · 8px · 6px |
| **색은 `색이름-숫자`** — 50(아주 밝음) ~ 950(아주 어두움) | `text-gray-500` · `bg-blue-600` | 중간 회색 글자 · 진한 파란 바탕 |
| **맞는 값이 없으면 대괄호** (arbitrary value) | `bg-[#1f5065]` | `background-color: #1f5065` |
| **앞에 붙이는 variant** — 조건이 맞을 때만 | `hover:bg-blue-700` · `md:grid-cols-3` | 마우스를 올렸을 때 · 화면 폭 768px 이상일 때 |

> 🔴 외우지 않습니다. VS Code 의 **Tailwind CSS IntelliSense** 확장을 깔면 `className="` 안에서 후보가 뜨고, 마우스를 올리면 실제 CSS 를 보여 줍니다.

---

## 4. 자주 쓰는 클래스

값은 Tailwind 4.3.5 기준입니다. 이름은 **공식 문서(tailwindcss.com/docs)의 이름**으로 적었습니다.

### 여백 · 크기

| 클래스 | 하는 일 | 2과목 CSS 로 쓰면 |
| --- | --- | --- |
| `p-4` ★ · `p-8` ★ | 안쪽 여백 **사방** 16px · 32px | `padding: 16px` |
| `px-2` ★ · `px-4` · `py-2` | 안쪽 여백 **좌우** 8px · 16px · **위아래** 8px | `padding: 8px 16px` |
| `m-4` · `mt-2` · `mr-1.5` ★ | 바깥 여백 사방 16px · **위만** 8px · **오른쪽만** 6px | `margin-top: 8px` |
| `mx-auto` | 좌우 바깥 여백 자동 — 폭이 정해진 상자를 **가운데** | `margin-inline: auto` |
| `gap-4` | flex · grid 의 **칸 사이** 16px | `gap: 16px` |
| `w-full` · `h-10` | 폭 100% · 높이 40px | `width: 100%` · `height: 40px` |
| `max-w-3xl` | 최대 폭 768px — 본문이 너무 넓어지지 않게 | `max-width: 768px` |

### 글자

| 클래스 | 하는 일 | 2과목 CSS 로 쓰면 |
| --- | --- | --- |
| `text-sm` ★ · `text-base` · `text-lg` ★ | 14px · 16px · 18px | `font-size: 18px` |
| `text-xl` · `text-2xl` · `text-3xl` ★ | 20px · 24px · 30px | `font-size: 30px` |
| `font-semibold` ★ · `font-bold` ★ | 굵기 600 · 700 | `font-weight: 700` |
| `text-center` | 가운데 정렬 | `text-align: center` |
| `text-white` ★ · `text-gray-500` · `text-blue-600` | 글자 색 | `color: …` |
| `leading-relaxed` | 줄 간격 넉넉하게(1.625) — 긴 본문에 | `line-height: 1.625` |
| `truncate` · `line-clamp-2` | **한 줄** · **두 줄**을 넘으면 `…` 로 자르기 — 긴 기사 제목에 | `overflow: hidden` … |

### 바탕 · 테두리 · 그림자

| 클래스 | 하는 일 | 2과목 CSS 로 쓰면 |
| --- | --- | --- |
| `bg-white` ★ · `bg-gray-100` · `bg-blue-600` | 바탕 색 | `background-color: …` |
| `bg-[#1f5065]` ★ | 바탕 색을 **직접** | `background-color: #1f5065` |
| `border` ★ · `border-gray-200` ★ | 1px 테두리 · 테두리 색 | `border: 1px solid …` |
| `rounded-sm` · `rounded-lg` | 모서리 4px · 8px 둥글게 | `border-radius: 8px` |
| `rounded-full` | 완전히 둥글게 — 배지 · 동그란 사진 | |
| `shadow-sm` · `shadow-md` | 옅은 그림자 · 조금 더 진한 그림자 — 카드 | `box-shadow: …` |

> 🔴 13일차 카드의 `rounded` ★ 는 `rounded-sm` 과 **같은 4px** 입니다. 공식 문서 표에는 `rounded-sm` 으로 실려 있습니다. 그림자도 `shadow` 와 `shadow-sm` 이 같은 값입니다.
> 블로그 글(옛 v3)의 `rounded-sm` 은 2px 이었습니다 — 같은 이름이 판마다 다르니 **v4 문서**를 보십시오.

### 배치 — flex · grid

| 클래스 | 하는 일 | 2과목 CSS 로 쓰면 |
| --- | --- | --- |
| `flex` · `flex-col` | 가로로 늘어놓기 · 세로로 늘어놓기 | `display: flex` · `flex-direction: column` |
| `items-center` | 세로 방향 가운데 맞춤 | `align-items: center` |
| `justify-between` | 양 끝으로 벌리기 — 헤더(로고 ↔ 메뉴) | `justify-content: space-between` |
| `grid` · `grid-cols-3` | 격자 · 3칸 — 카드 목록 | `grid-template-columns: repeat(3, 1fr)` |
| `hidden` | 숨기기 | `display: none` |

### variant — 앞에 붙여 조건을 단다

| 클래스 | 하는 일 | 2과목 CSS 로 쓰면 |
| --- | --- | --- |
| `hover:bg-blue-700` | 마우스를 올리면 바탕을 더 진하게 — 버튼 | `.btn:hover { … }` |
| `hover:shadow-md` | 마우스를 올리면 그림자를 진하게 — 카드 | `.card:hover { … }` |
| `sm:flex` | 화면 폭 **640px 이상**에서만 flex | `@media (width >= 640px)` |
| `md:grid-cols-3` | 화면 폭 **768px 이상**에서만 3칸 | `@media (width >= 768px)` |

> 🔴 앞에 아무것도 안 붙이면 **모든 화면**입니다. 그래서 `grid md:grid-cols-3` 은 「좁은 화면에서는 한 줄에 하나, 넓은 화면에서는 셋」입니다.

---

## 5. 예제 — 뉴스 앱 꼴

### 13일차 카드 ★

```jsx
<ul>
  <li className="rounded border border-gray-200 bg-white p-4">
    <span className="mr-1.5 rounded bg-[#1f5065] px-2 text-sm text-white">경제</span>
    <a className="text-lg font-semibold">환율 정책 발표에 업계 촉각</a>
  </li>
</ul>
```

### 컴포넌트로 묶기 — `NewsCard`

같은 카드가 20장이면 `className` 을 20번 쓰지 않습니다. **컴포넌트 안에 한 번** 씁니다(13일차 2차시 `Badge` 와 같은 이유).

```jsx
function NewsCard({ section, title, reporter, views }) {
  return (
    <li className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md">
      <span className="mr-1.5 rounded-sm bg-[#1f5065] px-2 text-sm text-white">{section}</span>
      <a className="text-lg font-semibold">{title}</a>
      <p className="mt-2 text-sm text-gray-500">{reporter} · 조회 {views.toLocaleString()}</p>
    </li>
  );
}
```

### 카드 목록 — 넓으면 셋, 좁으면 하나

```jsx
<ul className="mx-auto grid max-w-3xl gap-4 p-4 md:grid-cols-3">
  {articles.map((a) => (
    <NewsCard key={a.id} {...a} />
  ))}
</ul>
```

### 헤더 · 버튼

```jsx
<header className="flex items-center justify-between bg-white p-4 shadow-sm">
  <h1 className="text-2xl font-bold">뉴스</h1>
  <button className="rounded-sm bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">새로 가져오기</button>
</header>
```

- 맨 `<button>` 에 Tailwind 클래스를 붙인 것입니다. **MUI `Button` 에는 Tailwind 클래스가 먹지 않습니다**(7절)

---

## 6. news-app 에 넣을 때

13일차 이후의 `news-app` 에는 `style.css` 가 있습니다. Tailwind 를 넣으면 **둘이 부딪힙니다.**

- 13일차 실습 ① 에서 `import './index.css'` 줄을 지웠으므로 `@import "tailwindcss";` 는 `style.css` **맨 위**에 씁니다
- 클래스를 하나도 안 써도 바뀝니다(Preflight) — `h1` 이 얇아지고, 「많이 본 기사」 `h2` 가 16px 로 작아지고, 번호(1. 2. 3.)가 사라집니다
- 되돌리려면 `style.css` **끝에** 이 세 줄을 더합니다

```css
h1 { font-weight: 700; }
.top h2 { font-size: 24px; font-weight: 700; }
.top ol { list-style-type: decimal; }
```

- 🔴 `style.css` 의 `* { … padding: 0 }` 이 남아 있으면 카드에 준 `p-4` 가 **0px** 이 됩니다
- 🔴 `className="card p-8"` 처럼 `card` 를 남기고 덧붙이면 **`.card` 규칙이 이깁니다**(`p-8` 이 안 먹음)
- 한 요소에는 **둘 중 하나**(`style.css` 의 클래스 또는 Tailwind 클래스)만 쓰는 것이 덜 헷갈립니다

---

## 7. 자주 하는 실수 ★

| 증상 | 원인 | 고치는 법 |
| --- | --- | --- |
| 클래스를 써도 화면이 그대로 · **오류도 없다** | `vite.config.js` 에 `tailwindcss()` 가 빠졌다 | 2절 ② 의 두 줄 |
| 제목이 **작고 얇아졌다** | Preflight — Tailwind 가 브라우저 기본 모양을 지운다 | 제목에도 클래스 (`text-3xl font-bold`) |
| `'p-' + n` 으로 만든 클래스가 안 먹는다 (같은 이름을 다른 곳에 글자로 써 두었으면 먹어서 더 헷갈린다) | Tailwind 는 소스 어딘가에 **이름 전체가 글자로 적힌** 클래스만 규칙으로 만든다 | `n > 3 ? 'p-8' : 'p-4'` 처럼 이름을 통째로 적는다 |
| `vite.config.js` 저장 뒤 `server restart failed` | 고치는 도중에 저장됐다 | 다 고친 뒤 **다시 저장** |
| news-app 카드의 `p-4` 가 0px | `style.css` 의 `*` 리셋이 이긴다 | 6절 |
| `card` 와 같이 쓴 `p-8` 이 안 먹는다 | `.card` 규칙이 이긴다 | 6절 — 둘 중 하나만 |
| `variant="contained"` 인 MUI `Button` 에 `bg-red-500` · `rounded-full` 을 줘도 파랑 · 모서리 4px 그대로 | MUI 컴포넌트의 모양은 MUI 가 정한다 | MUI 는 props · `sx` (가이드 「React · MUI 정리」 6절) |
| 블로그대로 `rounded-sm` 을 썼는데 더 둥글다 | 옛 v3 글이다 — v4 에서 이름이 하나씩 밀렸다 | 4절 표 · v4 공식 문서 |

---

## 8. 공식 문서 찾는 법

- **tailwindcss.com/docs** 왼쪽 메뉴에 주제마다 쪽이 있습니다(Padding · Font Size · Border Radius …). 쪽마다 **클래스 ↔ 실제 CSS 표**가 있습니다
- 「이 CSS 는 클래스로 뭐지?」 → 검색창에 CSS 속성 이름(`padding`)을 칩니다
- 🔴 검색할 때 **「tailwind v4」** 처럼 버전을 붙이면 옛 글을 덜 만납니다

---


