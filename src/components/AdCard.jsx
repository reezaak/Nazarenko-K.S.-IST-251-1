import { Link, useLocation } from 'react-router-dom'
import { formatPrice, statuses, showPlaceholder, PLACEHOLDER } from '../utils/formatters.js'
import s from './AdCard.module.css'

export default function AdCard({ ad, isFavorite, onFavorite }) {
  const location = useLocation()
  const promo = ad.promotionOptions
  return (
    <article className={`${s.card} ${promo?.highlight ? s.highlight : ''}`}>
      <img className={s.image} src={ad.image || PLACEHOLDER} alt={ad.title} onError={showPlaceholder} />
      <div className={s.body}>
        <p className={s.price}>{formatPrice(ad.price)}</p>
        <h3><Link to={`/ad/${ad.id}`} state={{ from: location.pathname }}>{ad.title}</Link></h3>
        <p>{ad.city}, {statuses[ad.status].toLowerCase()}{promo?.vip && <strong> VIP</strong>}</p>
        {onFavorite && (
          <button type="button" aria-pressed={isFavorite} onClick={() => onFavorite(ad.id)}>
            {isFavorite ? '★ В избранном' : '☆ В избранное'}
          </button>
        )}
      </div>
    </article>
  )
}
