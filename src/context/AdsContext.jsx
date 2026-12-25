import { createContext, useContext, useEffect, useState } from 'react'

const AdsContext = createContext(null)

function load(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function useStored(key) {
  const [value, setValue] = useState(() => load(key))
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // хранилище недоступно или переполнено
    }
  }, [key, value])
  return [value, setValue]
}

export function AdsProvider({ children }) {
  const [own, setOwn] = useStored('board-own')
  const [favorites, setFavorites] = useStored('board-fav')

  // Создание и обновление
  const saveAd = (ad) =>
    setOwn((list) => (list.some((a) => a.id === ad.id) ? list.map((a) => (a.id === ad.id ? ad : a)) : [ad, ...list]))
  const removeAd = (id) => {
    setOwn((list) => list.filter((a) => a.id !== id))
    setFavorites((list) => list.filter((item) => item !== id))
  }
  const toggleFavorite = (id) =>
    setFavorites((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]))

  return <AdsContext value={{ own, favorites, saveAd, removeAd, toggleFavorite }}>{children}</AdsContext>
}

export function useAdsContext() {
  const context = useContext(AdsContext)
  if (!context) throw new Error('useAdsContext нужно вызывать внутри AdsProvider')
  return context
}
