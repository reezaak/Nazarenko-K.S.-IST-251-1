const BASE_URL = 'https://www.omdbapi.com/';
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export const NO_POSTER = '/no-poster.svg';

export function posterOf(movie) {
  return movie?.Poster && movie.Poster !== 'N/A' ? movie.Poster : NO_POSTER;
}

export function onPosterError(e) {
  e.currentTarget.onerror = null;
  e.currentTarget.src = NO_POSTER;
}

async function request(params, signal) {
  if (!API_KEY) {
    throw new Error(
      'Не задан ключ OMDb API: создайте файл .env с переменной VITE_OMDB_API_KEY.'
    );
  }

  const url = new URL(BASE_URL);
  Object.entries({ ...params, apikey: API_KEY }).forEach(([key, value]) =>
    url.searchParams.set(key, value)
  );

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Ошибка сети');
  return res.json();
}

export const searchMovies = (term, page = 1, signal) =>
  request({ s: term, page }, signal);

export const getMovieById = (id, signal) =>
  request({ i: id, plot: 'full' }, signal);

export const getMoviePlot = (id, signal) =>
  request({ i: id, plot: 'short' }, signal);
