import AdCard from './AdCard.jsx'
import { useAdsContext } from '../context/AdsContext.jsx'

export default function AdList({ ads }) {
  const { favorites, toggleFavorite } = useAdsContext()
  return (
    <section style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--gap)' }}>
      {ads.map((ad) => (
        <AdCard key={ad.id} ad={ad} isFavorite={favorites.includes(ad.id)} onFavorite={toggleFavorite} />
      ))}
    </section>
  )
}
