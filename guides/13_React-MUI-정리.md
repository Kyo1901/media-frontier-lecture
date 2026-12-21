
# React · MUI 정리

> **★ 표시 = 우리 수업에서 직접 다룬 것**입니다 — React 13일차 4차시(실습 ④ · 직접 설치) · 15일차 제작 ⑤.
> ★ 이 없는 것은 **프로젝트에서 필요할 때 찾아보는 용도**입니다.
>
> 🔴 **MUI 는 「모양」만 바꿉니다.** 상태 · 주소 · 서버에서 받기는 지금까지 배운 그대로 여러분 코드가 합니다.

## 목차

1. [MUI 가 무엇인가](#1-mui-가-무엇인가)
2. [설치 ★](#2-설치-)
3. [쓰는 법 — import 하고 props 로 고른다 ★](#3-쓰는-법--import-하고-props-로-고른다-)
4. [자주 쓰는 컴포넌트](#4-자주-쓰는-컴포넌트)
5. [예제 — 우리 뉴스 앱에 붙이기 ★](#5-예제--우리-뉴스-앱에-붙이기-)
6. [`sx` — MUI 의 인라인 스타일](#6-sx--mui-의-인라인-스타일)
7. [테마 — 색을 한 곳에서](#7-테마--색을-한-곳에서)
8. [자주 하는 실수 ★](#8-자주-하는-실수-)
9. [공식 문서 찾는 법](#9-공식-문서-찾는-법)

---

## 1. MUI 가 무엇인가

**남이 만들어 둔 화면 컴포넌트 모음**입니다. 버튼 · 입력칸 · 카드 · 알림 같은 것을 **CSS 없이** 가져다 씁니다.

| | 내 CSS (13일차) | MUI |
| --- | --- | --- |
| 모양을 정하는 법 | CSS 를 **직접 적는다** | **props 로 고른다** (React 2일차) |
| 빠르기 | 느리다 | **빠르다** — 다 만들어져 있다 |
| 마음대로 고치기 | **된다** | MUI 모양을 **따라야** 한다 |
| 빌드 크기 | 작다 | **커진다** — 14일차 앱 기준 JS 약 1.9배 |

> 둘 다 맞습니다. 🔴 **바탕 · 글꼴 · 머리는 내 CSS 로 두고, 버튼 · 카드 · 입력칸만 MUI** 로 바꾸는 것이 흔한 방식입니다.

---

## 2. 설치 ★

개발 서버를 `Ctrl + C` 로 끄고, **프로젝트 폴더에서** 한 번:

```
npm install @mui/material @emotion/react @emotion/styled
```

- 셋을 **같이** 받아야 합니다. `@emotion/…` 둘은 MUI 가 안에서 스타일을 그릴 때 씁니다
- 다시 `npm run dev` 를 켜고 화면이 그대로 뜨면 준비 끝입니다
- 🔴 다른 폴더에서 설치하면 `Failed to resolve import "@mui/material/…"` 이 납니다 — `package.json` 이 있는 폴더인지 보십시오

---

## 3. 쓰는 법 — import 하고 props 로 고른다 ★

```jsx
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';

<Chip label="정치" color="primary" size="small" />
<Button variant="contained">다시 시도</Button>
```

- **컴포넌트마다 import 한 줄**입니다 — `@mui/material/컴포넌트이름`
- 모양은 **props** 로 고릅니다. `variant` 는 「어떤 모양」, `color` 는 「무슨 색」, `size` 는 「크기」
- 🔴 `color` 는 **MUI 색 이름**만 받습니다 — `primary` · `secondary` · `success` · `warning` · `error` · `info`. 그 밖에 `Chip` 은 `default`(기본 회색), `Button` 은 `inherit` 도 받습니다

---

## 4. 자주 쓰는 컴포넌트

| 컴포넌트 | 무엇 | 지금까지 쓰던 것 |
| --- | --- | --- |
| `Button` ★ | 버튼 | `<button>` |
| `TextField` ★ | 입력칸 (이름표 포함) | `<input>` |
| `NativeSelect` ★ | 고르기 — 안에 진짜 `<select>` | `<select>` |
| `Card` · `CardContent` ★ | 카드 상자 | `<li className="card">` |
| `Chip` ★ | 배지 | `<span className="badge">` |
| `Typography` ★ | 글자 (크기 · 색을 정해 둔) | `<p>` · `<h1>` |
| `Stack` ★ | 가로 · 세로로 늘어놓기 | `display: flex` |
| `Link` ★ | 링크 — Router 와 합쳐 씀 | `<Link to>` |
| `Alert` ★ | 오류 · 안내 상자 | `<p className="error">` |
| `CircularProgress` | 도는 로딩 표시 | `<p>불러오는 중…</p>` |
| `Box` | 아무 상자 (`sx` 를 쓰려고) | `<div>` |
| `Container` | 가운데 놓고 최대 폭을 정한 상자 (`maxWidth`) | `max-width` 와 `margin: 0 auto` 를 준 상자 |
| `AppBar` · `Toolbar` | 화면 맨 위 헤더 (앱 이름 · 메뉴 줄) | `<header>` |
| `Grid` | 격자 — `container` 안에서 `size` 로 칸 나누기 | `display: grid` |
| `Paper` | 바탕이 있는 상자 — 그림자(`elevation`) 또는 테두리(`variant="outlined"`) | `<section>` + CSS |
| `Divider` | 구분선 | `<hr>` |
| `CardActions` | 카드 아래 버튼 줄 | 카드 안 버튼 `<div>` |
| `Skeleton` | 가져오는 동안 보이는 회색 자리 | `<p>불러오는 중…</p>` |
| `Pagination` | 쪽 번호 | 직접 만든 쪽 버튼 |
| `Dialog` | 화면 위에 뜨는 창 | 직접 만든 모달 |
| `CssBaseline` | 브라우저 기본 모양을 MUI 기준으로 맞춤 | `* { margin: 0 }` 같은 리셋 |

### 예 — 헤더 · 본문 틀 (`AppBar` · `Container` · `Grid`)

```jsx
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

<>
  <AppBar position="static">
    <Toolbar>
      <Typography variant="h6">뉴스</Typography>
    </Toolbar>
  </AppBar>
  <Container maxWidth="md">
    <Grid container spacing={2}>
      {articles.map((a) => (
        <Grid key={a.id} size={{ xs: 12, md: 4 }}>
          <Card variant="outlined">
            <CardContent>{a.title}</CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Container>
</>
```

- `Grid container` 가 격자, 안쪽 `Grid` 가 칸입니다. 한 줄은 **12칸** — `size={{ xs: 12, md: 4 }}` 는 「좁으면 12칸(한 줄에 하나), `md` 부터 4칸(한 줄에 셋)」
- 🔴 옛 글의 `<Grid item xs={4}>` 는 v9 꼴이 아닙니다 — 지금 `Grid` 에는 `item` · `xs` props 가 없고 `size` 로 씁니다

### 예 — 상자 · 구분선 · 카드 버튼 줄 (`Paper` · `Divider` · `CardActions`)

```jsx
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';

<>
  <Paper variant="outlined" sx={{ p: 2 }}>
    <Typography variant="h6">많이 본 기사</Typography>
    <Divider sx={{ my: 1 }} />
    <Typography variant="body2">환율 정책 발표에 업계 촉각</Typography>
  </Paper>

  <Card variant="outlined">
    <CardContent>{title}</CardContent>
    <CardActions>
      <Button>읽음</Button>
    </CardActions>
  </Card>
</>
```

- `Paper variant="outlined"` 는 그림자 대신 **테두리**입니다. 그림자를 원하면 `variant` 를 빼고 `elevation={2}` 처럼 숫자를 줍니다

---

## 5. 예제 — 우리 뉴스 앱에 붙이기 ★

**배지 → `Chip`** 은 15일차 제작 ⑤ 정답에서 정답지 검사기로 돌리는 코드입니다. **카드 · 검색줄**은 2026-12-08 에 옛 14일차 MUI 판으로 빌드 · 실행해 본 코드이고, 지금은 검사기가 돌리지 않습니다. **오류 · 로딩**은 검사한 적 없는 예제입니다.

### 배지 → `Chip`

```jsx
import Chip from '@mui/material/Chip';

const colors = { 정치: 'primary', 경제: 'warning', 스포츠: 'success' };

function Badge({ type }) {
  return <Chip label={type} size="small" color={colors[type] ?? 'default'} sx={{ mr: 1, mb: 0.5 }} />;
}
```

### 카드 → `Card` · 링크는 Router 와 합친다

```jsx
import { Link as RouterLink } from 'react-router';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

<Card component="li" variant="outlined">
  <CardContent>
    <Badge type={section} />
    <Link component={RouterLink} to={`/기사/${id}`} variant="h6" underline="hover" display="block">
      {title}
    </Link>
    <Typography variant="body2" color="text.secondary">
      {reporter} · {published} · 조회 {views.toLocaleString()}
    </Typography>
  </CardContent>
</Card>
```

- `component="li"` — 모양은 MUI 카드, **태그는 `li`** 로 그립니다. 목록 안에 들어가니까요
- `component={RouterLink}` 와 `to` — 모양은 MUI, **주소 이동은 Router** 입니다

### 검색줄 → `TextField` · `NativeSelect` · `Button`

```jsx
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import NativeSelect from '@mui/material/NativeSelect';
import Button from '@mui/material/Button';

<Stack component="form" direction="row" spacing={1} onSubmit={(e) => e.preventDefault()}>
  <TextField size="small" label="제목 검색" value={search}
             onChange={(e) => toQuery({ q: e.target.value })} />
  <NativeSelect value={sort} onChange={(e) => toQuery({ sort: e.target.value })}>
    <option value="최신">최신순</option>
    <option value="조회">조회순</option>
  </NativeSelect>
  <Button variant="contained" onClick={() => load(false)}>다시 시도</Button>
</Stack>
```

- `value` · `onChange` 는 **5일차 제어 컴포넌트 그대로**입니다. `e.target.value` 도 같습니다
- MUI `Button` 은 기본이 `type="button"` 이라 **form 안에서도 제출되지 않습니다** (맨 `<button>` 은 기본이 submit)

### 오류 · 로딩

```jsx
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';

{loading ? <CircularProgress /> : error ? <Alert severity="error">{error}</Alert> : <List />}
```

- `severity` 로 색을 고릅니다 — `error` · `warning` · `info` · `success`

---

## 6. `sx` — MUI 의 인라인 스타일

```jsx
<Box sx={{ mt: 2, p: 1, bgcolor: 'grey.100', borderRadius: 1 }}>상자</Box>
```

| 적은 것 | 뜻 |
| --- | --- |
| `mt: 2` | `margin-top` **16px** — 숫자 1 이 **간격 한 칸(8px)** 입니다 |
| `p: 1` | `padding` **8px** |
| `mr` · `mb` · `ml` · `px` · `py` | 오른쪽 · 아래 · 왼쪽 · 좌우 · 위아래 |
| `color: 'text.secondary'` | 테마에 정해 둔 «흐린 글자색» |

- 13일차 인라인 `style={{ }}` 과 모양이 같습니다 — **중괄호 둘**
- 🔴 `style` 과 달리 **간격 숫자는 px 이 아니라 칸**입니다. `mt: 2` 는 2px 이 아닙니다

---

## 7. 테마 — 색을 한 곳에서

2과목에서 `--brand` 하나로 색을 모았던 것과 같은 일입니다.

```jsx
// main.jsx — 원래 있던 import 들은 그대로 두고 이 줄을 더합니다
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({ palette: { primary: { main: '#1f5065' } } });

createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}>
    <App />
  </ThemeProvider>
);
```

- 이제 `color="primary"` 인 버튼 · 칩이 **전부 `#1f5065`** 로 칠해집니다
- 11일차 `Context` 의 「Provider(제공자)로 감싼다」와 같은 모양입니다

---

## 8. 자주 하는 실수 ★

| 증상 | 원인 | 고치는 법 |
| --- | --- | --- |
| `Failed to resolve import "@mui/material/…"` | 설치를 안 했거나 **다른 폴더**에서 했다 | 프로젝트 폴더에서 다시 설치 |
| 카드 테두리가 **두 겹** | `className="card"` 를 남겼다 — 전역 `.card` 가 같이 칠한다 | `className` 을 지운다 |
| 제목을 누르면 **페이지가 새로 뜬다** | `Link` 에 `href` 를 썼다 | `component={RouterLink}` 와 `to` |
| 색이 **안 바뀐다** | `color="red"` — MUI 색 이름이 아니다 (기본 회색 그대로) | `primary` 등 이름, 또는 `sx={{ bgcolor: '#…' }}` |
| 간격이 **너무 좁다** | `sx={{ mt: 2 }}` 를 2px 로 생각했다 | 칸 단위 — `mt: 2` 가 16px |
| 블로그 코드가 **안 돈다** | `@material-ui/…` · `makeStyles` 는 **옛 버전** 코드다 | `@mui/material` 과 `sx` 로 쓴 글을 찾는다 |
| 빌드가 **커졌다** | MUI 를 붙인 값이다 — 뉴스 앱 기준 JS 234.07 kB → 445.21 kB(2026-12-08 실측 · 옛 14일차 MUI 판) | 작은 앱에서는 괜찮다. 16일차처럼 **먼저 잰다** |
| `<Button variant="contained">` 에 Tailwind `bg-red-500` · `rounded-full` 을 줬는데 파랑 · 모서리 4px 그대로 | MUI 컴포넌트의 모양은 MUI 가 정한다 — Tailwind 클래스는 붙어도 안 먹는다 | `sx` 나 테마(6 · 7절). Tailwind 는 맨 태그에 (가이드 [「Tailwind 정리」](14_Tailwind-정리.html)) |

---

## 9. 공식 문서 찾는 법

- **mui.com** → Material UI → **Components** 에 컴포넌트마다 쪽이 있습니다
- 쪽마다 **예제 코드**와 **props 목록(API)** 이 있습니다 — 「이 props 가 무엇을 받나」는 API 쪽을 보십시오
- 🔴 검색할 때 **「mui v9」** 처럼 버전을 붙이면 옛 글을 덜 만납니다

---


