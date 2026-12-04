import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { getMovieById, onPosterError, posterOf } from '../api.js';

const FACTS = [
  ['Released', 'Дата выхода'],
  ['Runtime', 'Длительность'],
  ['Genre', 'Жанр'],
  ['Director', 'Режиссёр'],
  ['Writer', 'Сценарий'],
  ['Actors', 'Актёры'],
  ['Country', 'Страна'],
  ['Language', 'Язык'],
  ['Rated', 'Возрастной рейтинг'],
  ['Awards', 'Награды'],
];

const hasValue = (value) => Boolean(value) && value !== 'N/A';

export default function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const preview =
    location.state?.movie?.imdbID === id ? location.state.movie : null;

  const [details, setDetails] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorInfo, setErrorInfo] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setDetails(null);
    setStatus('loading');
    setErrorInfo(null);

    const load = async () => {
      try {
        const data = await getMovieById(id, controller.signal);

        if (data.Response === 'False' || data.Error) {
          const notFound = data.Error === 'Incorrect IMDb ID.';
          setStatus('error');
          setErrorInfo({
            message: notFound
              ? 'Фильм с таким идентификатором не найден.'
              : data.Error || 'Не удалось загрузить фильм',
            canRetry: !notFound,
          });
          return;
        }

        setDetails(data);
        setStatus('success');
      } catch (err) {
        if (err.name === 'AbortError') return;
        setStatus('error');
        setErrorInfo({
          message: err.message || 'Неизвестная ошибка',
          canRetry: true,
        });
      }
    };

    load();
    return () => controller.abort();
  }, [id, reloadKey]);

  const handleBack = () => {
    if (location.key !== 'default') navigate(-1);
    else navigate('/');
  };

  const movie = details || preview;

  return (
    <section className="movie-page">
      <button className="action-button" onClick={handleBack}>
        ← Назад
      </button>

      {status === 'error' && (
        <div className="state state--error movie-page__error">
          <p>Ошибка: {errorInfo?.message}</p>
          {errorInfo?.canRetry && (
            <button
              className="action-button"
              onClick={() => setReloadKey((k) => k + 1)}
            >
              Повторить
            </button>
          )}
        </div>
      )}

      {status === 'loading' && !movie && (
        <div className="state state--loading movie-page__loading">
          <span className="spinner" /> Загрузка...
        </div>
      )}

      {status !== 'error' && movie && (
        <article className="movie-details">
          <img
            className="movie-details__poster"
            src={posterOf(movie)}
            alt={movie.Title}
            onError={onPosterError}
          />

          <div className="movie-details__info">
            <h2 className="movie-details__title">{movie.Title}</h2>
            <p className="movie-details__subtitle">
              {movie.Year} · {movie.Type}
            </p>

            {details ? (
              <>
                {hasValue(details.imdbRating) && (
                  <p className="movie-details__rating">
                    ⭐ <strong>{details.imdbRating}</strong> / 10
                    {hasValue(details.imdbVotes) &&
                      ` · ${details.imdbVotes} голосов`}
                  </p>
                )}

                <p className="movie-details__plot">
                  {hasValue(details.Plot) ? details.Plot : 'Описание отсутствует.'}
                </p>

                <dl className="movie-details__facts">
                  {FACTS.filter(([key]) => hasValue(details[key])).map(
                    ([key, label]) => (
                      <div key={key} className="movie-details__fact">
                        <dt>{label}</dt>
                        <dd>{details[key]}</dd>
                      </div>
                    )
                  )}
                </dl>
              </>
            ) : (
              <p className="movie-details__plot">
                <span className="card-spinner" aria-label="Загрузка" /> Загружаем
                подробности...
              </p>
            )}
          </div>
        </article>
      )}
    </section>
  );
}
