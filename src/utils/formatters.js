export const formatPrice = (value) => `${Number(value).toLocaleString('ru-RU')} ₽`

export const categories = ['Электроника', 'Транспорт', 'Мебель', 'Одежда', 'Хобби']
export const statuses = { active: 'Активно', reserved: 'В резерве', archived: 'Архив' }
export const PLACEHOLDER = '/placeholder.svg'

export function showPlaceholder(event) {
  event.currentTarget.onerror = null
  event.currentTarget.src = PLACEHOLDER
}
