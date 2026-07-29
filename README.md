# Noonaflix

TMDB API로 **현재 상영 중인 영화**의 포스터와 제목을 보여주는 학습용 웹앱입니다.  
HTML / CSS / JavaScript만 사용합니다.

> 학습·포트폴리오용입니다. 브라우저에서 TMDB를 직접 호출하므로 **배포 시 API 키가 공개**됩니다.

## 구성

| 파일 | 설명 |
|------|------|
| `index.html` | 페이지 구조 |
| `style.css` | 스타일 (반응형) |
| `script.js` | TMDB 호출·화면 렌더 |
| `config.js` | API 키 (학습 배포용으로 저장소에 포함) |
| `config.example.js` | API 키 설정 예시 |
| `favicon.svg` | 파비콘 |

## 사전 준비

1. [Node.js](https://nodejs.org/) 설치
2. [TMDB](https://www.themoviedb.org/settings/api)에서 API Key 발급

## 로컬에서 실행

1. `config.js`에 본인 API 키가 들어 있는지 확인합니다. (저장소에 포함되어 있습니다)

```js
window.APP_CONFIG = {
  tmdbApiKey: "여기에_본인_키",
};
```

2. 프로젝트 폴더에서 서버를 켭니다.

```bash
npm start
```

PowerShell에서 `npx` 오류가 나면:

```bash
npx.cmd --yes serve .
```

3. 브라우저에서 `http://localhost:3000` 접속

## 학습용 배포

정적 호스팅이면 됩니다. 추천: **GitHub Pages** (로그인 없이 공개) / Netlify Drop / Vercel.

### Vercel에서 로그인을 묻는 경우

배포 주소가 `*.vercel.app`인데 로그인 화면이 나오면, Vercel Authentication이 켜져 있는 것입니다.

1. [Vercel Dashboard](https://vercel.com/dashboard) → 프로젝트 `noona-netflix` 선택
2. **Settings** → **Deployment Protection**
3. **Vercel Authentication** 을 **Disabled** (또는 Off) 로 바꾼 뒤 **Save**

저장 후 시크릿/다른 브라우저로 `https://noona-netflix-sigma.vercel.app` 를 다시 열어보세요.

### GitHub Pages (로그인 없이 공개)

이 저장소에 Pages 배포 워크플로가 포함되어 있습니다.

1. GitHub 저장소 → **Settings** → **Pages**
2. Source를 **GitHub Actions** 로 선택 (처음 한 번)
3. 잠시 후 공개 주소: `https://kilykily0602.github.io/noona-netflix/`

### 공통 주의

- 배포하는 파일 묶음에 **`config.js`가 반드시** 들어가야 영화가 보입니다.
- 배포 후에는 키가 공개된다고 보고, 학습이 끝나면 TMDB에서 키를 재발급하는 것을 권장합니다.
- 이 저장소에는 학습 편의를 위해 `config.js`(API 키)가 포함되어 있습니다. 키가 공개된다는 점을 이해하고 사용하세요.

### 방법 A — Netlify Drop (가장 쉬움)

1. [https://app.netlify.com/drop](https://app.netlify.com/drop) 접속
2. `config.js`가 포함된 프로젝트 폴더를 드래그 앤 드롭
3. 생성된 URL로 확인

### 방법 B — GitHub Pages

1. GitHub 저장소 생성 후 코드 푸시  
   - 학습 배포라면 이때 `config.js`도 포함
2. Settings → Pages → Branch: `main` / folder: `/ (root)`
3. 안내된 `https://닉네임.github.io/저장소이름/` 접속

## API 키 관련 (학습용 기준)

| 상황 | 키 노출? | 권장 |
|------|----------|------|
| 로컬만 사용 | 저장소에 키가 있으면 공개됨 | 비공개 저장소 또는 키 재발급 |
| 학습용 공개 배포 | 예, 브라우저에 보임 | 배포 후 키 재발급 가능하면 OK |
| 실서비스 | 숨겨야 함 | 서버/서버리스에서 TMDB 호출 |

## 데이터 출처

영화 데이터는 [TMDB](https://www.themoviedb.org/)에서 제공합니다.  
This product uses the TMDB API but is not endorsed or certified by TMDB.
