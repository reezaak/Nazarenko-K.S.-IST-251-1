import { useCallback, useMemo, useState } from 'react'
import AdList from '../components/AdList.jsx'
import StatusView from '../components/StatusView.jsx'
import { useAdsContext } from '../context/AdsContext.jsx'
import { useRequest } from '../hooks/useRequest.js'
import { fetchAds } from '../api/client.js'

export default function FavoritesPage() {
  const [tab, setTab] = useState('favorites')
  const { own, favorites } = useAdsContext()
  const load = useCallback((signal) => fetchAds('', own, signal), [own])
  const { status, data, error, retry } = useRequest(load)
  const list = useMemo(
    () => (data ?? []).filter((ad) => (tab === 'own' ? ad.isOwn : favorites.includes(ad.id))),
    [data, tab, favorites])

  return (
    <>
      <h1>Избранное и мои объявления</h1>
      <p style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {[['favorites', 'Избранное'], ['own', 'Мои объявления']].map(([key, text]) => (
          <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}>{text}</button>
        ))}
      </p>
      <StatusView status={status} error={error} onRetry={retry} />
      {status === 'success' && (list.length ? <AdList ads={list} /> : <p>Здесь пока пусто.</p>)}
    </>
  )
}
