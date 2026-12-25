const DELAY = Number(import.meta.env.VITE_API_DELAY ?? 500)

const seed = [
  [1, 'Ноутбук Lenovo ThinkPad', 'Электроника', 32000, 'active', 'Москва', '💻', 'Рабочий ноутбук, 16 ГБ памяти, батарея держит 5 часов.'],
  [2, 'Городской велосипед', 'Транспорт', 14500, 'active', 'Казань', '🚲', 'Семь скоростей, новые тормозные колодки.'],
  [3, 'Письменный стол', 'Мебель', 4200, 'reserved', 'Самара', '🪑', 'Стол 120×60 см, есть небольшие царапины.'],
  [4, 'Зимняя куртка', 'Одежда', 3500, 'active', 'Москва', '🧥', 'Размер M, носили один сезон.'],
  [5, 'Акустическая гитара', 'Хобби', 7800, 'archived', 'Пермь', '🎸', 'В комплекте чехол и запасные струны.'],
  [6, 'Смартфон Samsung', 'Электроника', 18000, 'active', 'Казань', '📱', '128 ГБ, экран без трещин, с коробкой.'],
]

const picture = (emoji) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#d7e3ea"/><text x="200" y="190" font-size="120" text-anchor="middle">${emoji}</text></svg>`)}`

const ads = seed.map(([id, title, category, price, status, city, emoji, description]) => ({
  id: String(id), title, category, price, status, city, description,
  image: picture(emoji), isOwn: false, promotionOptions: null,
}))

// Имитация сетевого запроса с поддержкой отмены
function respond(getData, signal) {
  return new Promise((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer)
      reject(new DOMException('Запрос отменён', 'AbortError'))
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort)
      try {
        resolve(getData())
      } catch (error) {
        reject(error)
      }
    }, DELAY)
    if (signal?.aborted) abort()
    else signal?.addEventListener('abort', abort, { once: true })
  })
}

export function fetchAds(query, own, signal) {
  return respond(() => {
    const text = query.trim().toLowerCase()
    // Слово error в поиске показывает состояние ошибки
    if (text === 'error') throw new Error('Сервер не ответил. Очистите поиск или повторите.')
    return [...own, ...ads].filter((ad) => ad.title.toLowerCase().includes(text))
  }, signal)
}

export function fetchAd(id, own, signal) {
  return respond(() => {
    const ad = [...own, ...ads].find((item) => item.id === id)
    if (!ad) throw new Error('Объявление не найдено')
    return ad
  }, signal)
}
