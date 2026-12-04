import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMoviePlot, onPosterError, posterOf } from '../api.js';

const plotCache = new Map();

export default function MovieCard({ movie }) {
  const [plot, setPlot] = useState(plotCache.get(movie.imdbID) || null);
  const [plotLoading, setPlotLoading] = useState(!plot);

  useEffect(() => {
    if (plotCache.has(movie.imdbID)) {
      setPlot(plotCache.get(movie.imdbID));
      setPlotLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchPlot = async () => {
      setPlotLoading(true);
      try {
        const data = await getMoviePlot(movie.imdbID, controller.signal);
        if (data.Response === 'False') throw new Error(data.Error);

        const text =
          data.Plot && data.Plot !== 'N/A'
            ? data.Plot
            : 'Описание отсутствует.';

        plotCache.set(movie.imdbID, text);
        setPlot(text);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setPlot('Не удалось загрузить описание.');
      } finally {
        if (!controller.signal.aborted) setPlotLoading(false);
      }
    };

    fetchPlot();
    return () => controller.abort();
  }, [movie.imdbID]);

  return (
    <article className="movie-card">
      <Link
        className="movie-card__link"
        to={`/movie/${movie.imdbID}`}
        state={{ movie }}
      >
        <img src={posterOf(movie)} alt={movie.Title} onError={onPosterError} />
        <div className="movie-card__body">
          <h3>{movie.Title}</h3>
          <p>
            <strong>Год:</strong> {movie.Year}
          </p>
          <p>
            <strong>Тип:</strong> {movie.Type}
          </p>
          <div className="movie-card__plot">
            {plotLoading ? (
              <span className="card-spinner" aria-label="Загрузка описания" />
            ) : (
              <p>{plot}</p>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
