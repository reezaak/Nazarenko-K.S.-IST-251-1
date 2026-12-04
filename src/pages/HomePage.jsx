import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard.jsx';
import { searchMovies } from '../api.js';

const FEATURED_QUERY = 'Marvel';

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError(null);

    const load = async () => {
      try {
        const data = await searchMovies(FEATURED_QUERY, 1, controller.signal);

        if (data.Response === 'False' || data.Error) {
          setMovies([]);
          setStatus('error');
          setError(data.Error || 'Ничего не найдено');
          return;
        }

        setMovies(data.Search || []);
        setStatus('success');
      } catch (err) {
        if (err.name === 'AbortError') return;
        setMovies([]);
        setStatus('error');
        setError(err.message || 'Неизвестная ошибка');
      }
    };

    load();
    return () => controller.abort();
  }, [reloadKey]);

  return (
    <section>
      <h2 className="page-title">Популярная подборка: {FEATURED_QUERY}</h2>

      {status === 'loading' && (
        <div className="state state--loading">
          <span className="spinner" /> Загрузка...
        </div>
      )}

      {status === 'error' && (
        <div className="state state--error">
          <p>Ошибка: {error}</p>
          <button
            className="action-button"
            onClick={() => setReloadKey((k) => k + 1)}
          >
            Повторить
          </button>
        </div>
      )}

      {status === 'success' && (
        <div className="movie-list">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}
