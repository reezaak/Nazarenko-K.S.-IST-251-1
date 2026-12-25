import { useEffect, useState } from 'react'
import AdCard from '../components/AdCard.jsx'
import { fetchAds } from '../api/client.js'

export default function HomePage() {
  const [ads, setAds] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetchAds('', [], controller.signal).then(setAds).catch(() => {})
    return () => controller.abort()
  }, [])

  return (
    <>
      <h1>Лента объявлений</h1>
      {!ads && <p>Загрузка…</p>}
      <section style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--gap)' }}>
        {ads?.map((ad) => <AdCard key={ad.id} ad={ad} />)}
      </section>
    </>
  )
}
