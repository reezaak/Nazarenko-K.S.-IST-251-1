import { useCallback } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import StatusView from '../components/StatusView.jsx'
import { useAdsContext } from '../context/AdsContext.jsx'
import { useRequest } from '../hooks/useRequest.js'
import { fetchAd } from '../api/client.js'
import { formatPrice, statuses, showPlaceholder, PLACEHOLDER } from '../utils/formatters.js'

export default function DetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const from = useLocation().state?.from
  const { own, favorites, toggleFavorite, saveAd, removeAd } = useAdsContext()
  const load = useCallback((signal) => fetchAd(id, own, signal), [id, own])
  const { status, data: ad, error, retry } = useRequest(load)
  const isFavorite = favorites.includes(id)

  function handleDelete() {
    removeAd(id)
    navigate('/favorites', { replace: true })
  }

  return (
    <>
      <button type="button" onClick={() => (from ? navigate(-1) : navigate('/'))}>
        Назад {from === '/favorites' ? 'в избранное' : 'в ленту'}
      </button>
      <StatusView status={status} error={error} onRetry={retry} />
      {status === 'success' && (
        <article style={{ maxWidth: 640, overflowWrap: 'anywhere' }}>
          <h1>{ad.title}</h1>
          <img src={ad.image || PLACEHOLDER} alt={ad.title} onError={showPlaceholder} />
          <h2>{formatPrice(ad.price)}</h2>
          <p>{ad.category}, {ad.city}. Статус: {statuses[ad.status].toLowerCase()}</p>
          <p>{ad.description}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <button type="button" aria-pressed={isFavorite} onClick={() => toggleFavorite(id)}>
              {isFavorite ? '★ В избранном' : '☆ В избранное'}
            </button>
            {ad.isOwn && (
              <>
                <label>Статус{' '}
                  <select value={ad.status} onChange={(e) => saveAd({ ...ad, status: e.target.value })}>
                    {Object.entries(statuses).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
                  </select>
                </label>
                <Link to={`/create?edit=${ad.id}`}>Редактировать</Link>
                <button type="button" onClick={handleDelete}>Удалить</button>
              </>
            )}
          </div>
        </article>
      )}
    </>
  )
}
