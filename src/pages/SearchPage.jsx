import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard.jsx';
import useDebounce from '../useDebounce.js';
import { searchMovies } from '../api.js';

const HISTORY_KEY = 'movie-search-history';
const HISTORY_LIMIT = 5;
const PAGE_SIZE = 10;

function readHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q')?.trim() || '';
  const rawPage = Number.parseInt(searchParams.get('page'), 10);
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const [query, setQuery] = useState(q);
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState(q ? 'loading' : 'idle');
  const [error, setError] = useState(null);
  const [totalResults, setTotalResults] = useState(0);
  const [reloadKey, setReloadKey] = useState(0);

  const [yearFrom, setYearFrom] = useState('');
  const [yearTo, setYearTo] = useState('');

  const [history, setHistory] = useState(readHistory);

  const debouncedQuery = useDebounce(query.trim(), 600);

  const lastSetQ = useRef(q);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {

    }
  }, [history]);

  const pushHistory = (term) => {
    if (!term) return;
    setHistory((prev) => {
      const filtered = prev.filter((t) => t.toLowerCase() !== term.toLowerCase());
      return [term, ...filtered].slice(0, HISTORY_LIMIT);
    });
  };

  const goTo = (term, pageNum = 1, replace = false) => {
    lastSetQ.current = term;
    const next = {};
    if (term) next.q = term;
    if (term && pageNum > 1) next.page = String(pageNum);
    setSearchParams(next, { replace });
  };

 
  useEffect(() => {
    if (q !== lastSetQ.current) {
      lastSetQ.current = q;
      setQuery(q);
    }
  }, [q]);

  useEffect(() => {
    if (debouncedQuery === q) return;
    if (debouncedQuery.length > 2) {
      goTo(debouncedQuery, 1, true);
    } else if (debouncedQuery.length === 0 && q) {
      goTo('', 1, true);
    }
  }, [debouncedQuery]);

  useEffect(() => {
    if (!q) {
      setMovies([]);
      setStatus('idle');
      setError(null);
      setTotalResults(0);
      return;
    }

    const controller = new AbortController();
    setStatus('loading');
    setError(null);

    const load = async () => {
      try {
        const data = await searchMovies(q, page, controller.signal);

        if (data.Response === 'False' || data.Error) {
          setMovies([]);
          setStatus('error');
          setError(data.Error || 'Ничего не найдено');
          setTotalResults(0);
          return;
        }

        setMovies(data.Search || []);
        setTotalResults(Number(data.totalResults) || 0);
        setStatus('success');
        if (page === 1) pushHistory(q);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setMovies([]);
        setStatus('error');
        setError(err.message || 'Неизвестная ошибка');
        setTotalResults(0);
      }
    };

    load();
    return () => controller.abort();
  }, [q, page, reloadKey]);

  const runSearch = (term) => {
    if (term === q && page === 1) {
      setReloadKey((k) => k + 1);
    } else {
      goTo(term, 1);
    }
  };

  const handleSearch = () => {
    const term = query.trim();
    if (!term) return;
    runSearch(term);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const maxPage = Math.ceil(totalResults / PAGE_SIZE) || 1;

  const handlePrevPage = () => {
    if (page > 1) goTo(q, page - 1);
  };

  const handleNextPage = () => {
    if (page < maxPage) goTo(q, page + 1);
  };

  const handleHistoryClick = (term) => {
    setQuery(term);
    runSearch(term);
  };

  const filteredMovies = movies.filter((m) => {
    const year = parseInt(m.Year, 10);
    if (Number.isNaN(year)) return true;
    if (yearFrom && year < Number(yearFrom)) return false;
    if (yearTo && year > Number(yearTo)) return false;
    return true;
  });

  const isLoading = status === 'loading';
  const hasResults = movies.length > 0 && (status === 'success' || isLoading);

  return (
    <section>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Введите название фильма..."
          aria-label="Название фильма"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleSearch} disabled={isLoading}>
          {isLoading ? 'Поиск...' : 'Найти'}
        </button>
      </div>

      {history.length > 0 && (
        <div className="history">
          <span className="history__label">История:</span>
          {history.map((term) => (
            <button
              key={term}
              className="history__chip"
              onClick={() => handleHistoryClick(term)}
            >
              {term}
            </button>
          ))}
          <button
            className="history__clear"
            onClick={() => setHistory([])}
            title="Очистить историю"
          >
            ✕
          </button>
        </div>
      )}

      {hasResults && (
        <div className="year-filter">
          <label>
            Год от:{' '}
            <input
              type="number"
              value={yearFrom}
              onChange={(e) => setYearFrom(e.target.value)}
              placeholder="1990"
            />
          </label>
          <label>
            Год до:{' '}
            <input
              type="number"
              value={yearTo}
              onChange={(e) => setYearTo(e.target.value)}
              placeholder="2024"
            />
          </label>
          {(yearFrom || yearTo) && (
            <button
              className="year-filter__reset"
              onClick={() => {
                setYearFrom('');
                setYearTo('');
              }}
            >
              Сбросить
            </button>
          )}
        </div>
      )}

      {status === 'idle' && (
        <p className="state state--idle">
          Введите название фильма и нажмите «Найти» (или подождите — сработает автопоиск).
        </p>
      )}

      {isLoading && movies.length === 0 && (
        <div className="state state--loading">
          <span className="spinner" /> Загрузка...
        </div>
      )}

      {status === 'error' && (
        <div className="state state--error">
          <p>Ошибка: {error}</p>
        </div>
      )}

      {status === 'success' && movies.length === 0 && (
        <p className="state state--empty">Ничего не найдено по вашему запросу.</p>
      )}

      {hasResults && (
        <>
          <p className="results-count">
            Найдено: <strong>{totalResults}</strong> · показано на странице:{' '}
            <strong>{movies.length}</strong>
            {filteredMovies.length !== movies.length &&
              ` · после фильтра: ${filteredMovies.length}`}
          </p>

          {filteredMovies.length === 0 ? (
            <p className="state state--empty">
              По фильтру года ничего не найдено. Попробуйте изменить диапазон.
            </p>
          ) : (
            <div className={`movie-list${isLoading ? ' movie-list--loading' : ''}`}>
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          )}

          <div className="pagination">
            <button onClick={handlePrevPage} disabled={page <= 1 || isLoading}>
              ← Предыдущая
            </button>
            <span>
              Страница {page} из {maxPage}
            </span>
            <button onClick={handleNextPage} disabled={page >= maxPage || isLoading}>
              Следующая →
            </button>
          </div>
        </>
      )}
    </section>
  );
}
