export const BASE_PER_DAY = 30
export const promotions = [
  { key: 'highlight', label: 'Выделение цветом', perDay: 20 },
  { key: 'top', label: 'Поднятие в топ', perDay: 50 },
  { key: 'vip', label: 'VIP-бейдж', perDay: 90 },
]

// Пакетная скидка на опции: 2 опции — 10%, 3 опции — 15%
export function calculatePromotion(selected, days) {
  const period = Math.min(30, Math.max(0, Math.floor(Number(days) || 0)))
  const chosen = promotions.filter((p) => selected[p.key])
  const basePrice = BASE_PER_DAY * period
  const optionsTotal = chosen.reduce((sum, p) => sum + p.perDay * period, 0)
  const discountPercent = chosen.length >= 3 ? 15 : chosen.length === 2 ? 10 : 0
  const discountAmount = Math.round((optionsTotal * discountPercent) / 100)
  const finalTotal = basePrice + optionsTotal - discountAmount
  return { basePrice, optionsTotal, discountPercent, discountAmount, finalTotal }
}
