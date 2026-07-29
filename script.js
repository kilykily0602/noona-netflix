const API_KEY = window.APP_CONFIG?.tmdbApiKey;
const API_BASE = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p";

const header = document.getElementById("header");
const heroBackdrop = document.getElementById("hero-backdrop");
const heroTitle = document.getElementById("hero-title");
const heroOverview = document.getElementById("hero-overview");
const heroMeta = document.getElementById("hero-meta");
const statusEl = document.getElementById("status");
const movieGrid = document.getElementById("movie-grid");

function posterUrl(path, size = "w500") {
  if (!path) return null;
  return `${IMAGE_BASE}/${size}${path}`;
}

function backdropUrl(path) {
  if (!path) return null;
  return `${IMAGE_BASE}/w1280${path}`;
}

function formatDate(dateString) {
  if (!dateString) return "개봉일 미정";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "개봉일 미정";
  return date.toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function setHero(movie) {
  const backdrop = backdropUrl(movie.backdrop_path) || posterUrl(movie.poster_path, "w780");

  if (backdrop) {
    heroBackdrop.style.backgroundImage = `url("${backdrop}")`;
  } else {
    heroBackdrop.style.backgroundImage = "none";
  }

  heroTitle.textContent = movie.title || "제목 없음";
  heroOverview.textContent =
    movie.overview?.trim() || "줄거리 정보가 아직 등록되지 않았습니다.";

  const rating =
    typeof movie.vote_average === "number" && movie.vote_average > 0
      ? movie.vote_average.toFixed(1)
      : null;

  heroMeta.innerHTML = "";

  if (rating) {
    const ratingEl = document.createElement("span");
    ratingEl.className = "rating";
    ratingEl.textContent = `★ ${rating}`;
    heroMeta.appendChild(ratingEl);
  }

  const dateEl = document.createElement("span");
  dateEl.textContent = formatDate(movie.release_date);
  heroMeta.appendChild(dateEl);
}

function createMovieCard(movie) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "movie-card";
  card.setAttribute("aria-label", `${movie.title} 대표 작품으로 보기`);

  const frame = document.createElement("div");
  frame.className = "poster-frame";

  const src = posterUrl(movie.poster_path);
  if (src) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = `${movie.title} 포스터`;
    img.loading = "lazy";
    img.width = 500;
    img.height = 750;
    frame.appendChild(img);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "poster-placeholder";
    placeholder.textContent = "포스터 없음";
    frame.appendChild(placeholder);
  }

  const title = document.createElement("h3");
  title.className = "movie-title";
  title.textContent = movie.title || "제목 없음";

  card.append(frame, title);
  card.addEventListener("click", () => {
    setHero(movie);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  return card;
}

function renderMovies(movies) {
  movieGrid.innerHTML = "";
  movies.forEach((movie) => {
    movieGrid.appendChild(createMovieCard(movie));
  });
  movieGrid.hidden = false;
}

async function fetchNowPlaying() {
  const url = new URL(`${API_BASE}/movie/now_playing`);
  url.searchParams.set("api_key", API_KEY);
  url.searchParams.set("language", "ko-KR");
  url.searchParams.set("page", "1");
  url.searchParams.set("region", "KR");

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`TMDB 요청 실패 (${response.status})`);
  }

  const data = await response.json();
  return data.results ?? [];
}

async function init() {
  try {
    if (!API_KEY || API_KEY === "YOUR_TMDB_API_KEY") {
      throw new Error("TMDB API 키가 설정되지 않았습니다. config.js를 확인해 주세요.");
    }

    const movies = await fetchNowPlaying();

    if (!movies.length) {
      statusEl.textContent = "현재 상영 중인 영화가 없습니다.";
      heroTitle.textContent = "상영작 없음";
      heroOverview.textContent = "잠시 후 다시 확인해 주세요.";
      return;
    }

    setHero(movies[0]);
    renderMovies(movies);
    statusEl.hidden = true;
  } catch (error) {
    console.error(error);
    statusEl.classList.add("is-error");
    statusEl.textContent =
      error.message.includes("API 키")
        ? "config.js에 TMDB API 키를 설정해 주세요. (config.example.js 참고)"
        : "영화를 불러오지 못했습니다. API 키와 네트워크 연결을 확인해 주세요.";
    heroTitle.textContent = "불러오기 실패";
    heroOverview.textContent = "";
  }
}

window.addEventListener(
  "scroll",
  () => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  },
  { passive: true }
);

init();
