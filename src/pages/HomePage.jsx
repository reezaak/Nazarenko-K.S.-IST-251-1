import { useCallback, useMemo, useState } from 'react'
import FilterBar from '../components/FilterBar.jsx'
import AdList from '../components/AdList.jsx'
import StatusView from '../components/StatusView.jsx'
import { useAdsContext } from '../context/AdsContext.jsx'
import { useDebounce } from '../hooks/useDebounce.js'
import { useRequest } from '../hooks/useRequest.js'
import { fetchAds } from '../api/client.js'
import { validatePriceRange } from '../utils/validators.js'

export default function HomePage() {
  const { own } = useAdsContext()
  const [filters, setFilters] = useState({ query: '', category: '', status: '', min: '', max: '' })
  const query = useDebounce(filters.query, 300)
  const load = useCallback((signal) => fetchAds(query, own, signal), [query, own])
  const { status, data, error, retry } = useRequest(load)
  const rangeError = validatePriceRange(filters.min, filters.max)

  const visible = useMemo(() => {
    const { category, status: adStatus, min, max } = filters
    return (data ?? [])
      .filter((ad) =>
        (!category || ad.category === category) &&
        (!adStatus || ad.status === adStatus) &&
        (rangeError || ((min === '' || ad.price >= Number(min)) && (max === '' || ad.price <= Number(max)))))
      .sort((a, b) => Number(Boolean(b.promotionOptions?.top)) - Number(Boolean(a.promotionOptions?.top)))
  }, [data, filters, rangeError])

  return (
    <>
      <h1>Лента объявлений</h1>
      <FilterBar filters={filters} onChange={setFilters} rangeError={rangeError} />
      <StatusView status={status} error={error} onRetry={retry} isEmpty={visible.length === 0} />
      {status === 'success' && <AdList ads={visible} />}
    </>
  )
}
